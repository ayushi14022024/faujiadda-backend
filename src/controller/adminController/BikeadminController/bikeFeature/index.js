'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeFeatureController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeFeatureDbHandler = dbService.BikeFeature;
const { processFeatureData } = require('../bikeFeature/featureSaveUpdate');
const { ObjectId } = require("mongodb");

const isValidBikeFeatureActiveDelete = (item) => {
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

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };


  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidBike(variant.vehicle_id)) return false;
    if (!isValidRef(variant.brand_id)) return false;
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
  const Bike = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;
  const features = item.features ?? [];

  // Final validation
  if (!isValidRef(brand)) return false;
  if (!isValidBike(Bike)) return false;
  if (!isValidVariant(variant)) return false;
  if (!isValidFeatureArray(features)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidBikeFeatureOnlyDelete = (item) => {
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

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };

  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidBike(variant.vehicle_id)) return false;
    if (!isValidRef(variant.brand_id)) return false;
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
  const Bike = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;
  const features = item.features ?? [];

  // Final validation
  if (!isValidRef(brand)) return false;
  if (!isValidBike(Bike)) return false;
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
  add_admin_BikeFeature: async (req, res) => {
    try {
      let responseData = {};
      let { vehicle_id, variant_id, features, brand_id } = req.body;

      // Ensure missing IDs are set to null
      vehicle_id = vehicle_id || null;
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

      // const newBikeFeature = {
      //   vehicle_id,
      //   variant_id,
      //   features,
      // };

      // const data = await BikeFeatureDbHandler.createBikeFeature(newBikeFeature);
      const data = await processFeatureData(vehicle_id,variant_id, features, brand_id);

      if (!data) {
        responseData.msg = "Failed to create Bike feature.";
        return responseHelper.error(res, responseData);
      }

      log.info("BikeFeature created:", data);
      responseData.msg = "BikeFeature created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Error while creating Bike feature:", error);
      return responseHelper.error(res, { msg: "Failed to create Bike feature." });
    }
  },
  get_admin_allBikeFeature: async (req, res) => {
    try {
      let responseData = {};

      // Step 1: Fetch raw Bike features (only those with all 3 IDs set)
      const rawBikeFeatures = await BikeFeatureDbHandler.getBikeFeatureDetailsByQuery({
        deletestatus: false,
        vehicle_id: { $ne: null },
        variant_id: { $ne: null },
      });


      // Step 3: Filter valid entries
      const BikeFeatures = rawBikeFeatures.filter(isValidBikeFeatureActiveDelete);

      if (BikeFeatures.length === 0) {
        return responseHelper.error(res, { msg: "No valid Bike features found." });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeFeatures;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while fetching Bike features:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch Bike features.' });
    }
  },
  get_admin_all_active_BikeFeature: async (req, res) => {
    try {
      let responseData = {};

      // Step 1: Fetch raw Bike features (only those with all 3 IDs set)
      const rawBikeFeatures = await BikeFeatureDbHandler.getBikeFeatureDetailsByQuery({
        deletestatus: false,
        activestatus: true,
        vehicle_id: { $ne: null },
        variant_id: { $ne: null },
      });

      // Step 3: Filter valid entries
      const BikeFeatures = rawBikeFeatures.filter(isValidBikeFeatureActiveDelete);

      if (BikeFeatures.length === 0) {
        return responseHelper.error(res, { msg: "No valid Bike features found." });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeFeatures;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while fetching Bike features:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch Bike features.' });
    }
  },
  get_admin_single_BikeFeature: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;

      const BikeFeature = await BikeFeatureDbHandler.getBikeFeatureDetailsById(_id);
      if (!BikeFeature) {
        responseData.msg = "Bike feature not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeFeature;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while fetching Bike feature by ID:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch Bike feature.' });
    }
  },
  delete_admin_BikeFeature: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;

      const deleted = await BikeFeatureDbHandler.updateBikeFeatureDetailsById(_id, { deletestatus: true });
      if (!deleted) {
        responseData.msg = "Bike feature not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Bike feature deleted successfully.";
      responseData.data = deleted;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error while deleting Bike feature:', error);
      return responseHelper.error(res, { msg: 'Failed to delete Bike feature.' });
    }
  },
  update_admin_BikeFeature: async (req, res) => {
    try {
      let responseData = {};
      let { _id, vehicle_id, variant_id, features, brand_id } = req.body;

      if (!_id) {
        responseData.msg = "Bike feature ID is required.";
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
      variant_id = variant_id || null;
      brand_id = brand_id || null;

      const updatedBikeFeature = {
        vehicle_id,
        variant_id,
        features,
      };

      // const updated = await BikeFeatureDbHandler.updateBikeFeatureDetailsById(_id, updatedBikeFeature);
      const updated = await processFeatureData(vehicle_id, variant_id, features, brand_id);
      if (!updated) {
        responseData.msg = "Bike feature not found or update failed.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Bike feature updated successfully.";
      responseData.data = updated;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Error while updating Bike feature:", error);
      return responseHelper.error(res, { msg: "Failed to update Bike feature." });
    }
  },
  update_admin_active_inactive: async (req, res) => {
    try {

      let responseData = {};
      const _id = req.body._id

      const updateactive = {
        activestatus: req.body.activestatus
      }

      const data = await BikeFeatureDbHandler.updateBikeFeatureDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "BikeFeature not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('BikeFeature updated in the database collection', data);
      responseData.msg = "BikeFeature updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update BikeFeature with error::', error);
      responseData.msg = 'failed to update BikeFeature';
      return responseHelper.error(res, responseData);
    }
  },
  get_admin_allBikefeature_by_BikevarientId: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query; // ✅ <-- not req.params


      const query = { activestatus: true, deletestatus: false };

      if (dataid.vehicle_id) {
        query.vehicle_id = dataid.vehicle_id;


      } else {
        query.vehicle_id = null;

      }
     
      if (dataid.variant_id) {
        query.variant_id = dataid.variant_id;

      } else {
        query.variant_id = null;
      }


      const result = await BikeFeatureDbHandler.getBikeFeatureDetailsByQuery(query);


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
          vehicle_id: Bike,
          variant_id: variant,
          brand_id: brand,
          features,
        } = item;

        if (
          !isValidRef(Bike) ||
          !isValidRef(variant) ||
          !isValidRef(variant?.vehicle_id) ||
          !isValidRef(variant?.vehicle_id?.brand_id) ||
          !isValidRef(variant?.vehicle_id?.body_type_id) ||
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
          isValidModelArray(Bike.similar_model) &&
          isValidModelArray(Bike.compair_model)
        );
      };


      // Step 3: Filter the valid entries
      const BikeFeatures = result.filter(isValidFeature);


      if (BikeFeatures.length === 0) {
        responseData.msg = "No valid Bike features found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully";
      responseData.data = BikeFeatures;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Error fetching Bike feature data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch data" });
    }
  }


};
