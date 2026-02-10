
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminlikeunlikeController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const likeunlikeDbHandler = dbService.LikeUnlike;
const { ObjectId } = require("mongodb");


const isValidLikeUnlikeActiveDelete = (item) => {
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

 const isValidRating = (rating) => {
    if (rating === null || rating === undefined) return true;
    if (!isValidRef(rating)) return false;
    if (!isValidRef(rating.rating_user_id)) return false;
    if (!isValidVehicle(rating.vehicle_id)) return false;
    if (!isValidVariant(rating.variant_id)) return false;
    return true;
  };

  const user = item.likeunlike_user_id   ?? null;
  const rating = item.rating_id ?? null;


  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidRating(rating)) return false;


  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidLikeUnlikeOnlyDelete = (item) => {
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

 const isValidRating = (rating) => {
    if (rating === null || rating === undefined) return true;
    if (!isValidRef(rating)) return false;
    if (!isValidRef(rating.rating_user_id)) return false;
    if (!isValidVehicle(rating.vehicle_id)) return false;
    if (!isValidVariant(rating.variant_id)) return false;
    return true;
  };

  const user = item.likeunlike_user_id   ?? null;
  const rating = item.rating_id ?? null;


  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidRating(rating)) return false;


  return true;
};

module.exports = {

  add_admin_likeunlike: async (req, res) => {
    try {
      let responseData = {};
      const { rating_id, likeunlike_user_id  , reaction } = req.body;

      const newlikeunlike = {
      
        rating_id,
        likeunlike_user_id  ,
       reaction
      };

      const data = await likeunlikeDbHandler.createlikeunlike(newlikeunlike);
      if (!data) {
        responseData.msg = "Some error occurred while saving.";
        return responseHelper.error(res, responseData);
      }

      log.info("likeunlike created in the database collection", data);
      responseData.msg = "Vehicle likeunlike created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Failed to create likeunlike with error:", error);
      return responseHelper.error(res, { msg: "Failed to create likeunlike." });
    }
  }

  ,

  get_admin_alllikeunlike: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;
      const query = { deletestatus: false };

      if (dataid.rating_id) query.rating_id = dataid.rating_id;
      if (dataid.likeunlike_user_id  ) query.likeunlike_user_id   = dataid.likeunlike_user_id  ;


      const likeunlikeRaw = await likeunlikeDbHandler.getlikeunlikeDetailsByQuery(
        query
      );
      const likeunlike = likeunlikeRaw.filter(isValidLikeUnlikeActiveDelete);

      if (likeunlike.length === 0) {
        responseData.msg = "No such vehicle likeunlike exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = likeunlike;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle likeunlike data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle likeunlike data." });
    }
  }
  ,
  get_admin_all_active_likeunlike: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;
      const query = { activestatus: true, deletestatus: false };

      if (dataid.rating_id) query.rating_id = dataid.rating_id;
      if (dataid.likeunlike_user_id  ) query.likeunlike_user_id   = dataid.likeunlike_user_id  ;


      const likeunlikeRaw = await likeunlikeDbHandler.getlikeunlikeDetailsByQuery(query);
  const likeunlike = likeunlikeRaw.filter(isValidLikeUnlikeActiveDelete);
  
      if (likeunlike.length === 0) {
        responseData.msg = "No such vehicle likeunlike exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = likeunlike;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle likeunlike data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle likeunlike data." });
    }
  },

  delete_admin_likeunlike: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const likeunlike = await likeunlikeDbHandler.updatelikeunlikeDetailsById(_id, { deletestatus: true });
      if (!likeunlike) {
        responseData.msg = "No Such likeunlike exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Deleted Successfully.";
      responseData.data = likeunlike;
      return responseHelper.success(res, responseData);



    } catch (error) {
      log.error('failed to Deleted  likeunlike data with error::', error);
      responseData.msg = 'failed to Delete likeunlike data'
      return responseHelper.error(res, responseData);
    }
  },

  update_admin_likeunlike: async (req, res) => {
    try {
      log.info('Recieved request for add likeunlike:', req.body);
      let responseData = {};
      const _id = req.body._id
      const { rating_id,likeunlike_user_id  , reaction} = req.body;

      const updatelikeunlike = {
        rating_id,
        likeunlike_user_id  ,
      }


      const data = await likeunlikeDbHandler.updatelikeunlikeDetailsById(_id, updatelikeunlike);
      if (!data) {
        responseData.msg = "vehicle Price not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('likeunlike updated in the database collection', data);
      responseData.msg = "vehicle Price updated Successfully.";
      return responseHelper.success(res, responseData);


    } catch (error) {
      log.error('failed to update likeunlike with error::', error);
      responseData.msg = 'failed to update likeunlike';
      return responseHelper.error(res, responseData);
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

      const data = await likeunlikeDbHandler.updatelikeunlikeDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "likeunlike not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('likeunlike updated in the database collection', data);
      responseData.msg = "likeunlike updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update likeunlike with error::', error);
      responseData.msg = 'failed to update likeunlike';
      return responseHelper.error(res, responseData);
    }
  }
,
  user_like_unlike: async (req, res) => {
  try {
    const { rating_id, likeunlike_user_id, reaction } = req.body;
    const responseData = {};

    if (!rating_id || !likeunlike_user_id || !['like', 'unlike'].includes(reaction)) {
      responseData.msg = "rating_id, likeunlike_user_id, and valid reaction ('like' or 'unlike') are required.";
      return responseHelper.error(res, responseData);
    }

    const filter = {
      rating_id,
      likeunlike_user_id,
      deletestatus: false
    };

    const existingEntry = await likeunlikeDbHandler.getOneByQuery(filter);

    if (existingEntry) {
      // Update existing reaction
      const updated = await likeunlikeDbHandler.updatelikeunlikeDetailsById(
        existingEntry._id,
        { reaction }
      );
      responseData.msg = "Reaction updated successfully.";
      responseData.data = updated;
    } else {
      // Create new reaction
      const newData = await likeunlikeDbHandler.createlikeunlike({
        rating_id,
        likeunlike_user_id,
        reaction
      });
      responseData.msg = "Reaction created successfully.";
      responseData.data = newData;
    }

    return responseHelper.success(res, responseData);
  } catch (error) {
    console.error("Failed to handle like/unlike:", error);
    return responseHelper.error(res, { msg: "Something went wrong." });
  }
}



};