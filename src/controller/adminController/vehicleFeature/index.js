'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleFeatureController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleFeatureDbHandler = dbService.VehicleFeature;
const { processFeatureData } = require('../vehicleFeature/featureSaveUpdate');
const { ObjectId } = require("mongodb");

const isValidVehicleFeatureActiveDelete = (item) => {
  const isValidRef = (ref) => {
    // Treat null, undefined, string, or ObjectId as valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }

    // Populated object with deletestatus and activestatus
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

  const isValidVehicle = (vehicle) => {
    if (vehicle === null || vehicle === undefined) return true;
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle.brand_id)) return false;
    if (!isValidRef(vehicle.body_type_id)) return false;
    if (!isValidModelArray(vehicle.similar_model)) return false;
    if (!isValidModelArray(vehicle.compair_model)) return false;
    return true;
  };

  const isValidSubVehicle = (subVehicle) => {
    if (subVehicle === null || subVehicle === undefined) return true;
    if (!isValidRef(subVehicle)) return false;
    if (!isValidRef(subVehicle.brand_id)) return false;
    if (!isValidVehicle(subVehicle.vehicle_id)) return false;
    if (!isValidRef(subVehicle.fuel_type_id)) return false;
    if (!isValidRef(subVehicle.transmission_id)) return false;
    return true;
  };

  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    if (!isValidSubVehicle(variant.sub_vehicle_id)) return false;
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidRef(variant.sitting_id)) return false;
    return true;
  };

  const isValidFeatureArray = (features) => {
    if (!Array.isArray(features)) return true;
    return features.every(
      (f) =>
        isValidRef(f?.feature_category_id) &&
        isValidRef(f?.input_type_id)
    );
  };

  // ✅ Use nullish coalescing (??) to avoid defaulting to null on falsy values like ''
  const brand = item.brand_id ?? null;
  const vehicle = item.vehicle_id ?? null;
  const subVehicle = item.sub_vehicle_id ?? null;
  const variant = item.variant_id ?? null;
  const features = item.features ?? [];

  // Final validation
  if (!isValidRef(brand)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidSubVehicle(subVehicle)) return false;
  if (!isValidVariant(variant)) return false;
  if (!isValidFeatureArray(features)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVehicleFeatureOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    // Treat null, undefined, string, or ObjectId as valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }

    // Populated object with deletestatus and activestatus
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

  const isValidVehicle = (vehicle) => {
    if (vehicle === null || vehicle === undefined) return true;
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle.brand_id)) return false;
    if (!isValidRef(vehicle.body_type_id)) return false;
    if (!isValidModelArray(vehicle.similar_model)) return false;
    if (!isValidModelArray(vehicle.compair_model)) return false;
    return true;
  };

  const isValidSubVehicle = (subVehicle) => {
    if (subVehicle === null || subVehicle === undefined) return true;
    if (!isValidRef(subVehicle)) return false;
    if (!isValidRef(subVehicle.brand_id)) return false;
    if (!isValidVehicle(subVehicle.vehicle_id)) return false;
    if (!isValidRef(subVehicle.fuel_type_id)) return false;
    if (!isValidRef(subVehicle.transmission_id)) return false;
    return true;
  };

  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    if (!isValidSubVehicle(variant.sub_vehicle_id)) return false;
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidRef(variant.sitting_id)) return false;
    return true;
  };

  const isValidFeatureArray = (features) => {
    if (!Array.isArray(features)) return true;
    return features.every(
      (f) =>
        isValidRef(f?.feature_category_id) &&
        isValidRef(f?.input_type_id)
    );
  };

  // ✅ Use nullish coalescing (??) to avoid defaulting to null on falsy values like ''
  const brand = item.brand_id ?? null;
  const vehicle = item.vehicle_id ?? null;
  const subVehicle = item.sub_vehicle_id ?? null;
  const variant = item.variant_id ?? null;
  const features = item.features ?? [];

  // Final validation
  if (!isValidRef(brand)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidSubVehicle(subVehicle)) return false;
  if (!isValidVariant(variant)) return false;
  if (!isValidFeatureArray(features)) return false;

  return true;
};
function hasDuplicateFeatureIds(features) {
  const ids = features.map(f => f.feature_id?.toString());
  return new Set(ids).size !== ids.length;
}

module.exports = {

  // ✅ CREATE
  add_admin_vehicleFeature: async (req, res) => {
    try {
      let responseData = {};
      let { vehicle_id, sub_vehicle_id, variant_id, features, brand_id } = req.body;

      // Ensure missing IDs are set to null
      vehicle_id = vehicle_id || null;
      sub_vehicle_id = sub_vehicle_id || null;
      variant_id = variant_id || null;
      brand_id = brand_id || null;

      if (!Array.isArray(features) || features.length === 0) {
        responseData.msg = "Features array is required and cannot be empty.";
        return responseHelper.error(res, responseData);
      }

      // ✅ Check for duplicate feature_id
      if (hasDuplicateFeatureIds(features)) {
        responseData.msg = "Duplicate feature_id is not allowed in the features array.";
        return responseHelper.error(res, responseData);
      }

      // const newVehicleFeature = {
      //   vehicle_id,
      //   sub_vehicle_id,
      //   variant_id,
      //   features,
      // };

      // const data = await vehicleFeatureDbHandler.createvehicleFeature(newVehicleFeature);
      const data = await processFeatureData(vehicle_id, sub_vehicle_id, variant_id, features, brand_id);

      if (!data) {
        responseData.msg = "Failed to create vehicle feature.";
        return responseHelper.error(res, responseData);
      }

      log.info("VehicleFeature created:", data);
      responseData.msg = "VehicleFeature created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Error while creating vehicle feature:", error);
      return responseHelper.error(res, { msg: "Failed to create vehicle feature." });
    }
  },
  get_admin_allvehicleFeature: async (req, res) => {
    try {
      let responseData = {};

      // Step 1: Fetch raw vehicle features (only those with all 3 IDs set)
      const rawVehicleFeatures = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery({
        deletestatus: false,
        vehicle_id: { $ne: null },
        sub_vehicle_id: { $ne: null },
        variant_id: { $ne: null },
      });


      // Step 3: Filter valid entries
      const vehicleFeatures = rawVehicleFeatures.filter(isValidVehicleFeatureActiveDelete);

      if (vehicleFeatures.length === 0) {
        return responseHelper.error(res, { msg: "No valid vehicle features found." });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleFeatures;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while fetching vehicle features:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle features.' });
    }
  },
  get_admin_all_active_vehicleFeature: async (req, res) => {
    try {
      let responseData = {};

      // Step 1: Fetch raw vehicle features (only those with all 3 IDs set)
      const rawVehicleFeatures = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery({
        deletestatus: false,
        activestatus: true,
        vehicle_id: { $ne: null },
        sub_vehicle_id: { $ne: null },
        variant_id: { $ne: null },
      });

      // Step 3: Filter valid entries
      const vehicleFeatures = rawVehicleFeatures.filter(isValidVehicleFeatureActiveDelete);

      if (vehicleFeatures.length === 0) {
        return responseHelper.error(res, { msg: "No valid vehicle features found." });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleFeatures;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while fetching vehicle features:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle features.' });
    }
  },
  get_admin_single_vehicleFeature: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;

      const vehicleFeature = await vehicleFeatureDbHandler.getvehicleFeatureDetailsById(_id);
      if (!vehicleFeature) {
        responseData.msg = "Vehicle feature not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleFeature;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while fetching vehicle feature by ID:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle feature.' });
    }
  },
  delete_admin_vehicleFeature: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;

      const deleted = await vehicleFeatureDbHandler.updatevehicleFeatureDetailsById(_id, { deletestatus: true });
      if (!deleted) {
        responseData.msg = "Vehicle feature not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Vehicle feature deleted successfully.";
      responseData.data = deleted;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while deleting vehicle feature:', error);
      return responseHelper.error(res, { msg: 'Failed to delete vehicle feature.' });
    }
  },
  update_admin_vehicleFeature: async (req, res) => {
    try {
      let responseData = {};
      let { _id, vehicle_id, sub_vehicle_id, variant_id, features, brand_id } = req.body;

      if (!_id) {
        responseData.msg = "Vehicle feature ID is required.";
        return responseHelper.error(res, responseData);
      }

      if (!Array.isArray(features) || features.length === 0) {
        responseData.msg = "Features array is required and cannot be empty.";
        return responseHelper.error(res, responseData);
      }

      // ✅ Check for duplicate feature_id
      if (hasDuplicateFeatureIds(features)) {
        responseData.msg = "Duplicate feature_id is not allowed in the features array.";
        return responseHelper.error(res, responseData);
      }

      // Set missing fields to null
      vehicle_id = vehicle_id || null;
      sub_vehicle_id = sub_vehicle_id || null;
      variant_id = variant_id || null;
      brand_id = brand_id || null;

      const updatedVehicleFeature = {
        vehicle_id,
        sub_vehicle_id,
        variant_id,
        features,
      };

      // const updated = await vehicleFeatureDbHandler.updatevehicleFeatureDetailsById(_id, updatedVehicleFeature);
      const updated = await processFeatureData(vehicle_id, sub_vehicle_id, variant_id, features, brand_id);
      if (!updated) {
        responseData.msg = "Vehicle feature not found or update failed.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Vehicle feature updated successfully.";
      responseData.data = updated;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Error while updating vehicle feature:", error);
      return responseHelper.error(res, { msg: "Failed to update vehicle feature." });
    }
  },
  update_admin_active_inactive: async (req, res) => {
    try {

      let responseData = {};
      const _id = req.body._id

      const updateactive = {
        activestatus: req.body.activestatus
      }

      const data = await vehicleFeatureDbHandler.updatevehicleFeatureDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "vehicleFeature not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('vehicleFeature updated in the database collection', data);
      responseData.msg = "vehicleFeature updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update vehicleFeature with error::', error);
      responseData.msg = 'failed to update vehicleFeature';
      return responseHelper.error(res, responseData);
    }
  },
  get_admin_allvehiclefeature_by_vehiclevarientsubvehicleId: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query; // ✅ <-- not req.params


      const query = { activestatus: true, deletestatus: false };

      if (dataid.vehicle_id) {
        query.vehicle_id = dataid.vehicle_id;


      } else {
        query.vehicle_id = null;

      }
      if (dataid.sub_vehicle_id) {
        query.sub_vehicle_id = dataid.sub_vehicle_id;

      } else {
        query.sub_vehicle_id = null;
      }
      if (dataid.variant_id) {
        query.variant_id = dataid.variant_id;

      } else {
        query.variant_id = null;
      }


      const result = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(query);


      // Common reusable check
      const isValidRef = (ref) => {
        return !ref || (ref.deletestatus === false && ref.activestatus === true);
      };

      const isValidModelArray = (models) =>
        Array.isArray(models)
          ? models.every(
            (m) =>
              isValidRef(m) &&
              isValidRef(m.brand_id) &&
              isValidRef(m.body_type_id)
          )
          : true;

      const isValidFeature = (item) => {
        if (!item || (item.deletestatus === true && item.activestatus === false)) return false;

        const {
          vehicle_id: vehicle,
          sub_vehicle_id: subVehicle,
          variant_id: variant,
          brand_id: brand,
          features,
        } = item;

        if (
          !isValidRef(vehicle) ||
          !isValidRef(variant) ||
          !isValidRef(variant?.vehicle_id) ||
          !isValidRef(variant?.vehicle_id?.brand_id) ||
          !isValidRef(variant?.vehicle_id?.body_type_id) ||
          !isValidRef(subVehicle) ||
          !isValidRef(brand)
        ) {
          return false;
        }

        // Validate features array
        const areFeaturesValid =
          Array.isArray(features) &&
          features.length > 0 &&
          features.every(
            (f) =>
              isValidRef(f?.feature_id) &&
              isValidRef(f?.feature_id?.feature_category_id)
          );

        if (!areFeaturesValid) return false;

        // similar_model and compair_model
        return (
          isValidModelArray(vehicle.similar_model) &&
          isValidModelArray(vehicle.compair_model)
        );
      };


      // Step 3: Filter the valid entries
      const vehicleFeatures = result.filter(isValidFeature);


      if (vehicleFeatures.length === 0) {
        responseData.msg = "No valid vehicle features found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully";
      responseData.data = vehicleFeatures;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Error fetching vehicle feature data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch data" });
    }
  }


};
