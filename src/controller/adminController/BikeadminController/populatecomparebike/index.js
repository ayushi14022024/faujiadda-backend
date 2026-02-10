'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminPopularCompareBikeController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const PopularCompareBikeDbHandler = dbService.PopularCompareBike;
const BikePriceingDbHandler = dbService.BikePriceing;
const BikeFeatureDbHandler = dbService.BikeFeature;
const userDbHandler = dbService.User;
const ratingDbHandler = dbService.Rating;
const stateDbHandler = dbService.State;
const { ObjectId } = require("mongodb");




const isValidPopularCompairBikeActiveDelete = (item) => {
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

  const isValidVehicle = (Bike) => {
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
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    return true;
  };

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidVehicle(Bike.vehicle_id)) return false;
    if (!isValidVariant(Bike.variant_id)) return false;
    return true;
  };

  const Bike1 = item?.Bike1_details ?? null;
  const Bike2 = item?.Bike2_details ?? null;

  return isValidBike(Bike1) && isValidBike(Bike2);
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidPopularCompairBikeOnlyDelete = (item) => {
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

  const isValidVehicle = (Bike) => {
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
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    return true;
  };

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidVehicle(Bike.vehicle_id)) return false;
    if (!isValidVariant(Bike.variant_id)) return false;
    return true;
  };

  const Bike1 = item?.Bike1_details ?? null;
  const Bike2 = item?.Bike2_details ?? null;

  return isValidBike(Bike1) && isValidBike(Bike2);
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

  const isValidVehicle = (veh) => {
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
    if (!isValidVehicle(variant.vehicle_id)) return false;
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


  const isValidVariant = (variant) => {
    if (variant === null || variant === undefined) return true;
    if (!isValidRef(variant)) return false;
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    return true;
  };


  const user = item.rating_user_id ?? null;
  const Bike = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;


  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidVehicle(Bike)) return false;
  if (!isValidVariant(variant)) return false;;


  return true;
};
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

  const isValidVehicle = (Bike) => {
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
    if (!isValidVehicle(variant.vehicle_id)) return false;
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
  if (!isValidVehicle(Bike)) return false;
  if (!isValidVariant(variant)) return false;
  if (!isValidFeatureArray(features)) return false;

  return true;
};


module.exports = {
  add_admin_PopularCompareBike: async (req, res) => {
    try {
      const { Bike1_details, Bike2_details } = req.body;
      if (!Bike1_details || !Bike2_details) {
        return responseHelper.error(res, { msg: "Missing Bike details." });
      }

      const newData = { Bike1_details, Bike2_details };
      const data = await PopularCompareBikeDbHandler.createPopularCompareBike(newData);

      if (!data) {
        return responseHelper.error(res, { msg: "Error saving data." });
      }

      log.info("PopularCompareBike created", data);
      return responseHelper.success(res, { msg: "Data created successfully." });
    } catch (error) {
      log.error("Error creating PopularCompareBike:", error);
      return responseHelper.error(res, { msg: "Error creating data." });
    }
  },

  get_admin_allPopularCompareBike: async (req, res) => {
    try {
      const query = { deletestatus: false };
      const raw = await PopularCompareBikeDbHandler.getPopularCompareBikeDetailsByQuery(query);
      const filtered = raw.filter(isValidPopularCompairBikeActiveDelete);

      if (!filtered.length) {
        return responseHelper.error(res, { msg: "No valid compare Bike data found." });
      }

      return responseHelper.success(res, {
        msg: "Data fetched successfully.",
        data: filtered,
      });
    } catch (error) {
      log.error("Fetch error:", error);
      return responseHelper.error(res, { msg: "Fetch error." });
    }
  },

  get_admin_all_active_PopularCompareBike: async (req, res) => {
    try {
      const query = { activestatus: true, deletestatus: false };
      const raw = await PopularCompareBikeDbHandler.getPopularCompareBikeDetailsByQuery(query);
      const filtered = raw.filter(isValidPopularCompairBikeActiveDelete);

      if (!filtered.length) {
        return responseHelper.error(res, { msg: "No valid active data found." });
      }

      return responseHelper.success(res, {
        msg: "Data fetched successfully.",
        data: filtered,
      });
    } catch (error) {
      log.error("Active fetch error:", error);
      return responseHelper.error(res, { msg: "Fetch error." });
    }
  },

  get_admin_ids_for_edit_PopularCompareBike: async (req, res) => {
    try {
      let _ids = req.query.ids;
      if (!_ids) return responseHelper.error(res, { msg: "Please provide IDs." });
      if (!Array.isArray(_ids)) _ids = [_ids];

      const query = {
        _id: { $in: _ids },
        activestatus: true,
        deletestatus: false,
      };

      const raw = await PopularCompareBikeDbHandler.getPopularCompareBikeDetailsByQuery(query);
      const filtered = raw.filter(isValidPopularCompairBikeActiveDelete);

      if (!filtered.length) {
        return responseHelper.error(res, { msg: "No valid data found." });
      }

      return responseHelper.success(res, {
        msg: "Data fetched successfully.",
        data: filtered,
      });
    } catch (error) {
      log.error("Fetch by ID error:", error);
      return responseHelper.error(res, { msg: "Failed to fetch data." });
    }
  },

  delete_admin_PopularCompareBike: async (req, res) => {
    try {
      const _id = req.params._id;
      const result = await PopularCompareBikeDbHandler.updatePopularCompareBikeDetailsById(_id, {
        deletestatus: true,
      });

      if (!result) {
        return responseHelper.error(res, { msg: "No such record." });
      }

      return responseHelper.success(res, { msg: "Deleted successfully." });
    } catch (error) {
      log.error("Delete error:", error);
      return responseHelper.error(res, { msg: "Delete failed." });
    }
  },

  update_admin_PopularCompareBike: async (req, res) => {
    try {
      const { _id, Bike1_details, Bike2_details } = req.body;
      if (!_id || !Bike1_details || !Bike2_details) {
        return responseHelper.error(res, { msg: "Missing required fields." });
      }

      const updateObj = { Bike1_details, Bike2_details };
      const updated = await PopularCompareBikeDbHandler.updatePopularCompareBikeDetailsById(_id, updateObj);

      if (!updated) {
        return responseHelper.error(res, { msg: "Update failed." });
      }

      return responseHelper.success(res, { msg: "Updated successfully." });
    } catch (error) {
      log.error("Update error:", error);
      return responseHelper.error(res, { msg: "Update failed." });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      const { _id, activestatus } = req.body;
      const updated = await PopularCompareBikeDbHandler.updatePopularCompareBikeDetailsById(_id, {
        activestatus,
      });

      if (!updated) {
        return responseHelper.error(res, { msg: "PopularCompareBike not found." });
      }

      log.info("PopularCompareBike status updated:", updated);
      return responseHelper.success(res, { msg: "Status updated successfully." });
    } catch (error) {
      log.error("Status update error:", error);
      return responseHelper.error(res, { msg: "Failed to update status." });
    }
  },


};
