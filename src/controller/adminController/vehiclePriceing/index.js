
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehiclePriceingController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehiclePriceingDbHandler = dbService.VehiclePriceing;
const { ObjectId } = require("mongodb");


const isValidPricingActiveDelete = (item) => {
  const isValidRef = (ref) => {
    // Allow null, undefined, string, or ObjectId
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }

    // Populated object must have valid flags
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m.brand_id)) return false;
      if (!isValidRef(m.body_type_id)) return false;
    }
    return true;
  };

  const isValidVehicle = (veh) => {
    if (veh === null || veh === undefined) return true;
    if (!isValidRef(veh)) return false;
    if (!isValidRef(veh.brand_id)) return false;
    if (!isValidRef(veh.body_type_id)) return false;
    if (!isValidModelArray(veh.similar_model)) return false;
    if (!isValidModelArray(veh.compair_model)) return false;
    return true;
  };

  const isValidSubVehicle = (subVeh) => {
    if (subVeh === null || subVeh === undefined) return true;
    if (!isValidRef(subVeh)) return false;
    if (!isValidRef(subVeh.brand_id)) return false;
    if (!isValidVehicle(subVeh.vehicle_id)) return false;
    if (!isValidRef(subVeh.fuel_type_id)) return false;
    if (!isValidRef(subVeh.transmission_id)) return false;
    return true;
  };

  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    if (!isValidSubVehicle(variant.sub_vehicle_id)) return false;
    if (!isValidRef(variant.sitting_id)) return false;
    return true;
  };

  const isValidStates = (statesArr) => {
    if (!Array.isArray(statesArr)) return true;
    for (const stateItem of statesArr) {
      if (!isValidRef(stateItem?.state_id)) return false;
    }
    return true;
  };

  // Final validations
  if (!isValidRef(item?.brand_id)) return false;
  if (!isValidVehicle(item?.vehicle_id)) return false;
  if (!isValidVariant(item?.variant_id)) return false;
  if (!isValidStates(item?.states)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidPricingOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    // Allow null, undefined, string, or ObjectId
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }

    // Populated object must have valid flags
    return ref.deletestatus === false;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m.brand_id)) return false;
      if (!isValidRef(m.body_type_id)) return false;
    }
    return true;
  };

  const isValidVehicle = (veh) => {
    if (veh === null || veh === undefined) return true;
    if (!isValidRef(veh)) return false;
    if (!isValidRef(veh.brand_id)) return false;
    if (!isValidRef(veh.body_type_id)) return false;
    if (!isValidModelArray(veh.similar_model)) return false;
    if (!isValidModelArray(veh.compair_model)) return false;
    return true;
  };

  const isValidSubVehicle = (subVeh) => {
    if (subVeh === null || subVeh === undefined) return true;
    if (!isValidRef(subVeh)) return false;
    if (!isValidRef(subVeh.brand_id)) return false;
    if (!isValidVehicle(subVeh.vehicle_id)) return false;
    if (!isValidRef(subVeh.fuel_type_id)) return false;
    if (!isValidRef(subVeh.transmission_id)) return false;
    return true;
  };

  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    if (!isValidSubVehicle(variant.sub_vehicle_id)) return false;
    if (!isValidRef(variant.sitting_id)) return false;
    return true;
  };

  const isValidStates = (statesArr) => {
    if (!Array.isArray(statesArr)) return true;
    for (const stateItem of statesArr) {
      if (!isValidRef(stateItem?.state_id)) return false;
    }
    return true;
  };

  // Final validations
  if (!isValidRef(item?.brand_id)) return false;
  if (!isValidVehicle(item?.vehicle_id)) return false;
  if (!isValidVariant(item?.variant_id)) return false;
  if (!isValidStates(item?.states)) return false;

  return true;
};

module.exports = {

  add_admin_vehiclePriceing: async (req, res) => {
    try {
      let responseData = {};
      const { vehicle_id, variant_id, brand_id, index_number, states } = req.body;

      // Validate required fields
      if (!vehicle_id || !variant_id || !brand_id || !index_number || !Array.isArray(states)) {
        responseData.msg = "Missing required fields or invalid states format.";
        return responseHelper.error(res, responseData);
      }

      const query = {
        deletestatus: false,
         vehicle_id, variant_id, brand_id,
      };
      const existing = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "Pricing already exists for Same Brand ,Model and Variant. for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const priceingActiveDeleteFiltered = existing.filter(isValidPricingActiveDelete);

      if (priceingActiveDeleteFiltered.length > 0) {
        responseData.msg = "Pricing already exists for Same Brand ,Model and Variant.";
        return responseHelper.error(res, responseData);
      }

      const priceingDeleteFiltered = existing.filter(isValidPricingOnlyDelete);
      if (priceingDeleteFiltered.length > 0) {
        responseData.msg = "Pricing already exists for Same Brand ,Model and Variant. for inactive reference record.";
        return responseHelper.error(res, responseData);
      }





      // Build the new object
      const newvehiclePriceing = {
        vehicle_id,
        variant_id,
        brand_id,
        index_number,
        states, // This is now an array
      };

      // Save to DB
      const data = await vehiclePriceingDbHandler.createvehiclePriceing(newvehiclePriceing);
      if (!data) {
        responseData.msg = "Some error occurred while saving.";
        return responseHelper.error(res, responseData);
      }

      log.info("vehiclePriceing created in the database collection", data);
      responseData.msg = "Vehicle pricing created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Failed to create vehiclePriceing with error:", error);
      return responseHelper.error(res, { msg: "Failed to create vehiclePriceing." });
    }
  }
  ,

  get_admin_allvehiclePriceing: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;
      const query = { deletestatus: false };

      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.brand_id) query.brand_id = dataid.brand_id;
      if (dataid.variant_id) query.variant_id = dataid.variant_id;

      const sortByIndex = { index_number: 1 };

      const vehiclePriceingRaw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(
        query,
        {},
        sortByIndex
      );

      // const isValidPricing = (item) => {
      //   if (!item || item.deletestatus === true ) return false;

      //   if (!isValidRef(item.brand_id)) return false;

      //   // Validate states array if present
      //   if (Array.isArray(item.states) && item.states.length > 0) {
      //     const allStatesValid = item.states.every(
      //       (s) => isValidRef(s?.state_id)
      //     );
      //     if (!allStatesValid) return false;
      //   }

      //   const vehicle = item.vehicle_id;
      //   const variant = item.variant_id;
      //   const nestedVehicle = variant?.vehicle_id;

      //   if (
      //     !isValidRef(vehicle) ||
      //     !isValidRef(vehicle?.brand_id) ||
      //     !isValidRef(vehicle?.body_type_id) ||
      //     !isValidRef(variant) ||
      //     !isValidRef(nestedVehicle) ||
      //     !isValidRef(nestedVehicle?.brand_id) ||
      //     !isValidRef(nestedVehicle?.body_type_id)
      //   ) {
      //     return false;
      //   }

      //   const isValidModelArray = (models) =>
      //     Array.isArray(models)
      //       ? models.every(
      //           (m) =>
      //             isValidRef(m) &&
      //             isValidRef(m.brand_id) &&
      //             isValidRef(m.body_type_id)
      //         )
      //       : true;

      //   return (
      //     isValidModelArray(vehicle.similar_model) &&
      //     isValidModelArray(vehicle.compair_model) &&
      //     isValidModelArray(nestedVehicle.similar_model) &&
      //     isValidModelArray(nestedVehicle.compair_model)
      //   );
      // };


      const vehiclePriceing = vehiclePriceingRaw.filter(isValidPricingActiveDelete);

      if (vehiclePriceing.length === 0) {
        responseData.msg = "No such vehicle pricing exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehiclePriceing;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle pricing data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle pricing data." });
    }
  }
  ,
  get_admin_all_active_vehiclePriceing: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;
      const query = { activestatus: true, deletestatus: false };

      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.brand_id) query.brand_id = dataid.brand_id;
      if (dataid.variant_id) query.variant_id = dataid.variant_id;

      const sortByIndex = { index_number: 1 };

      const vehiclePriceingRaw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(
        query,
        {},
        sortByIndex
      );


      const vehiclePriceing = vehiclePriceingRaw.filter(isValidPricingActiveDelete);

      if (vehiclePriceing.length === 0) {
        responseData.msg = "No such vehicle pricing exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehiclePriceing;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle pricing data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle pricing data." });
    }
  }

  ,

  get_admin_ids_for_edit_vehiclePriceing: async (req, res) => {
    try {
      let responseData = {};
      const sortByIndex = { index_number: 1 };

      let _ids = req.query.ids;

      // ✅ Normalize: Convert single ID to array if it's not already
      if (!_ids) {
        responseData.msg = "Please provide 'ids' in the query string.";
        return responseHelper.error(res, responseData);
      }

      if (!Array.isArray(_ids)) {
        _ids = [_ids]; // convert string to array
      }

      if (_ids.length === 0) {
        responseData.msg = "Please provide at least one ID.";
        return responseHelper.error(res, responseData);
      }

      const getQuery = {
        activestatus: true,
        deletestatus: false,
        activestatus: true,
        _id: { $in: _ids },
      };

      const vehiclePriceingraw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(
        getQuery,
        {},
        sortByIndex
      );


      const vehiclePriceing = vehiclePriceingraw.filter(isValidPricingActiveDelete);

      if (vehiclePriceing.length === 0) {
        responseData.msg = "No such vehicle pricing exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehiclePriceing;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle pricing data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle pricing data." });
    }
  }

  ,
  delete_admin_vehiclePriceing: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehiclePriceing = await vehiclePriceingDbHandler.updatevehiclePriceingDetailsById(_id, { deletestatus: true });
      if (!vehiclePriceing) {
        responseData.msg = "No Such vehiclePriceing exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Deleted Successfully.";
      responseData.data = vehiclePriceing;
      return responseHelper.success(res, responseData);



    } catch (error) {
      log.error('failed to Deleted  vehiclePriceing data with error::', error);
      responseData.msg = 'failed to Delete vehiclePriceing data'
      return responseHelper.error(res, responseData);
    }
  },

  multiple_delete_admin_vehiclePriceing: async (req, res) => {
    try {
      let responseData = {};
      const _ids = req.body.ids;


      if (!Array.isArray(_ids) || _ids.length === 0) {
        responseData.msg = "Please provide an array of IDs in the 'ids' body param.";
        return responseHelper.error(res, responseData);
      }

      const deleteQuery = {
        _id: { $in: _ids },
      };

      const updateObj = {
        deletestatus: true,
      };

      const vehiclePriceing = await vehiclePriceingDbHandler.updatevehiclePriceingByQuery(deleteQuery, updateObj);

      if (!vehiclePriceing || vehiclePriceing.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Vehicle pricing records deleted successfully.";
      responseData.data = vehiclePriceing;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete vehicle pricing data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete vehicle pricing data." });
    }
  }


  ,

  update_admin_vehiclePriceing: async (req, res) => {
    try {
      log.info('Recieved request for add vehiclePriceing:', req.body);
      let responseData = {};
      const _id = req.body._id
      const { vehicle_id, variant_id, brand_id, index_number, states } = req.body;

      // Validate required fields
      if (!vehicle_id || !variant_id || !brand_id || !index_number || !Array.isArray(states)) {
        responseData.msg = "Missing required fields or invalid states format.";
        return responseHelper.error(res, responseData);
      }


      const query = {
        deletestatus: false,
         vehicle_id, variant_id, brand_id,
        _id: { $ne: _id }
      };
      const existing = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "Pricing already exists for Same Brand ,Model and Variant. for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const priceingActiveDeleteFiltered = existing.filter(isValidPricingActiveDelete);

      if (priceingActiveDeleteFiltered.length > 0) {
        responseData.msg = "Pricing already exists for Same Brand ,Model and Variant.";
        return responseHelper.error(res, responseData);
      }

      const priceingDeleteFiltered = existing.filter(isValidPricingOnlyDelete);
      if (priceingDeleteFiltered.length > 0) {
        responseData.msg = "Pricing already exists for Same Brand ,Model and Variant. for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const updatevehiclePriceing = {
        vehicle_id,
        variant_id,
        brand_id,
        index_number,
        states,
      }


      const data = await vehiclePriceingDbHandler.updatevehiclePriceingDetailsById(_id, updatevehiclePriceing);
      if (!data) {
        responseData.msg = "vehicle Price not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('vehiclePriceing updated in the database collection', data);
      responseData.msg = "vehicle Price updated Successfully.";
      return responseHelper.success(res, responseData);


    } catch (error) {
      log.error('failed to update vehiclePriceing with error::', error);
      responseData.msg = 'failed to update vehiclePriceing';
      return responseHelper.error(res, responseData);
    }
  }
  ,

  multiple_update_admin_vehiclePriceing: async (req, res) => {
    try {
      log.info('Received request for multiple vehicle price updates:', req.body);
      let responseData = {};

      const updates = req.body; // This should be an array of objects

      if (!Array.isArray(updates) || updates.length === 0) {
        responseData.msg = "Invalid or empty update data.";
        return responseHelper.error(res, responseData);
      }

      for (const item of updates) {
        const { _id, csd_base_price, CSD_ex_showroom_price, exshowroom_civil_price } = item;

        if (!_id) continue; // skip if no ID

        const updateObj = {
          csd_base_price,
          CSD_ex_showroom_price,
          exshowroom_civil_price
        };

        await vehiclePriceingDbHandler.updatevehiclePriceingByQuery({ _id }, updateObj);
      }

      responseData.msg = "Vehicle pricing updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to update multiple vehicle pricing entries:', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicle pricing.' });
    }
  }

  ,
  update_admin_active_inactive: async (req, res) => {
    try {

      let responseData = {};
      const _id = req.body._id

      const updateactive = {
        activestatus: req.body.activestatus
      }

      const data = await vehiclePriceingDbHandler.updatevehiclePriceingDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "vehiclePriceing not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('vehiclePriceing updated in the database collection', data);
      responseData.msg = "vehiclePriceing updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update vehiclePriceing with error::', error);
      responseData.msg = 'failed to update vehiclePriceing';
      return responseHelper.error(res, responseData);
    }
  }


};