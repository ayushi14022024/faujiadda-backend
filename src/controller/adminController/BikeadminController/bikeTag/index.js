'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeTagController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeTagDbHandler = dbService.BikeTag;
const BikePriceingDbHandler = dbService.BikePriceing;
const userDbHandler = dbService.User;
const ratingDbHandler = dbService.BikeRating;
const stateDbHandler = dbService.State;
const BikeFeatureDbHandler = dbService.BikeFeature;
const { ObjectId } = require("mongodb");


const isValidBikeTagActiveDelete = (item) => {
  const brandModels = item?.brandmodels || [];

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

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };

  for (const brandEntry of brandModels) {
    if (brandEntry === null || brandEntry === undefined) continue;

    if (!isValidRef(brandEntry.brand_id)) return false;

    const models = brandEntry.models || [];
    for (const model of models) {
      if (!isValidBike(model)) return false;
    }
  }

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidBikeTagOnlyDelete = (item) => {
  const brandModels = item?.brandmodels || [];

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

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };

  for (const brandEntry of brandModels) {
    if (brandEntry === null || brandEntry === undefined) continue;

    if (!isValidRef(brandEntry.brand_id)) return false;

    const models = brandEntry.models || [];
    for (const model of models) {
      if (!isValidBike(model)) return false;
    }
  }

  return true;
};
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

  const isValidBike = (veh) => {
    if (veh === null || veh === undefined) return true;
    if (!isValidRef(veh)) return false;
    if (!isValidRef(veh.brand_id)) return false;
    if (!isValidRef(veh.body_type_id)) return false;
    if (!isValidModelArray(veh.similar_model)) return false;
    if (!isValidModelArray(veh.compair_model)) return false;
    return true;
  };


  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidBike(variant.vehicle_id)) return false;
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
  if (!isValidBike(item?.vehicle_id)) return false;
  if (!isValidVariant(item?.variant_id)) return false;
  if (!isValidStates(item?.states)) return false;

  return true;
};
const isValidRatingActiveDelete = (item) => {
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

  const isValidBike = (veh) => {
    if (veh === null || veh === undefined) return true;
    if (!isValidRef(veh)) return false;
    if (!isValidRef(veh.brand_id)) return false;
    if (!isValidRef(veh.body_type_id)) return false;
    if (!isValidModelArray(veh.similar_model)) return false;
    if (!isValidModelArray(veh.compair_model)) return false;
    return true;
  };

  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidBike(variant.vehicle_id)) return false;
    return true;
  };


  const user = item.rating_user_id ?? null;
  const Bike = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;


  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidBike(Bike)) return false;
  if (!isValidVariant(variant)) return false;;


  return true;
};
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

module.exports = {

  add_admin_BikeTag: async (req, res) => {


    try {
      let responseData = {};
      const { brandmodels, tag_name, slug, short_code } = req.body;

      const newBikeTag = {
        brandmodels,
        tag_name,
        slug,
        short_code
      };

      const data = await BikeTagDbHandler.createBikeTag(newBikeTag);
      if (!data) {
        responseData.msg = "Some error";
        return responseHelper.error(res, responseData);
      }

      log.info('BikeTag created in the database collection', data);
      responseData.msg = "BikeTag created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to create BikeTag:', error);
      return responseHelper.error(res, { msg: 'Failed to create BikeTag' });
    }
  },

  get_admin_allBikeTag: async (req, res) => {
    try {
      let responseData = {};
      const { tag_name } = req.body;
      let query = { deletestatus: false };

      if (tag_name) {
        query.tag_name = tag_name;
      }

      const BikeTagraw = await BikeTagDbHandler.getBikeTagDetailsByQuery(query);


      // const isValidBikeTag = (item) => {
      //   if (!item || item.deletestatus === true) return false;
      //   if (!Array.isArray(item.brandmodels)) return false;

      //   for (const bm of item.brandmodels) {
      //     if (!isValidRef(bm.brand_id)) return false;

      //     if (!Array.isArray(bm.models)) continue;

      //     for (const model of bm.models) {
      //       if (!isValidRef(model)) return false;

      //       if (!isValidRef(model.brand_id) || !isValidRef(model.body_type_id)) return false;

      //       // similar_model check
      //       if (!isValidModelArray(model.similar_model)) return false;

      //       // compair_model check
      //       if (!isValidModelArray(model.compair_model)) return false;
      //     }
      //   }

      //   return true;
      // };


      const BikeTags = BikeTagraw.filter(isValidBikeTagActiveDelete);

      if (BikeTags.length === 0) {
        responseData.msg = "No such BikeTag exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeTags;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to fetch Bike tag data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch Bike tag data.' });
    }
  },
  get_admin_all_active_BikeTag: async (req, res) => {
    try {
      let responseData = {};
      const { tag_name } = req.body;
      let query = { activestatus: true, deletestatus: false };

      if (tag_name) {
        query.tag_name = tag_name;
      }

      const BikeTagraw = await BikeTagDbHandler.getBikeTagDetailsByQuery(query);

      const BikeTags = BikeTagraw.filter(isValidBikeTagActiveDelete);

      if (BikeTags.length === 0) {
        responseData.msg = "No such BikeTag exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeTags;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to fetch Bike tag data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch Bike tag data.' });
    }
  },

  get_admin_single_BikeTag: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeTag = await BikeTagDbHandler.getBikeTagDetailsById(_id);
      if (!BikeTag) {
        responseData.msg = "No such BikeTag exists";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeTag;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to fetch BikeTag by ID:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeTag' });
    }
  },

  delete_admin_BikeTag: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeTag = await BikeTagDbHandler.updateBikeTagDetailsById(_id, { deletestatus: true });

      if (!BikeTag) {
        responseData.msg = "No such BikeTag exists";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "BikeTag deleted successfully.";
      responseData.data = BikeTag;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to delete BikeTag:', error);
      return responseHelper.error(res, { msg: 'Failed to delete BikeTag' });
    }
  },

  update_admin_BikeTag: async (req, res) => {
    try {
      log.info('Received request to update BikeTag:', req.body);
      let responseData = {};
      const _id = req.body._id;
      let { brandmodels, tag_name, slug, short_code } = req.body;

      // Parse if brandmodels is sent as string
      if (typeof brandmodels === "string") {
        try {
          brandmodels = JSON.parse(brandmodels);
        } catch (err) {
          log.error("Failed to parse brandmodels JSON string", err);
          return responseHelper.error(res, { msg: "Invalid format for brandmodels" });
        }
      }

      const updateBikeTag = {
        brandmodels,
        tag_name,
        slug,
        short_code
      };

      const data = await BikeTagDbHandler.updateBikeTagDetailsById(_id, updateBikeTag);
      if (!data) {
        responseData.msg = "BikeTag does not exist";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "BikeTag updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to update BikeTag:', error);
      return responseHelper.error(res, { msg: 'Failed to update BikeTag' });
    }
  },
  update_admin_active_inactive: async (req, res) => {
    try {

      let responseData = {};
      const _id = req.body._id

      const updateactive = {
        activestatus: req.body.activestatus
      }

      const data = await BikeTagDbHandler.updateBikeTagDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "BikeTag not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('BikeTag updated in the database collection', data);
      responseData.msg = "BikeTag updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update BikeTag with error::', error);
      responseData.msg = 'failed to update BikeTag';
      return responseHelper.error(res, responseData);
    }
  }
};
