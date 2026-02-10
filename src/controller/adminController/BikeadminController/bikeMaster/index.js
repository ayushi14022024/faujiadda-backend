
'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeMasterController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeMasterDbHandler = dbService.BikeMaster;
const BikeFeatureDbHandler = dbService.BikeFeature;
const BikeVarientDbHandler = dbService.BikeVarient;
const BikePriceingDbHandler = dbService.BikePriceing;
const cityDbHandler = dbService.City;
const BikeColourDbHandler = dbService.BikeColour;
const BikeAssignColourDbHandler = dbService.BikeAssignColour;
const userDbHandler = dbService.User;
const BikeBodytypeMasterDbHandler = dbService.BikeBodytype;
const BikeGalleryDbHandler = dbService.BikeGallery;
const userCategoryDbHandler = dbService.UserCategory;
const ratingDbHandler = dbService.BikeRating;
const stateDbHandler = dbService.State;
const PopularCompareBikeDbHandler = dbService.PopularCompareBike;
const { processFeatureData } = require('../bikeFeature/featureSaveUpdate');
const { ObjectId } = require("mongodb");

const isValidAllBikeActiveDelete = (item) => {
  const brand = item.brand_id || {};
  const bodyType = item.body_type_id || {};
  const similar_model = item.similar_model || [];
  const compair_model = item.compair_model || [];

  // Reference check helper
  const isValidReference = (ref) => {
    if (!ref) return true;
    if (typeof ref === 'string') return true;
    if (typeof ref !== 'object') return false;
    if (!ref._id) return true;
    return ref.activestatus === true && ref.deletestatus === false;
  };

  // Validate main brand & body type
  if (!isValidReference(brand) || !isValidReference(bodyType)) {
    return false;
  }

  // Level-limited validator
  const isValidBikeArray = (arr, parentId, level = 1, visited = new Set()) => {
    if (!Array.isArray(arr)) return true;

    return arr.every((v) => {
      if (!v || typeof v !== 'object' || !v._id) return false;

      const currentId = v._id.toString();
      if (visited.has(currentId)) return true; // prevent cycles
      visited.add(currentId);

      const skipValidation = currentId === parentId.toString();

      const isValid = skipValidation ||
        (v.activestatus === true && v.deletestatus === false &&
          isValidReference(v.brand_id) &&
          isValidReference(v.body_type_id));

      if (!isValid) return false;

      // Limit recursion to 2 levels
      if (level >= 2) return true;

      return isValidBikeArray(v.similar_model, parentId, level + 1, visited) &&
        isValidBikeArray(v.compair_model, parentId, level + 1, visited);
    });
  };

  const isSimilarValid = isValidBikeArray(similar_model, item._id);
  const isCompairValid = isValidBikeArray(compair_model, item._id);

  return isSimilarValid && isCompairValid;
};

//level 1 only
const isValidBikeActiveDelete = (item) => {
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

  if (!isValidRef(item?.brand_id)) return false;
  if (!isValidRef(item?.body_type_id)) return false;
  if (!isValidModelArray(item?.similar_model)) return false;
  if (!isValidModelArray(item?.compair_model)) return false;

  return true;
};

const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};

const isValidBikeOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    return ref.deletestatus === false;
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

  if (!isValidRef(item?.brand_id)) return false;
  if (!isValidRef(item?.body_type_id)) return false;
  if (!isValidModelArray(item?.similar_model)) return false;
  if (!isValidModelArray(item?.compair_model)) return false;

  return true;
};

const isValidGalleryActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true; // ✅ Accept null, undefined, raw ID, or ObjectId
    }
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

  const Bike = item.vehicle_id ?? null;

  if (!isValidRef(Bike)) return false;
  if (!isValidRef(Bike?.brand_id)) return false;
  if (!isValidRef(Bike?.body_type_id)) return false;
  if (!isValidModelArray(Bike?.similar_model)) return false;
  if (!isValidModelArray(Bike?.compair_model)) return false;

  if (!isValidRef(item.brand_id)) return false;
  if (!isValidRef(item.image_type_id)) return false;

  return true;
};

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

  const Bike = item.vehicle_id;
  if (Bike === null || Bike === undefined) return true;
  if (!isValidRef(Bike)) return false;
  if (!isValidRef(Bike.brand_id)) return false;
  if (!isValidRef(Bike.body_type_id)) return false;
  if (!isValidModelArray(Bike.similar_model)) return false;
  if (!isValidModelArray(Bike.compair_model)) return false;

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

const isValidFeatureMasterActiveDelete = (item) => {
  const featurecategory = item?.feature_category_id ?? null;
  const inputType = item?.input_type_id ?? null;

  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  if (!isValidRef(featurecategory)) return false;
  if (!isValidRef(inputType)) return false;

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

const isValidBikeFaqActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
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

  const isValidBike = (Bike) => {
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike?.brand_id)) return false;
    if (!isValidRef(Bike?.body_type_id)) return false;
    if (!isValidModelArray(Bike?.similar_model)) return false;
    if (!isValidModelArray(Bike?.compair_model)) return false;
    return true;
  };

  const Bike = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidBike(Bike)) return false;
  if (!isValidRef(brand)) return false;

  return true;
};

const isValidCityActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const state = item?.state_id ?? null;

  if (!isValidRef(state)) {
    return false;
  }

  return true;
};

const isValidBikeColourActiveDelete = (item) => {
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

  const Bike = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidBike(Bike)) return false;
  if (!isValidRef(brand)) return false;

  return true;
};

const isValidBikeAssignColourActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true; // Allow missing references
    if (typeof ref === 'string' || ref instanceof ObjectId) return true; // Unpopulated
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

  const isValidColour = (colour) => {
    if (colour === null || colour === undefined) return true;
    if (!isValidRef(colour)) return false;
    if (!isValidRef(colour.brand_id)) return false;
    if (!isValidBike(colour.vehicle_id)) return false;
    return true;
  };

  const brand = item?.brand_id;
  const Bike = item?.vehicle_id;
  const colour = item?.colour_id;

  if (!isValidRef(brand)) return false;
  if (!isValidBike(Bike)) return false;
  if (!isValidColour(colour)) return false;

  return true;
};

const isValidUserCombineCategoryActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const userCategory = item?.user_category_id ?? null;
  const userService = item?.user_service_id ?? null;
  const userPayLevel = item?.user_paylevel_id ?? null;

  if (!isValidRef(userCategory)) return false;
  if (!isValidRef(userService)) return false;
  if (!isValidRef(userPayLevel)) return false;

  return true;
};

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

  const isValidBikeBike = (Bike) => {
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
    if (!isValidBikeBike(variant.vehicle_id)) return false;
    return true;
  };

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidBikeBike(Bike.vehicle_id)) return false;
    if (!isValidVariant(Bike.variant_id)) return false;
    return true;
  };

  const Bike1 = item?.Bike1_details ?? null;
  const Bike2 = item?.Bike2_details ?? null;

  return isValidBike(Bike1) && isValidBike(Bike2);
};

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

  const isValidRating = (rating) => {
    if (rating === null || rating === undefined) return true;
    if (!isValidRef(rating)) return false;
    if (!isValidRef(rating.rating_user_id)) return false;
    if (!isValidBike(rating.vehicle_id)) return false;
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

// ✅ Add Bike Master
const add_admin_BikeMaster = async (req, res) => {
  let responseData = {};
  try {
    const {
      brand_id,
      vehicle_name,
      body_type_id,
      similar_model,
      compair_model,
      features: rawFeatures,
      default_image_alt_text,
      default_image_prefix,
      order,
    } = req.body;

    if (parseInt(order) === 0) {
      responseData.msg = "Order must be greater than zero.";
      return responseHelper.error(res, responseData);
    }
    const query = {
      deletestatus: false,
      brand_id,
      order,
    };
    // ⛔ Check for duplicate order (even if deletestatus is true or activestatus is true)
    const existing = await BikeMasterDbHandler.getBikeMasterDetailsByQuery(query);

    const MyInactiveiltered = existing.filter(isValidMyInactive);
    if (MyInactiveiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const BikeMasterActiveDeleteFiltered = existing.filter(isValidBikeActiveDelete);

    if (BikeMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand.";
      return responseHelper.error(res, responseData);
    }

    const BikeMasterDeleteFiltered = existing.filter(isValidBikeOnlyDelete);
    if (BikeMasterDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive reference record.";
      return responseHelper.error(res, responseData);
    }


    const namequery = {
      deletestatus: false,
      vehicle_name
    };
    // ⛔ Check for duplicate order (even if deletestatus is true or activestatus is true)
    const nameexisting = await BikeMasterDbHandler.getBikeMasterDetailsByQuery(namequery);

    const MyInactivenamefiltered = nameexisting.filter(isValidMyInactive);
    if (MyInactivenamefiltered.length > 0) {
      responseData.msg = "This Model Name already exists for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const nameBikeMasterActiveDeleteFiltered = nameexisting.filter(isValidBikeActiveDelete);

    if (nameBikeMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This Model Name already exists.";
      return responseHelper.error(res, responseData);
    }

    const nameBikeMasterDeleteFiltered = nameexisting.filter(isValidBikeOnlyDelete);
    if (nameBikeMasterDeleteFiltered.length > 0) {
      responseData.msg = "This Model Name already exists for inactive reference record.";
      return responseHelper.error(res, responseData);
    }


    // ✅ Handle file uploads
    let default_image_url = '';
    let brochure_image_url = '';
    let default_image_size = '';
    let default_image_path = '';
    let brochure_image_size = '';
    let brochure_image_path = '';

    if (req.files?.default_image_url?.[0]) {
      const file = req.files.default_image_url[0];
      default_image_url = `https://new.foujiadda.in/uploads/${file.filename}`;
      default_image_size = file.size;
      default_image_path = default_image_url;
    }

    if (req.files?.brochure_image_url?.[0]) {
      const file = req.files.brochure_image_url[0];
      brochure_image_url = `https://new.foujiadda.in/uploads/${file.filename}`;
      brochure_image_size = file.size;
      brochure_image_path = brochure_image_url;
    }

    const newBikeMaster = {
      brand_id,
      vehicle_name,
      body_type_id,
      order,
      ...(default_image_url && { default_image_url }),
      ...(brochure_image_url && { brochure_image_url }),
      ...(default_image_size && { default_image_size }),
      ...(default_image_path && { default_image_path }),
      ...(brochure_image_size && { brochure_image_size }),
      ...(brochure_image_path && { brochure_image_path }),
      ...(default_image_alt_text && { default_image_alt_text }),
      ...(default_image_prefix && { default_image_prefix }),
      ...(similar_model && { similar_model }),
      ...(compair_model && { compair_model }),
    };

    const createBikedata = await BikeMasterDbHandler.createBikeMaster(newBikeMaster);
    if (!createBikedata) {
      responseData.msg = "Failed to create Bike master.";
      return responseHelper.error(res, responseData);
    }

    const parsedFeatures = Array.isArray(rawFeatures)
      ? rawFeatures.map(f => {
        if (typeof f === "string") {
          try {
            return JSON.parse(f);
          } catch {
            return null;
          }
        }
        return f;
      }).filter(Boolean)
      : [];

    if (!parsedFeatures.length) {
      responseData.msg = "Features array is required and cannot be empty.";
      return responseHelper.error(res, responseData);
    }

    const hasDuplicateFeatureIds = (featuresArray) => {
      const seen = new Set();
      for (const item of featuresArray) {
        if (!item.feature_id) continue;
        if (seen.has(item.feature_id)) return true;
        seen.add(item.feature_id);
      }
      return false;
    };

    if (hasDuplicateFeatureIds(parsedFeatures)) {
      responseData.msg = "Duplicate feature_id is not allowed in the features array.";
      return responseHelper.error(res, responseData);
    }

    const createBikefeaturedata = await processFeatureData(
      createBikedata._id,
      null,
      parsedFeatures,
      null
    );

    if (!createBikefeaturedata) {
      responseData.msg = "Failed to create Bike features.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Bike master created successfully.";
    return responseHelper.success(res, responseData);

  } catch (error) {
    console.error("Error in add_admin_BikeMaster:", error);
    responseData.msg = "Internal server error.";
    return responseHelper.error(res, responseData);
  }
};

// ✅ Update Bike Master
const update_admin_BikeMaster = async (req, res) => {
  let responseData = {};

  try {
    const {
      _id,
      brand_id,
      vehicle_name,
      body_type_id,
      similar_model,
      compair_model,
      features,
      default_image_alt_text,
      default_image_prefix,
      order,
    } = req.body;

    if (parseInt(order) === 0) {
      responseData.msg = "Order must be greater than zero.";
      return responseHelper.error(res, responseData);
    }

    const query = {
      deletestatus: false,
      brand_id,
      order,
      _id: { $ne: _id },
    };
    // ⛔ Check for duplicate order (even if deletestatus is true or activestatus is true)
    const existing = await BikeMasterDbHandler.getBikeMasterDetailsByQuery(query);

    const MyInactiveiltered = existing.filter(isValidMyInactive);
    if (MyInactiveiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const BikeMasterActiveDeleteFiltered = existing.filter(isValidBikeActiveDelete);

    if (BikeMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand.";
      return responseHelper.error(res, responseData);
    }

    const BikeMasterDeleteFiltered = existing.filter(isValidBikeOnlyDelete);
    if (BikeMasterDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive reference record.";
      return responseHelper.error(res, responseData);
    }
    const namequery = {
      deletestatus: false,
      vehicle_name,
      _id: { $ne: _id }
    };
    // ⛔ Check for duplicate order (even if deletestatus is true or activestatus is true)
    const nameexisting = await BikeMasterDbHandler.getBikeMasterDetailsByQuery(namequery);

    const MyInactivenamefiltered = nameexisting.filter(isValidMyInactive);
    if (MyInactivenamefiltered.length > 0) {
      responseData.msg = "This Model Name already exists for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const nameBikeMasterActiveDeleteFiltered = nameexisting.filter(isValidBikeActiveDelete);

    if (nameBikeMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This Model Name already exists.";
      return responseHelper.error(res, responseData);
    }

    const nameBikeMasterDeleteFiltered = nameexisting.filter(isValidBikeOnlyDelete);
    if (nameBikeMasterDeleteFiltered.length > 0) {
      responseData.msg = "This Model Name already exists for inactive reference record.";
      return responseHelper.error(res, responseData);
    }





    // 📦 Image & brochure fields
    let default_image_url = '';
    let brochure_image_url = '';
    let default_image_size = '';
    let default_image_path = '';
    let brochure_image_size = '';
    let brochure_image_path = '';

    if (req.files?.default_image_url?.[0]) {
      const file = req.files.default_image_url[0];
      default_image_url = `https://new.foujiadda.in/uploads/${file.filename}`;
      default_image_size = file.size;
      default_image_path = file.path;
    }

    if (req.files?.brochure_image_url?.[0]) {
      const file = req.files.brochure_image_url[0];
      brochure_image_url = `https://new.foujiadda.in/uploads/${file.filename}`;
      brochure_image_size = file.size;
      brochure_image_path = file.path;
    }


    const updateBikeMaster = {
      brand_id,
      vehicle_name,
      body_type_id,
      order,
      ...(default_image_url && { default_image_url }),
      ...(default_image_size && { default_image_size }),
      ...(default_image_path && { default_image_path }),
      ...(brochure_image_url && { brochure_image_url }),
      ...(brochure_image_size && { brochure_image_size }),
      ...(brochure_image_path && { brochure_image_path }),
      ...(default_image_alt_text && { default_image_alt_text }),
      ...(default_image_prefix && { default_image_prefix }),
      similar_model,
      compair_model
    };

    // 🛠️ Update Bike master
    const updatedData = await BikeMasterDbHandler.updateBikeMasterDetailsById(_id, updateBikeMaster);
    if (!updatedData) {
      responseData.msg = "BikeMaster not found";
      return responseHelper.error(res, responseData);
    }

    // 🔁 Normalize and parse features
    let parsedFeatures = [];
    if (typeof features === 'object' && !Array.isArray(features)) {
      // Multipart form sends it as an object with numeric keys
      parsedFeatures = Object.values(features)
        .map((f) => {
          if (typeof f === "string") {
            try {
              return JSON.parse(f);
            } catch {
              return null;
            }
          }
          return f;
        })
        .filter(Boolean);
    } else if (Array.isArray(features)) {
      parsedFeatures = features
        .map((f) => {
          if (typeof f === "string") {
            try {
              return JSON.parse(f);
            } catch {
              return null;
            }
          }
          return f;
        })
        .filter(Boolean);
    }

    if (!parsedFeatures.length) {
      responseData.msg = "Features array is required and cannot be empty.";
      return responseHelper.error(res, responseData);
    }

    // ❌ Check for duplicates
    const hasDuplicateFeatureIds = (featuresArray) => {
      const seen = new Set();
      for (const item of featuresArray) {
        if (!item.feature_id) continue;
        if (seen.has(item.feature_id)) return true;
        seen.add(item.feature_id);
      }
      return false;
    };

    if (hasDuplicateFeatureIds(parsedFeatures)) {
      responseData.msg = "Duplicate feature_id is not allowed.";
      return responseHelper.error(res, responseData);
    }

    // 💾 Update features
    const updatedFeatures = await processFeatureData(updatedData._id, null, parsedFeatures, null);
    if (!updatedFeatures) {
      responseData.msg = "Bike feature update failed.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "BikeMaster updated successfully.";
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to update BikeMaster:', error);
    responseData.msg = "Failed to update BikeMaster";
    return responseHelper.error(res, responseData);
  }
};

const get_admin_allBikeMaster = async (req, res) => {
  try {
    let responseData = {};
    const query = { deletestatus: false };
    const { vehicle_id, brand_id } = req.query;

    if (vehicle_id) query._id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;

    const BikeMasterraw = await BikeMasterDbHandler.getBikeMasterDetailsByQuery(query);


    const BikeMasterFiltered = BikeMasterraw.filter((item) => {
      const isValid = isValidBikeActiveDelete(item);
      return isValid;
    });


    if (!BikeMasterFiltered.length) {
      responseData.msg = "No valid Bike master data available.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Fetched Successfully.";
    responseData.data = BikeMasterFiltered;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch BikeMaster data with error:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch BikeMaster data' });
  }
};

const get_admin_all_active_BikeMaster = async (req, res) => {
  try {
    let responseData = {};
    const query = { deletestatus: false, activestatus: true };
    const { vehicle_id, brand_id } = req.query;

    if (vehicle_id) query._id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;

    const BikeMasterraw = await BikeMasterDbHandler.getBikeMasterDetailsByQuery(query);


    const BikeMasterFiltered = BikeMasterraw.filter(isValidBikeActiveDelete);
    if (!BikeMasterFiltered.length) {
      responseData.msg = "No valid active Bike master data available.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Fetched Successfully.";
    responseData.data = BikeMasterFiltered;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch active BikeMaster data:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch active BikeMaster data' });
  }
};

const get_admin_allBikeMaster_brandId = async (req, res) => {
  try {
    let responseData = {};
    const query = {
      deletestatus: false,
      activestatus: true,
      brand_id: req.params._id,
    };

    const BikeMasterraw = await BikeMasterDbHandler.getBikeMasterDetailsByQuery(query);

    const BikeMasterFiltered = BikeMasterraw.filter(isValidBikeActiveDelete);

    if (!BikeMasterFiltered.length) {
      responseData.msg = "No valid Bike master data available for this brand.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Fetched Successfully.";
    responseData.data = BikeMasterFiltered;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch BikeMaster data with error:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch BikeMaster data' });
  }
};

const delete_admin_BikeMaster = async (req, res) => {
  try {
    let responseData = {};
    const _id = req.params._id;
    const BikeMaster = await BikeMasterDbHandler.updateBikeMasterDetailsById(_id, { deletestatus: true });

    if (!BikeMaster) {
      responseData.msg = "No such BikeMaster exists";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Deleted Successfully.";
    responseData.data = BikeMaster;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to delete BikeMaster with error:', error);
    return responseHelper.error(res, { msg: 'Failed to delete BikeMaster data' });
  }
};

const multiple_delete_admin_Bikemaster = async (req, res) => {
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

    const multipledelete = await BikeMasterDbHandler.updateBikeMasterByQuery(deleteQuery, updateObj);

    if (!multipledelete || multipledelete.modifiedCount === 0) {
      responseData.msg = "No matching records found for deletion.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "All Selected records deleted successfully.";
    responseData.data = multipledelete;
    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error("Failed to delete Bike pricing data with error:", error);
    return responseHelper.error(res, { msg: "Failed to delete data." });
  }
};

const update_admin_active_inactive_Bikemaster = async (req, res) => {
  try {
    let responseData = {};
    const _id = req.body._id;
    const status = req.body.activestatus;

    const data = await BikeMasterDbHandler.updateBikeMasterDetailsById(_id, { activestatus: status });

    if (!data) {
      responseData.msg = "Bike not found";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Bike updated successfully.";
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to update Bike status:', error);
    return responseHelper.error(res, { msg: 'Failed to update Bike status' });
  }
};

const FilterByBugbodys = async (req, res) => {
  try {
    let responseData = {};
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { activestatus: true, deletestatus: false };

    const budget = ["Under 5Lakh", "5-10 Lakh", "10-15 Lakh", "15-20 Lakh", "20-30 Lakh"]

   
  const [
  BikeBodytypeMaster = [], 

] = await Promise.all([
  BikeBodytypeMasterDbHandler.getBikeBodytypeMasterDetailsByQuery(query),

]);

const paginatedBodyType = (BikeBodytypeMaster || []).slice(skip, skip + limit);



    const maxTotal = Math.max(
      BikeBodytypeMaster.length,
    
    );

    responseData.msg = "Data fetched successfully.";
    responseData.data = {
      bodytype_list: paginatedBodyType.length > 0 ? paginatedBodyType : null,
      budget: budget,
      page_number: page,
      total_count: maxTotal,
      total_pages: Math.ceil(maxTotal / limit),
    };

    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error('Failed to fetch active BikeMaster data:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch active BikeMaster data' });
  }
};

const get_user_application_allvariant = async (req, res) => {
  try {
    const page = parseInt(req.body.page_number) || 1;
    const limit = parseInt(req.body.limit) || 10;


    const {
      brand_id,
      vehicle_id,
    } = req.body;

    let StateID; // declare once

   if (req.body.web_state_name) {
        const stateFromWeb = await stateDbHandler.getstateDetailsByQuery({
           state_name:req.body.web_state_name,
          deletestatus: false,
          activestatus: true
        });
       const ProfileStateID = stateFromWeb[0];
             if (ProfileStateID) {
        StateID = ProfileStateID;
      } else {
        const rawStates = await stateDbHandler.getstateDetailsByQuery({
          deletestatus: false,
          activestatus: true
        });
        StateID = rawStates[0];
      };

    } else {
      const profileId = req.user.sub;
      const getProfile = await userDbHandler.getUserDetailsById(profileId);
      const ProfileStateID = getProfile?.address?.state_id;
      if (ProfileStateID) {
        StateID = ProfileStateID;
      } else {
        const rawStates = await stateDbHandler.getstateDetailsByQuery({
          deletestatus: false,
          activestatus: true
        });
        StateID = rawStates[0];
      };
    }

    const toArray = (val) => (Array.isArray(val) ? val : val ? [val] : []);
  
    const brandArr = toArray(brand_id);
    const BikeArr = toArray(vehicle_id);

  // Step 2: Filter variants by brand/Bike/subBike (from previous step)
    const variantQuery = { deletestatus: false, activestatus: true };
    if (brandArr.length) variantQuery.brand_id = { $in: brandArr };
    if (BikeArr.length) variantQuery.vehicle_id = { $in: BikeArr };

    const allVariantsRaw = await BikeVarientDbHandler.getBikeVarientDetailsByQuery(variantQuery);
    const validVariants = allVariantsRaw.filter(isValidVariantActiveDelete);

    // Step 3: Filter variants by sub_vehicle_id if required
    const filteredVariants = validVariants;


    if (!filteredVariants.length) {
      return responseHelper.error(res, { msg: "No variants found matching all filters." });
    }

    // Step 4: Prepare pricing
    const priceQuery = { deletestatus: false, activestatus: true };
    if (brandArr.length) priceQuery.brand_id = { $in: brandArr };
    if (BikeArr.length) priceQuery.vehicle_id = { $in: BikeArr };

    const pricingRaw = await BikePriceingDbHandler.getBikePriceingDetailsByQuery(
      priceQuery,
      {},
      { index_number: 1 }
    );

    const refinedPricing = pricingRaw
      .filter(isValidPricingActiveDelete)
      .map((entry) => {
        const state = entry.states.find((s) => s.state_id?.toString() === StateID?.toString());
        return state ? { vehicle_id: entry.vehicle_id, state: state } : null;
      })
      .filter(Boolean);

    // Step 5: Create pricing map (lowest price per Bike)
    const pricingMap = {};
    for (const entry of refinedPricing) {
      const id = entry.vehicle_id?._id?.toString();
      const price = parseFloat(entry.state?.csd_base_price || "Infinity");
      if (!id) continue;
      if (!pricingMap[id] || price < parseFloat(pricingMap[id].state?.csd_base_price || "Infinity")) {
        pricingMap[id] = entry;
      }
    }
    // Step 6: Build response
    const lowestEntries = filteredVariants.map((variant) => ({
      variant_id: variant,
      price: pricingMap[variant.vehicle_id?._id?.toString()]?.state || null,
    }));


    const totalCount = lowestEntries.length;
    const paginated = lowestEntries.slice((page - 1) * limit, page * limit);
    const simplifiedModels = paginated.map((model) => ({
      model
    }));

    return responseHelper.success(res, {
      msg: "Data fetched successfully.",
      data: simplifiedModels,
      page_number: page,
      total_count: totalCount,
      total_pages: Math.ceil(totalCount / limit),
    });

  } catch (error) {
    log.error("Failed to fetch Bike variant data:", error);
    return responseHelper.error(res, { msg: "Failed to fetch Bike variant data." });
  }
};




module.exports = {
  add_admin_BikeMaster,
  update_admin_BikeMaster,
  get_admin_allBikeMaster,
  get_admin_all_active_BikeMaster,
  get_admin_allBikeMaster_brandId,
  delete_admin_BikeMaster,
  update_admin_active_inactive_Bikemaster,
  FilterByBugbodys,
  multiple_delete_admin_Bikemaster,
  get_user_application_allvariant,
};
