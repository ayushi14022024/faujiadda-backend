
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminratingController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const ratingDbHandler = dbService.Rating;
const likeunlikeDbHandler = dbService.LikeUnlike;
const { ObjectId } = require("mongodb");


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


  const user = item.rating_user_id ?? null;
  const vehicle = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;


  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidVariant(variant)) return false;;


  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidRatingOnlyDelete = (item) => {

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


  const user = item.rating_user_id ?? null;
  const vehicle = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;


  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidVariant(variant)) return false;;


  return true;
};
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

  const user = item.likeunlike_user_id ?? null;
  const rating = item.rating_id ?? null;


  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidRating(rating)) return false;


  return true;
};
module.exports = {

  add_admin_rating: async (req, res) => {
    try {
      let responseData = {};
      const { vehicle_id, variant_id, rating_user_id, rating, title, comment } = req.body;

      const newrating = {
        vehicle_id,
        rating_user_id,
        rating,
        title,
        comment
      };

      if (variant_id) {
        newrating.variant_id = variant_id;
      }
      if (rating > 5) {
        responseData.msg = "Rating must be less then 5.";
        return responseHelper.error(res, responseData);
      }


      const query = {
        deletestatus: false,
        vehicle_id,
        rating_user_id
      };
      const existing = await ratingDbHandler.getratingDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "Review already exists for same Model and same User for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const ratingActiveDeleteFiltered = existing.filter(isValidRatingActiveDelete);

      if (ratingActiveDeleteFiltered.length > 0) {
        responseData.msg = "Review already exists for same Model and same User.";
        return responseHelper.error(res, responseData);
      }

      const ratingDeleteFiltered = existing.filter(isValidRatingOnlyDelete);
      if (ratingDeleteFiltered.length > 0) {
        responseData.msg = "Review already exists for same Model and same User for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const data = await ratingDbHandler.createrating(newrating);
      if (!data) {
        responseData.msg = "Some error occurred while saving.";
        return responseHelper.error(res, responseData);
      }

      log.info("rating created in the database collection", data);
      responseData.msg = "Vehicle Rating created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Failed to create rating with error:", error);
      return responseHelper.error(res, { msg: "Failed to create rating." });
    }
  }
  ,

  get_admin_allrating: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;
      const query = { deletestatus: false };

      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.rating_user_id) query.rating_user_id = dataid.rating_user_id;
      if (dataid.variant_id) query.variant_id = dataid.variant_id;


      const ratingRaw = await ratingDbHandler.getratingDetailsByQuery(
        query
      );
      const rating = ratingRaw.filter(isValidRatingActiveDelete);

      if (rating.length === 0) {
        responseData.msg = "No such vehicle Rating exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = rating;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle Rating data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle Rating data." });
    }
  }
  ,
  get_admin_all_active_rating: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;
      const query = { activestatus: true, deletestatus: false };

      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.rating_user_id) query.rating_user_id = dataid.rating_user_id;
      if (dataid.variant_id) query.variant_id = dataid.variant_id;


      const ratingRaw = await ratingDbHandler.getratingDetailsByQuery(query);
      const rating = ratingRaw.filter(isValidRatingActiveDelete);

      if (rating.length === 0) {
        responseData.msg = "No such vehicle Rating exists.";
        return responseHelper.error(res, responseData);
      }


      responseData.msg = "Data fetched successfully.";
      responseData.data = rating;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle Rating data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle Rating data." });
    }
  },

  delete_admin_rating: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const rating = await ratingDbHandler.updateratingDetailsById(_id, { deletestatus: true });
      if (!rating) {
        responseData.msg = "No Such rating exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Deleted Successfully.";
      responseData.data = rating;
      return responseHelper.success(res, responseData);



    } catch (error) {
      log.error('failed to Deleted  rating data with error::', error);
      responseData.msg = 'failed to Delete rating data'
      return responseHelper.error(res, responseData);
    }
  },

  update_admin_rating: async (req, res) => {
    try {
      log.info('Recieved request for add rating:', req.body);
      let responseData = {};
      const _id = req.body._id
      const { vehicle_id, variant_id, rating_user_id, rating, title, comment } = req.body;

      const updaterating = {
        vehicle_id,
        rating_user_id,
        rating,
        title,
        comment
      }

      if (variant_id) {
        updaterating.variant_id = variant_id;
      }


      if (rating > 5) {
        responseData.msg = "Rating must be less then 5.";
        return responseHelper.error(res, responseData);
      }
      const query = {
        deletestatus: false,
        vehicle_id,
        rating_user_id,
        _id: { $ne: _id }
      };
      const existing = await ratingDbHandler.getratingDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "Review already exists for same Model and same User for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const ratingActiveDeleteFiltered = existing.filter(isValidRatingActiveDelete);

      if (ratingActiveDeleteFiltered.length > 0) {
        responseData.msg = "Review already exists for same Model and same User.";
        return responseHelper.error(res, responseData);
      }

      const ratingDeleteFiltered = existing.filter(isValidRatingOnlyDelete);
      if (ratingDeleteFiltered.length > 0) {
        responseData.msg = "Review already exists for same Model and same User for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const data = await ratingDbHandler.updateratingDetailsById(_id, updaterating);
      if (!data) {
        responseData.msg = "vehicle Price not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('rating updated in the database collection', data);
      responseData.msg = "vehicle Price updated Successfully.";
      return responseHelper.success(res, responseData);


    } catch (error) {
      log.error('failed to update rating with error::', error);
      responseData.msg = 'failed to update rating';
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

      const data = await ratingDbHandler.updateratingDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "rating not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('rating updated in the database collection', data);
      responseData.msg = "rating updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update rating with error::', error);
      responseData.msg = 'failed to update rating';
      return responseHelper.error(res, responseData);
    }
  },

  get_user_app_all_active_rating: async (req, res) => {
    try {
      const responseData = {};
      const dataid = req.body;

      const query = { activestatus: true, deletestatus: false };

      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.rating_user_id) query.rating_user_id = dataid.rating_user_id;
      if (dataid.variant_id) query.variant_id = dataid.variant_id;

      // Step 1: Get valid ratings
      const ratingRaw = await ratingDbHandler.getratingDetailsByQuery(query);
      const rating = ratingRaw.filter(isValidRatingActiveDelete);

      if (!rating.length) {
        return responseHelper.error(res, { msg: "No such vehicle Rating exists." });
      }

      // Step 2: Get valid like/unlikes
      const likeunlikeQuery = { activestatus: true, deletestatus: false };
      const likeunlikeRaw = await likeunlikeDbHandler.getlikeunlikeDetailsByQuery(likeunlikeQuery);
      const likeunlikes = likeunlikeRaw.filter(isValidLikeUnlikeActiveDelete);

      // Step 3: Count likes/unlikes per rating_id
      const reactionMap = {};

      for (const item of likeunlikes) {
        const ratingId = item.rating_id?._id.toString();
        if (!reactionMap[ratingId]) {
          reactionMap[ratingId] = { like: 0, unlike: 0 };
        }

        if (item.reaction === 'like') {
          reactionMap[ratingId].like += 1;
        } else if (item.reaction === 'unlike') {
          reactionMap[ratingId].unlike += 1;
        }
      }

      // Step 4: Merge reaction count into each rating
      const enrichedRatings = rating.map((r) => {
        const rid = r._id.toString();
        const counts = reactionMap[rid] || { like: 0, unlike: 0 };

        return {
          ...r._doc,
          like_count: counts.like,
          unlike_count: counts.unlike,
        };
      });

      // Final Response
      responseData.msg = "Data fetched successfully.";
      responseData.data = enrichedRatings;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Failed to fetch vehicle Rating data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle Rating data." });
    }
  }



};