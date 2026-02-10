
'use strict';

const logger = require('../../../services/logger');
const log = new logger('adminvehicleVarientController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');

const vehicleVarientDbHandler = dbService.VehicleVarient;
const subVehicleMasterDbHandler = dbService.SubVehicleTag;
const { ObjectId } = require("mongodb");

const isValidVariantActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;

    if (typeof ref === 'string' || ref instanceof ObjectId) return true;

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

  const brand = item.brand_id;
  if (!isValidRef(brand)) return false;

  const vehicle = item.vehicle_id;
  if (vehicle === null || vehicle === undefined) return true;
  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle.brand_id)) return false;
  if (!isValidRef(vehicle.body_type_id)) return false;
  if (!isValidModelArray(vehicle.similar_model)) return false;
  if (!isValidModelArray(vehicle.compair_model)) return false;

  const subVehicle = item.sub_vehicle_id;
  if (subVehicle === null || subVehicle === undefined) return true;
  if (!isValidRef(subVehicle)) return false;
  if (!isValidRef(subVehicle.brand_id)) return false;

  const subVehicleVehicle = subVehicle.vehicle_id;
  if (subVehicleVehicle === null || subVehicleVehicle === undefined) return true;
  if (!isValidRef(subVehicleVehicle)) return false;
  if (!isValidRef(subVehicleVehicle.brand_id)) return false;
  if (!isValidRef(subVehicleVehicle.body_type_id)) return false;
  if (!isValidModelArray(subVehicleVehicle.similar_model)) return false;
  if (!isValidModelArray(subVehicleVehicle.compair_model)) return false;

  if (!isValidRef(subVehicle.fuel_type_id)) return false;
  if (!isValidRef(subVehicle.transmission_id)) return false;

  const sitting = item.sitting_id;
  if (!isValidRef(sitting)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVariantOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;

    if (typeof ref === 'string' || ref instanceof ObjectId) return true;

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

  const brand = item.brand_id;
  if (!isValidRef(brand)) return false;

  const vehicle = item.vehicle_id;
  if (vehicle === null || vehicle === undefined) return true;
  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle.brand_id)) return false;
  if (!isValidRef(vehicle.body_type_id)) return false;
  if (!isValidModelArray(vehicle.similar_model)) return false;
  if (!isValidModelArray(vehicle.compair_model)) return false;

  const subVehicle = item.sub_vehicle_id;
  if (subVehicle === null || subVehicle === undefined) return true;
  if (!isValidRef(subVehicle)) return false;
  if (!isValidRef(subVehicle.brand_id)) return false;

  const subVehicleVehicle = subVehicle.vehicle_id;
  if (subVehicleVehicle === null || subVehicleVehicle === undefined) return true;
  if (!isValidRef(subVehicleVehicle)) return false;
  if (!isValidRef(subVehicleVehicle.brand_id)) return false;
  if (!isValidRef(subVehicleVehicle.body_type_id)) return false;
  if (!isValidModelArray(subVehicleVehicle.similar_model)) return false;
  if (!isValidModelArray(subVehicleVehicle.compair_model)) return false;

  if (!isValidRef(subVehicle.fuel_type_id)) return false;
  if (!isValidRef(subVehicle.transmission_id)) return false;

  const sitting = item.sitting_id;
  if (!isValidRef(sitting)) return false;

  return true;
};
const isValidSubVehicleActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m?.brand_id)) return false;
      if (!isValidRef(m?.body_type_id)) return false;
    }
    return true;
  };

  const vehicle = item?.vehicle_id ?? null;

  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle?.brand_id)) return false;
  if (!isValidRef(vehicle?.body_type_id)) return false;
  if (!isValidModelArray(vehicle?.similar_model)) return false;
  if (!isValidModelArray(vehicle?.compair_model)) return false;

  if (!isValidRef(item?.brand_id)) return false;
  if (!isValidRef(item?.fuel_type_id)) return false;
  if (!isValidRef(item?.transmission_id)) return false;

  return true;
};

module.exports = {
  add_admin_vehicleVarient: async (req, res) => {
    try {
       const responseData = {};
      const { brand_id, vehicle_id, variant_name, sub_vehicle_id, sitting_id, index_number, CSD_toggle } = req.body;
      let icon = req.file ? `https://new.foujiadda.in/uploads/${req.file.filename}` : '';

      if (!vehicle_id || !variant_name || !index_number || !sitting_id || !brand_id) {
        return responseHelper.error(res, { msg: "Brand Name, Model Name, Variant Name, Seat Number and Index Number are required." });
      }

      const namequery = {
        variant_name,
        vehicle_id,
        deletestatus: false
      }
      const indexquery = {
        index_number: { $regex: `^${index_number}$`, $options: "i" },
        deletestatus: false
      }
      const nameexisting = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(namequery);
      const indexexisting = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(indexquery);

      const MyInactiveiltered = nameexisting.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Variant Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const variantActiveDeleteFiltered = nameexisting.filter(isValidVariantActiveDelete);

      if (variantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists";
        return responseHelper.error(res, responseData);
      }

      const variantDeleteFiltered = nameexisting.filter(isValidVariantOnlyDelete);
      if (variantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const MyInactiveindexfiltered = indexexisting.filter(isValidMyInactive);
      if (MyInactiveindexfiltered.length > 0) {
        responseData.msg = "This Variant Index already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const indexvariantActiveDeleteFiltered = indexexisting.filter(isValidVariantActiveDelete);

      if (indexvariantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists";
        return responseHelper.error(res, responseData);
      }

      const indexvariantDeleteFiltered = indexexisting.filter(isValidVariantOnlyDelete);
      if (indexvariantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const newVariant = { vehicle_id, variant_name, index_number, CSD_toggle, sitting_id, brand_id, icon };
      if (sub_vehicle_id) newVariant.sub_vehicle_id = sub_vehicle_id;

      const created = await vehicleVarientDbHandler.createvehicleVarient(newVariant);
      if (!created) return responseHelper.error(res, { msg: "Failed to create vehicle variant." });

      return responseHelper.success(res, { msg: "Vehicle variant created successfully." });
    } catch (error) {
      log.error('Failed to create vehicle variant:', error);
      return responseHelper.error(res, { msg: 'Failed to create vehicle variant' });
    }
  },

  update_admin_vehicleVarient: async (req, res) => {
    try {
       const responseData = {};
      const { _id, brand_id, vehicle_id, variant_name, sitting_id, sub_vehicle_id, index_number, CSD_toggle } = req.body;
      let icon = req.file ? `https://new.foujiadda.in/uploads/${req.file.filename}` : '';

      if (!_id || !vehicle_id || !variant_name || !index_number || !sitting_id || !brand_id) {
        return responseHelper.error(res, { msg: "ID, Brand Name, Model Name, Variant Name, Seat Number and Index Number are required." });
      }


      const namequery = {
        variant_name,
        vehicle_id,
        deletestatus: false,
        _id: { $ne: _id }
      }
      const indexquery = {
        index_number: { $regex: `^${index_number}$`, $options: "i" },
        deletestatus: false,
        _id: { $ne: _id }
      }
      const nameexisting = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(namequery);
      const indexexisting = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(indexquery);

      const MyInactiveiltered = nameexisting.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Variant Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const variantActiveDeleteFiltered = nameexisting.filter(isValidVariantActiveDelete);

      if (variantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists";
        return responseHelper.error(res, responseData);
      }

      const variantDeleteFiltered = nameexisting.filter(isValidVariantOnlyDelete);
      if (variantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const MyInactiveindexfiltered = indexexisting.filter(isValidMyInactive);
      if (MyInactiveindexfiltered.length > 0) {
        responseData.msg = "This Variant Index already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const indexvariantActiveDeleteFiltered = indexexisting.filter(isValidVariantActiveDelete);

      if (indexvariantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists";
        return responseHelper.error(res, responseData);
      }

      const indexvariantDeleteFiltered = indexexisting.filter(isValidVariantOnlyDelete);
      if (indexvariantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const updatedData = { vehicle_id, variant_name, index_number, CSD_toggle, sitting_id, brand_id };
      if (sub_vehicle_id === '') updatedData.sub_vehicle_id = null;
      else if (sub_vehicle_id) updatedData.sub_vehicle_id = sub_vehicle_id;
      if (icon) updatedData.icon = icon;

      const updated = await vehicleVarientDbHandler.updatevehicleVarientDetailsById(_id, updatedData);
      if (!updated) return responseHelper.error(res, { msg: "Vehicle Variant does not exist." });

      return responseHelper.success(res, { msg: "Vehicle Variant updated successfully." });
    } catch (error) {
      log.error('Failed to update vehicleVariant:', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicleVariant' });
    }
  },

  get_admin_allvehicleVarient_by_vehicleSubvehicleId: async (req, res) => {
    try {
      const query = { deletestatus: false };
      if (req.query.vehicle_id) query.vehicle_id = req.query.vehicle_id;
      if (req.query.sub_vehicle_id) query.sub_vehicle_id = req.query.sub_vehicle_id;

      const raw = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(query);
      const filtered = raw.filter(isValidVariantActiveDelete).map((item) => {
        if (item.variant_name && item.index_number !== undefined) {
          item.variant_name = `${item.variant_name}, ${item.index_number}`;
        }
        return item;
      });

      if (!filtered.length) return responseHelper.error(res, { msg: "No such vehicleVarient exists" });
      return responseHelper.success(res, { msg: "Data fetched successfully.", data: filtered });
    } catch (error) {
      log.error('Failed to fetch vehicleVarient data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleVarient data' });
    }
  },

  get_admin_all_active_vehicleVarient_by_vehicleSubvehicleId: async (req, res) => {
    try {
      const query = { deletestatus: false, activestatus: true };
      if (req.query.vehicle_id) query.vehicle_id = req.query.vehicle_id;
      if (req.query.sub_vehicle_id) query.sub_vehicle_id = req.query.sub_vehicle_id;

      const raw = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(query);
      const filtered = raw.filter(isValidVariantActiveDelete).map((item) => {
        if (item.variant_name && item.index_number !== undefined) {
          item.variant_name = `${item.variant_name}, ${item.index_number}`;
        }
        return item;
      });

      if (!filtered.length) return responseHelper.error(res, { msg: "No such vehicleVarient exists" });
      return responseHelper.success(res, { msg: "Data fetched successfully.", data: filtered });
    } catch (error) {
      log.error('Failed to fetch vehicleVarient data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleVarient data' });
    }
  }
  ,
  get_admin_single_vehicleVarient: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleVarient = await vehicleVarientDbHandler.getvehicleVarientDetailsById(_id);

      if (!vehicleVarient || vehicleVarient.deletestatus === true) {
        responseData.msg = 'No Such vehicleVarient exists';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data Fetched Successfully.';
      responseData.data = vehicleVarient;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch vehicleVarient with error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleVarient data' });
    }
  },

  delete_admin_vehicleVarient: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleVarient = await vehicleVarientDbHandler.updatevehicleVarientDetailsById(_id, { deletestatus: true });

      if (!vehicleVarient) {
        responseData.msg = 'No Such vehicleVarient exists';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data Deleted Successfully.';
      responseData.data = vehicleVarient;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to delete vehicleVarient with error:', error);
      return responseHelper.error(res, { msg: 'Failed to delete vehicleVarient data' });
    }
  },

  multiple_delete_admin_vehiclevariant: async (req, res) => {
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

      const multipledelete = await vehicleVarientDbHandler.updatevehicleVarientByQuery(deleteQuery, updateObj);

      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete vehicle pricing data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },
  update_admin_active_inactive: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.body._id;
      const update = { activestatus: req.body.activestatus };

      const updated = await vehicleVarientDbHandler.updatevehicleVarientDetailsById(_id, update);

      if (!updated) {
        responseData.msg = 'VehicleVarient not Exist';
        return responseHelper.error(res, responseData);
      }

      log.info('VehicleVarient updated status in DB', updated);
      responseData.msg = 'VehicleVarient updated Successfully.';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to update vehicleVarient status with error:', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicleVarient' });
    }
  },
  get_admin_allsubVehicle_byVehicleMasterId: async (req, res) => {
    try {
      let responseData = {};
      let vehicleid = req.params.vehicleid

      const subVehicleMasterraw = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery({ vehicle_id: vehicleid, deletestatus: false, activestatus: true });


      const subVehicleMaster = subVehicleMasterraw.filter(isValidSubVehicleActiveDelete);

      if (subVehicleMaster.length === 0) {

        responseData.msg = "No such  Sub Model exists.";
        return responseHelper.error(res, responseData);
      }


      responseData.msg = "Data fetched successfully.";
      responseData.data = subVehicleMaster;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch  Sub Model data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch  Sub Model data.' });
    }
  },
};
