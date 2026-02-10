
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleMasterController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleMasterDbHandler = dbService.VehicleMaster;
const vehicleFeatureDbHandler = dbService.VehicleFeature;
const vehicleVarientDbHandler = dbService.VehicleVarient;
const vehiclePriceingDbHandler = dbService.VehiclePriceing;
const fuelTypeMasterDbHandler = dbService.FuelTypeTag;
const cityDbHandler = dbService.City;
const subVehicleMasterDbHandler = dbService.SubVehicleTag;
const vehicleColourDbHandler = dbService.VehicleColour;
const vehicleAssignColourDbHandler = dbService.VehicleAssignColour;
const userDbHandler = dbService.User;
const transmissionMasterDbHandler = dbService.TransmissionTag;
const entitlementDbHandler = dbService.Entitlement;
const vehicleBodytypeMasterDbHandler = dbService.VehicleBodytype;
const vehicleSitterDbHandler = dbService.VehicleSitting;
const vehicleGalleryDbHandler = dbService.VehicleGallery;
const userCategoryDbHandler = dbService.UserCategory;
const ratingDbHandler = dbService.Rating;
const stateDbHandler = dbService.State;
const PopularCompareCarDbHandler = dbService.PopularCompareCar;
const OtherchargesDbHandler = dbService.OtherCharges;
const StateRTODbHandler = dbService.StateRTO;
const bhCalculatorDbHandler = dbService.bhCalculator;
const insurancecityDbHandler = dbService.insurancecity;
const idvcalculatorDbHandler = dbService.idvcalculator;
const thirdpartypremiumDbHandler = dbService.thirdpartypremium;
const firstpartypremiumDbHandler = dbService.firstpartypremium;
const { processFeatureData } = require('../vehicleFeature/featureSaveUpdate');
const { ObjectId } = require("mongodb");

const isValidAllVehicleActiveDelete = (item) => {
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
  const isValidVehicleArray = (arr, parentId, level = 1, visited = new Set()) => {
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

      return isValidVehicleArray(v.similar_model, parentId, level + 1, visited) &&
        isValidVehicleArray(v.compair_model, parentId, level + 1, visited);
    });
  };

  const isSimilarValid = isValidVehicleArray(similar_model, item._id);
  const isCompairValid = isValidVehicleArray(compair_model, item._id);

  return isSimilarValid && isCompairValid;
};

//level 1 only
const isValidVehicleActiveDelete = (item) => {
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

const isValidVehicleOnlyDelete = (item) => {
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

  const vehicle = item.vehicle_id ?? null;

  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle?.brand_id)) return false;
  if (!isValidRef(vehicle?.body_type_id)) return false;
  if (!isValidModelArray(vehicle?.similar_model)) return false;
  if (!isValidModelArray(vehicle?.compair_model)) return false;

  if (!isValidRef(item.brand_id)) return false;
  if (!isValidRef(item.image_type_id)) return false;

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

const isValidVehicleFaqActiveDelete = (item) => {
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

  const isValidVehicle = (vehicle) => {
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle?.brand_id)) return false;
    if (!isValidRef(vehicle?.body_type_id)) return false;
    if (!isValidModelArray(vehicle?.similar_model)) return false;
    if (!isValidModelArray(vehicle?.compair_model)) return false;
    return true;
  };

  const vehicle = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidVehicle(vehicle)) return false;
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

const isValidEntitlementActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const usercategory = item?.user_category_id ?? null;

  if (!isValidRef(usercategory)) {
    return false;
  }

  return true;
};

const isValidVehicleColourActiveDelete = (item) => {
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

  const isValidVehicle = (vehicle) => {
    if (vehicle === null || vehicle === undefined) return true;
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle.brand_id)) return false;
    if (!isValidRef(vehicle.body_type_id)) return false;
    if (!isValidModelArray(vehicle.similar_model)) return false;
    if (!isValidModelArray(vehicle.compair_model)) return false;
    return true;
  };

  const vehicle = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidVehicle(vehicle)) return false;
  if (!isValidRef(brand)) return false;

  return true;
};

const isValidVehicleAssignColourActiveDelete = (item) => {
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

  const isValidVehicle = (vehicle) => {
    if (vehicle === null || vehicle === undefined) return true;
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle.brand_id)) return false;
    if (!isValidRef(vehicle.body_type_id)) return false;
    if (!isValidModelArray(vehicle.similar_model)) return false;
    if (!isValidModelArray(vehicle.compair_model)) return false;
    return true;
  };

  const isValidColour = (colour) => {
    if (colour === null || colour === undefined) return true;
    if (!isValidRef(colour)) return false;
    if (!isValidRef(colour.brand_id)) return false;
    if (!isValidVehicle(colour.vehicle_id)) return false;
    return true;
  };

  const brand = item?.brand_id;
  const vehicle = item?.vehicle_id;
  const colour = item?.colour_id;

  if (!isValidRef(brand)) return false;
  if (!isValidVehicle(vehicle)) return false;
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

const isValidPopularCompairCarActiveDelete = (item) => {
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
    if (!isValidRef(variant.brand_id)) return false;
    if (!isValidVehicle(variant.vehicle_id)) return false;
    if (!isValidSubVehicle(variant.sub_vehicle_id)) return false;
    if (!isValidRef(variant.sitting_id)) return false;
    return true;
  };

  const isValidCar = (car) => {
    if (car === null || car === undefined) return true;
    if (!isValidRef(car.brand_id)) return false;
    if (!isValidVehicle(car.vehicle_id)) return false;
    if (!isValidVariant(car.variant_id)) return false;
    return true;
  };

  const car1 = item?.car1_details ?? null;
  const car2 = item?.car2_details ?? null;

  return isValidCar(car1) && isValidCar(car2);
};

const isValidVehicleTagActiveDelete = (item) => {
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

  const isValidVehicle = (vehicle) => {
    if (vehicle === null || vehicle === undefined) return true;
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle.brand_id)) return false;
    if (!isValidRef(vehicle.body_type_id)) return false;
    if (!isValidModelArray(vehicle.similar_model)) return false;
    if (!isValidModelArray(vehicle.compair_model)) return false;
    return true;
  };

  for (const brandEntry of brandModels) {
    if (brandEntry === null || brandEntry === undefined) continue;

    if (!isValidRef(brandEntry.brand_id)) return false;

    const models = brandEntry.models || [];
    for (const model of models) {
      if (!isValidVehicle(model)) return false;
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

const isValidOtherchargesActiveDelete = (item) => {
  const isValidRef = (ref) => {
    // Null, undefined, string, or ObjectId → valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === "string" ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    // Otherwise populated object → must be active & not deleted
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidStateArray = (states) => {
    if (!Array.isArray(states)) return true;
    return states.every((s) => isValidRef(s));
  };

  const isValidCityArray = (cities) => {
    if (!Array.isArray(cities)) return true;
    for (const c of cities) {
      if (!isValidRef(c)) return false; // city itself
      if (c?.state_id && !isValidRef(c.state_id)) return false; // city’s state_id
    }
    return true;
  };

  // Extract
  const states = item?.states_id ?? [];
  const cities = item?.cities_id ?? [];

  // Final validation
  if (!isValidStateArray(states)) return false;
  if (!isValidCityArray(cities)) return false;

  return true;
};

const isValidStateRTOActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === "string" || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  // Check state_id
  const state = item?.state_id ?? null;
  if (!isValidRef(state)) {
    return false;
  }

  // Check fuel_type_id
  const fueltype = item?.fuel_type_id ?? null;
  if (!isValidRef(fueltype)) {
    return false;
  }

  // ✅ Check each tax_id in other_charges array
  if (Array.isArray(item?.other_charges)) {
    for (const charge of item.other_charges) {
      const tax = charge?.tax_id ?? null;
      if (!isValidRef(tax)) {
        return false;
      }
    }
  }

  return true;
};

const isValidbhCalculatorActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === "string" || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };



  // Check fuel_type_id
  const fueltype = item?.fuel_type_id ?? null;
  if (!isValidRef(fueltype)) {
    return false;
  }

  // ✅ Check each tax_id in other_charges array
  if (Array.isArray(item?.other_charges)) {
    for (const charge of item.other_charges) {
      const tax = charge?.tax_id ?? null;
      if (!isValidRef(tax)) {
        return false;
      }
    }
  }

  return true;
};

const isValidVehicleFirstPartyPremiumActiveDelete = (item) => {
  const FirstPartyPremium = item.insurancecity_id || {};

  const isValidReference = (ref) => {
    if (!ref) return true;

    if (typeof ref === 'string' || ref instanceof ObjectId) {
      return true;
    }
    return ref.deletestatus === false && ref.activestatus === true;
  };

  if (!isValidReference(FirstPartyPremium)) {
    return false;
  }

  return true;
};

const isValidinsurancecityActiveDelete = (item) => {
  const isValidRef = (ref) => {
    // Null, undefined, string, or ObjectId → valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === "string" ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    // Otherwise populated object → must be active & not deleted
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidStateArray = (states) => {
    if (!Array.isArray(states)) return true;
    return states.every((s) => isValidRef(s));
  };

  const isValidCityArray = (cities) => {
    if (!Array.isArray(cities)) return true;
    for (const c of cities) {
      if (!isValidRef(c)) return false; // city itself
      if (c?.state_id && !isValidRef(c.state_id)) return false; // city’s state_id
    }
    return true;
  };

  // Extract
  const cities = item?.cities_id ?? [];

  // Final validation
  if (!isValidCityArray(cities)) return false;

  return true;
};





// ✅ Add Vehicle Master
const add_admin_vehicleMaster = async (req, res) => {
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
    const existing = await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(query);

    const MyInactiveiltered = existing.filter(isValidMyInactive);
    if (MyInactiveiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const vehicleMasterActiveDeleteFiltered = existing.filter(isValidVehicleActiveDelete);

    if (vehicleMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand.";
      return responseHelper.error(res, responseData);
    }

    const vehicleMasterDeleteFiltered = existing.filter(isValidVehicleOnlyDelete);
    if (vehicleMasterDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive reference record.";
      return responseHelper.error(res, responseData);
    }


    const namequery = {
      deletestatus: false,
      vehicle_name
    };
    // ⛔ Check for duplicate order (even if deletestatus is true or activestatus is true)
    const nameexisting = await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(namequery);

    const MyInactivenamefiltered = nameexisting.filter(isValidMyInactive);
    if (MyInactivenamefiltered.length > 0) {
      responseData.msg = "This Model Name already exists for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const namevehicleMasterActiveDeleteFiltered = nameexisting.filter(isValidVehicleActiveDelete);

    if (namevehicleMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This Model Name already exists.";
      return responseHelper.error(res, responseData);
    }

    const namevehicleMasterDeleteFiltered = nameexisting.filter(isValidVehicleOnlyDelete);
    if (namevehicleMasterDeleteFiltered.length > 0) {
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

    const newvehicleMaster = {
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

    const createVehicledata = await vehicleMasterDbHandler.createvehicleMaster(newvehicleMaster);
    if (!createVehicledata) {
      responseData.msg = "Failed to create vehicle master.";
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

    const createvehiclefeaturedata = await processFeatureData(
      createVehicledata._id,
      null,
      null,
      parsedFeatures,
      null
    );

    if (!createvehiclefeaturedata) {
      responseData.msg = "Failed to create vehicle features.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Vehicle master created successfully.";
    return responseHelper.success(res, responseData);

  } catch (error) {
    console.error("Error in add_admin_vehicleMaster:", error);
    responseData.msg = "Internal server error.";
    return responseHelper.error(res, responseData);
  }
};

// ✅ Update Vehicle Master
const update_admin_vehicleMaster = async (req, res) => {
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
    const existing = await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(query);

    const MyInactiveiltered = existing.filter(isValidMyInactive);
    if (MyInactiveiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const vehicleMasterActiveDeleteFiltered = existing.filter(isValidVehicleActiveDelete);

    if (vehicleMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand.";
      return responseHelper.error(res, responseData);
    }

    const vehicleMasterDeleteFiltered = existing.filter(isValidVehicleOnlyDelete);
    if (vehicleMasterDeleteFiltered.length > 0) {
      responseData.msg = "This order number already exists for the selected brand for inactive reference record.";
      return responseHelper.error(res, responseData);
    }
    const namequery = {
      deletestatus: false,
      vehicle_name,
      _id: { $ne: _id }
    };
    // ⛔ Check for duplicate order (even if deletestatus is true or activestatus is true)
    const nameexisting = await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(namequery);

    const MyInactivenamefiltered = nameexisting.filter(isValidMyInactive);
    if (MyInactivenamefiltered.length > 0) {
      responseData.msg = "This Model Name already exists for inactive record.";
      return responseHelper.error(res, responseData);
    }
    const namevehicleMasterActiveDeleteFiltered = nameexisting.filter(isValidVehicleActiveDelete);

    if (namevehicleMasterActiveDeleteFiltered.length > 0) {
      responseData.msg = "This Model Name already exists.";
      return responseHelper.error(res, responseData);
    }

    const namevehicleMasterDeleteFiltered = nameexisting.filter(isValidVehicleOnlyDelete);
    if (namevehicleMasterDeleteFiltered.length > 0) {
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



    const updatevehicleMaster = {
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
      similar_model: similar_model || [],
      compair_model: compair_model || [],
    };
    // 🛠️ Update vehicle master
    const updatedData = await vehicleMasterDbHandler.updatevehicleMasterDetailsById(_id, updatevehicleMaster);
    if (!updatedData) {
      responseData.msg = "VehicleMaster not found";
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
    const updatedFeatures = await processFeatureData(updatedData._id, null, null, parsedFeatures, null);
    if (!updatedFeatures) {
      responseData.msg = "Vehicle feature update failed.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "VehicleMaster updated successfully.";
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to update vehicleMaster:', error);
    responseData.msg = "Failed to update vehicleMaster";
    return responseHelper.error(res, responseData);
  }
};

const get_admin_allvehicleMaster = async (req, res) => {
  try {
    let responseData = {};
    const query = { deletestatus: false };
    const { vehicle_id, brand_id } = req.query;

    if (vehicle_id) query._id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;

    const vehicleMasterraw = await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(query);


    const vehicleMasterFiltered = vehicleMasterraw.filter((item) => {
      const isValid = isValidVehicleActiveDelete(item);
      return isValid;
    });


    if (!vehicleMasterFiltered.length) {
      responseData.msg = "No valid vehicle master data available.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Fetched Successfully.";
    responseData.data = vehicleMasterFiltered;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch vehicleMaster data with error:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch vehicleMaster data' });
  }
};

const get_admin_all_active_vehicleMaster = async (req, res) => {
  try {
    let responseData = {};
    const query = { deletestatus: false, activestatus: true };
    const { vehicle_id, brand_id } = req.query;

    if (vehicle_id) query._id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;

    const vehicleMasterraw = await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(query);


    const vehicleMasterFiltered = vehicleMasterraw.filter(isValidVehicleActiveDelete);
    if (!vehicleMasterFiltered.length) {
      responseData.msg = "No valid active vehicle master data available.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Fetched Successfully.";
    responseData.data = vehicleMasterFiltered;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch active vehicleMaster data:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch active vehicleMaster data' });
  }
};

const get_admin_allvehicleMaster_brandId = async (req, res) => {
  try {
    let responseData = {};
    const query = {
      deletestatus: false,
      activestatus: true,
      brand_id: req.params._id,
    };

    const vehicleMasterraw = await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(query);

    const vehicleMasterFiltered = vehicleMasterraw.filter(isValidVehicleActiveDelete);

    if (!vehicleMasterFiltered.length) {
      responseData.msg = "No valid vehicle master data available for this brand.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Fetched Successfully.";
    responseData.data = vehicleMasterFiltered;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch vehicleMaster data with error:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch vehicleMaster data' });
  }
};

const delete_admin_vehicleMaster = async (req, res) => {
  try {
    let responseData = {};
    const _id = req.params._id;
    const vehicleMaster = await vehicleMasterDbHandler.updatevehicleMasterDetailsById(_id, { deletestatus: true });

    if (!vehicleMaster) {
      responseData.msg = "No such vehicleMaster exists";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Deleted Successfully.";
    responseData.data = vehicleMaster;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to delete vehicleMaster with error:', error);
    return responseHelper.error(res, { msg: 'Failed to delete vehicleMaster data' });
  }
};

const multiple_delete_admin_vehiclemaster = async (req, res) => {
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

    const multipledelete = await vehicleMasterDbHandler.updatevehicleMasterByQuery(deleteQuery, updateObj);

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
};

const get_user_application_allvehicleMaster = async (req, res) => {
  try {
    const page = parseInt(req.body.page_number) || 1;
    const limit = parseInt(req.body.limit) || 10;


    const {
      fuel_type_id,
      transmission_id,
      brand_id,
      body_type_id,
      sitting_id,
      budget,
      entitlement_id
    } = req.body;

    let StateID; // declare once

    if (req.body.web_state_name) {
      const stateFromWeb = await stateDbHandler.getstateDetailsByQuery({
        state_name: req.body.web_state_name,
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
    const fuelTypeArr = toArray(fuel_type_id);
    const transmissionArr = toArray(transmission_id);
    const brandArr = toArray(brand_id);
    const bodyTypeArr = toArray(body_type_id);
    const sittingArr = toArray(sitting_id);
    const budgetArr = toArray(budget);
    const entitlementArr = toArray(entitlement_id);

    const intersectSets = (sets) => {
      if (sets.length === 0) return new Set();
      return sets.reduce((a, b) => new Set([...a].filter((x) => b.has(x))));
    };

    const getVehicleIdsFromItems = (items, key = 'vehicle_id') =>
      new Set(items.map((item) => item[key]?._id?.toString()).filter(Boolean));

    const allVehicleIdSets = [];

    // 1. Fuel Type / Transmission
    if (fuelTypeArr.length || transmissionArr.length) {
      const query = { deletestatus: false, activestatus: true };
      if (fuelTypeArr.length) query.fuel_type_id = { $in: fuelTypeArr };
      if (transmissionArr.length) query.transmission_id = { $in: transmissionArr };

      const subVehicles = (await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery(query))
        .filter(isValidSubVehicleActiveDelete);

      allVehicleIdSets.push(getVehicleIdsFromItems(subVehicles));
    }

    // 2. Sitting Capacity
    if (sittingArr.length) {
      const variants = (await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery({
        deletestatus: false,
        activestatus: true,
        sitting_id: { $in: sittingArr },
      })).filter(isValidVariantActiveDelete);

      allVehicleIdSets.push(getVehicleIdsFromItems(variants));
    }

    // 3. Budget (Price in state)
    let refinedPricing = [];
    if (budgetArr.length) {
      const getBudgetRange = (range) => {
        switch (range) {
          case "Under 5Lakh": return [0, 500000];
          case "5-10 Lakh": return [500000, 1000000];
          case "10-15 Lakh": return [1000000, 1500000];
          case "15-20 Lakh": return [1500000, 2000000];
          case "20-30 Lakh": return [2000000, 3000000];
          default: return [0, Infinity];
        }
      };

      const pricingRaw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(
        { deletestatus: false, activestatus: true },
        {},
        { index_number: 1 }
      );

      refinedPricing = pricingRaw
        .filter(isValidPricingActiveDelete)
        .map((entry) => {
          const state = entry.states.find((s) => s.state_id.toString() === StateID.toString());
          return state ? { vehicle_id: entry.vehicle_id, state_id: state } : null;
        })
        .filter(Boolean);

      const budgetRanges = budgetArr.map(getBudgetRange);

      const filtered = refinedPricing.filter((item) => {
        const price = parseFloat(item?.state_id?.csd_base_price || "0");
        return !isNaN(price) && budgetRanges.some(([min, max]) => price >= min && price <= max);
      });

      allVehicleIdSets.push(getVehicleIdsFromItems(filtered));
    }

    // 4. Brand / Body Type
    const baseQuery = { deletestatus: false, activestatus: true };
    if (brandArr.length) baseQuery.brand_id = { $in: brandArr };
    if (bodyTypeArr.length) baseQuery.body_type_id = { $in: bodyTypeArr };

    const allVehicles = (await vehicleMasterDbHandler.getvehicleMasterDetailsByQuery(baseQuery))
      .filter(isValidVehicleActiveDelete);

    const allVehicleMap = new Map();
    allVehicles.forEach(v => allVehicleMap.set(v._id.toString(), v));
    allVehicleIdSets.push(new Set([...allVehicleMap.keys()]));

    const finalVehicleIds = intersectSets(allVehicleIdSets);

    if (!finalVehicleIds.size) {
      return responseHelper.error(res, { msg: "No vehicles found matching all filters." });
    }

    const filteredVehicles = [...finalVehicleIds]
      .map(id => allVehicleMap.get(id))
      .filter(Boolean);

    // Pricing map preparation
    if (!refinedPricing.length) {
      const pricingRaw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(
        { deletestatus: false, activestatus: true },
        {},
        { index_number: 1 }
      );

      refinedPricing = pricingRaw
        .filter(isValidPricingActiveDelete)
        .map((entry) => {
          const state = entry.states.find((s) => s.state_id.toString() === StateID.toString());
          return state ? { vehicle_id: entry.vehicle_id, state_id: state } : null;
        })
        .filter(Boolean);
    }

    const pricingMap = {};
    refinedPricing.forEach((entry) => {
      const id = entry.vehicle_id?._id?.toString();
      const price = parseFloat(entry.state_id?.csd_base_price || "Infinity");
      if (!id) return;
      if (!pricingMap[id] || price < parseFloat(pricingMap[id].state_id?.csd_base_price || "Infinity")) {
        pricingMap[id] = entry;
      }
    });

    // 🔧 Corrected: Get features and subdetails
    const enrichedVehicles = await Promise.all(filteredVehicles.map(async (vehicle) => {
      const subvehicleData = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery({
        vehicle_id: vehicle._id,
        brand_id: vehicle.brand_id._id
      });

      const validSubVehicles = subvehicleData.filter(isValidSubVehicleActiveDelete);
      const subVehicleId = validSubVehicles?.[0]?.sub_vehicle_id?._id || null;

      const getFilteredFeatures = async (query) => {
        const raw = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(query);
        return raw.filter(isValidVehicleFeatureActiveDelete)?.[0]?.features || [];
      };

      const modelFeatures = await getFilteredFeatures({
        deletestatus: false,
        activestatus: true,
        vehicle_id: vehicle._id,
        sub_vehicle_id: null,
        variant_id: null
      });

      const submodelFeatures = await getFilteredFeatures({
        deletestatus: false,
        activestatus: true,
        vehicle_id: vehicle._id,
        sub_vehicle_id: subVehicleId,
        variant_id: null
      });

      const allFeatures = [...modelFeatures, ...submodelFeatures];

      const features = allFeatures.map(f => ({
        feature_value: f.feature_value,
        feature_name: f.feature_id?.feature_name || "",
        unit_text: f.feature_id?.unit_text || "",
        add_to_specs: f.feature_id?.add_to_specs || "",
        icon: f.feature_id?.icon || "",
        input_type_name: f.feature_id?.input_type_id?.input_type_name || "",
        feature_category_order: f.feature_id?.feature_category_id?.order || "",
        feature_category_name: f.feature_id?.feature_category_id?.feature_category_name || ""
      })).sort((a, b) => Number(a.feature_category_order) - Number(b.feature_category_order));

      return {
        vehicle,
        price: pricingMap[vehicle._id.toString()]?.state_id || null,
        webFeaturesDetails: features,
        webSubModelDetails: validSubVehicles
      };
    }));

    // ✅ Entitlement Filter
    let lowestEntries = enrichedVehicles;

    if (entitlementArr.length) {
      const entitlequery = {
        deletestatus: false,
        activestatus: true,
        _id: { $in: entitlementArr }
      };

      const entitlementItems = await entitlementDbHandler.getentitlementDetailsByQuery(entitlequery);
      const userCategoryItems = await userCategoryDbHandler.getuserCategoryDetailsByQuery({
        deletestatus: false,
        activestatus: true
      });

      const applyMultipleEntitlementLogic = (entries, entitlementItems, userCategoryItems) => {
        let updatedResults = [...entries];
        const allCategories = new Set(userCategoryItems.map(item => item.user_category_name).filter(Boolean));

        for (const entitlementItem of entitlementItems) {
          const label = entitlementItem.price_label;
          const amount = parseFloat(entitlementItem.amount);
          const sign = entitlementItem.sign;
          const category = entitlementItem.user_category_id?.user_category_name;

          updatedResults = updatedResults.map(resultItem => {
            const updatedItem = { ...resultItem };
            const priceVal = parseFloat(resultItem?.price?.[label]);
            let isEntitled = false;

            if (!isNaN(priceVal)) {
              switch (sign) {
                case "<": isEntitled = priceVal < amount; break;
                case "<=": isEntitled = priceVal <= amount; break;
                case ">": isEntitled = priceVal > amount; break;
                case ">=": isEntitled = priceVal >= amount; break;
                case "==": isEntitled = priceVal == amount; break;
                case "!=": isEntitled = priceVal != amount; break;
              }
            }

            if (category) {
              updatedItem[category] = isEntitled;
            }
            return updatedItem;
          });
        }

        // Fill missing categories
        updatedResults = updatedResults.map(resultItem => {
          const updatedItem = { ...resultItem };
          for (const cat of allCategories) {
            if (!(cat in updatedItem)) {
              updatedItem[cat] = false;
            }
          }
          return updatedItem;
        });

        return updatedResults;
      };

      lowestEntries = applyMultipleEntitlementLogic(lowestEntries, entitlementItems, userCategoryItems);

      lowestEntries = lowestEntries.filter(entry =>
        Object.keys(entry).some(key =>
          !["vehicle", "price", "webFeaturesDetails", "webSubModelDetails"].includes(key) &&
          entry[key] === true
        )
      );

      lowestEntries = lowestEntries.map(({ vehicle, price, webFeaturesDetails, webSubModelDetails }) => ({
        vehicle,
        price,
        webFeaturesDetails,
        webSubModelDetails
      }));
    }

    // Pagination
    const totalCount = lowestEntries.length;
    const paginated = lowestEntries.slice((page - 1) * limit, page * limit);
    const simplifiedModels = await Promise.all(
      paginated.map(async (entry) => {
        const vehicleId = entry?.vehicle?._id?.toString();
        let totalReview = 0;
        let averageRating = 0;

        if (vehicleId) {
          const ratingQuery = {
            vehicle_id: vehicleId,
            activestatus: true,
            deletestatus: false,
          };

          const ratingRaw = await ratingDbHandler.getratingDetailsByQuery(ratingQuery);
          const ratings = ratingRaw.filter(isValidRatingActiveDelete);

          totalReview = ratings.length;
          const totalRatingSum = ratings.reduce((sum, r) => sum + (r.rating || 0), 0);
          averageRating = totalReview > 0 ? parseFloat((totalRatingSum / totalReview).toFixed(1)) : 0;
        }

        return {
          // ✅ vehicle ke sare properties root level pe spread kiye
          ...entry.vehicle,
          price: entry.price,
          webFeaturesDetails: entry.webFeaturesDetails,
          webSubModelDetails: entry.webSubModelDetails,
          review: totalReview,
          rating: averageRating,
          emi: 0,
        };
      })
    );


    return responseHelper.success(res, {
      msg: "Data fetched successfully.",
      data: simplifiedModels,
      page_number: page,
      total_count: totalCount,
      total_pages: Math.ceil(totalCount / limit),
    });

  } catch (error) {
    log.error("Failed to fetch vehicleMaster data:", error);
    return responseHelper.error(res, { msg: "Failed to fetch vehicleMaster data." });
  }
};

const get_user_application_allvariant = async (req, res) => {
  try {
    const page = parseInt(req.body.page_number) || 1;
    const limit = parseInt(req.body.limit) || 10;

    const {
      fuel_type_id,
      transmission_id,
      brand_id,
      vehicle_id,
    } = req.body;

    let StateID; // declare once

    if (req.body.web_state_name) {
      const stateFromWeb = await stateDbHandler.getstateDetailsByQuery({
        state_name: req.body.web_state_name,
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
    const fuelTypeArr = toArray(fuel_type_id);
    const transmissionArr = toArray(transmission_id);
    const brandArr = toArray(brand_id);
    const vehicleArr = toArray(vehicle_id);

    // Step 1: Build SubVehicle filter (fuel/transmission) => Get matching sub_vehicle_id
    let subVehicleIdsSet = null;
    if (fuelTypeArr.length || transmissionArr.length) {
      const subQuery = { deletestatus: false, activestatus: true };
      if (fuelTypeArr.length) subQuery.fuel_type_id = { $in: fuelTypeArr };
      if (transmissionArr.length) subQuery.transmission_id = { $in: transmissionArr };

      const subVehicles = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery(subQuery);
      const validSubVehicles = subVehicles.filter(isValidSubVehicleActiveDelete);
      subVehicleIdsSet = new Set(validSubVehicles.map(v => v._id.toString()));


    }

    // Step 2: Filter variants by brand/vehicle/subvehicle (from previous step)
    const variantQuery = { deletestatus: false, activestatus: true };
    if (brandArr.length) variantQuery.brand_id = { $in: brandArr };
    if (vehicleArr.length) variantQuery.vehicle_id = { $in: vehicleArr };

    const allVariantsRaw = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(variantQuery);
    const validVariants = allVariantsRaw.filter(isValidVariantActiveDelete);

    // Step 3: Filter variants by sub_vehicle_id if required
    const filteredVariants = subVehicleIdsSet
      ? validVariants.filter(
        (v) => v.sub_vehicle_id && subVehicleIdsSet.has(v.sub_vehicle_id._id.toString())
      )
      : validVariants;


    if (!filteredVariants.length) {
      return responseHelper.error(res, { msg: "No variants found matching all filters." });
    }

    // Step 4: Prepare pricing
    const priceQuery = { deletestatus: false, activestatus: true };
    if (brandArr.length) priceQuery.brand_id = { $in: brandArr };
    if (vehicleArr.length) priceQuery.vehicle_id = { $in: vehicleArr };

    const pricingRaw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(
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

    // Step 5: Create pricing map (lowest price per vehicle)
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


    const formattedResult = lowestEntries.map(item => {
      // agar variant_id mongoose document hai to usko plain JS object me convert karo
      const variant = item.variant_id?.toObject ? item.variant_id.toObject() : item.variant_id;

      // sub_vehicle_id ke andar se sirf fuel_type_id aur transmission_id nikal lo
      const { sub_vehicle_id, brand_id, ...restVariant } = variant || {};

      const fuel_type_id = sub_vehicle_id?.fuel_type_id || null;
      const transmission_id = sub_vehicle_id?.transmission_id || null;

      return {
        ...restVariant,            // baaki sab fields
        brand_id,                  // brand_id ko waisa ka waisa rakho
        fuel_type_id,              // brand_id ke turant baad fuel_type_id
        transmission_id,           // fir transmission_id
        price: item.price,
        JCO: item.JCO,
        Ors: item.Ors,
        Officers: item.Officers,
      };
    });


    const totalCount = formattedResult.length;
    const paginated = formattedResult.slice((page - 1) * limit, page * limit);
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
    log.error("Failed to fetch vehicle variant data:", error);
    return responseHelper.error(res, { msg: "Failed to fetch vehicle variant data." });
  }
};

const get_user_application_allsimilarcar_by_vehicleId = async (req, res) => {
  try {
    const responseData = {};
    const vehicle = req.body.vehicle_id;

    let StateID; // declare once

    if (req.body.web_state_name) {
      const stateFromWeb = await stateDbHandler.getstateDetailsByQuery({
        state_name: req.body.web_state_name,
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
    const vehicleMaster = await vehicleMasterDbHandler.getvehicleMasterDetailsById(vehicle);
    if (!vehicleMaster) return responseHelper.error(res, { msg: "No such vehicleMaster exists" });

    const similarmodel = vehicleMaster.similar_model || [];

    const priceQuery = {
      deletestatus: false,
      activestatus: true
    };

    const pricingdata = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(priceQuery, {}, { index_number: 1 });
    const validPricingget = pricingdata.filter(isValidPricingActiveDelete);

    if (validPricingget.length > 0) {
      let refinedResultdata = validPricingget.map(entry => {
        const matchedState = entry.states.find(state => state.state_id.toString() === StateID.toString());
        if (matchedState) {
          return {
            vehicle_id: entry.vehicle_id,
            state_id: matchedState
          };
        }
        return null;
      }).filter(item => item !== null);

      function getMergedVehiclePricing(Vehicle, refinedResultdata) {
        const priceMap = {};
        refinedResultdata.forEach(entry => {
          const vehicle = entry.vehicle_id;
          const vehicleId = vehicle?._id?.toString();
          const csdPrice = parseFloat(entry.state_id?.csd_base_price || "Infinity");

          if (!vehicleId) return;

          if (!priceMap[vehicleId] || csdPrice < parseFloat(priceMap[vehicleId].state_id?.csd_base_price || "Infinity")) {
            priceMap[vehicleId] = entry;
          }
        });

        const result = Vehicle.map(model => {
          const modelId = model._id.toString();
          const matchedEntry = priceMap[modelId];
          return {
            vehicle_id: model,
            price: matchedEntry ? matchedEntry.state_id : null
          };
        });

        return result;
      }

      const filteredvehicleLowestCSDdata = getMergedVehiclePricing(similarmodel, refinedResultdata);

      const filteredLowestCSDdata = await Promise.all(
        filteredvehicleLowestCSDdata.map(async (modelWrapper) => {
          const vehicleObj = modelWrapper?.vehicle_id;
          const vehicleId = vehicleObj?._id?.toString();
          const price = modelWrapper.price || null;

          // Rating Section
          let totalReview = 0;
          let averageRating = 0;

          if (vehicleId) {
            const ratingQuery = {
              vehicle_id: vehicleId,
              activestatus: true,
              deletestatus: false,
            };
            const ratingRaw = await ratingDbHandler.getratingDetailsByQuery(ratingQuery);
            const ratings = ratingRaw.filter(isValidRatingActiveDelete);
            totalReview = ratings.length;
            const totalRatingSum = ratings.reduce((sum, r) => sum + (r.rating || 0), 0);
            averageRating = totalReview > 0 ? parseFloat((totalRatingSum / totalReview).toFixed(1)) : 0;
          }

          // SubVehicle
          const subvehicleData = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery({
            vehicle_id: vehicleId,
            brand_id: vehicleObj?.brand_id?._id,
          });
          const validSubVehicles = subvehicleData.filter(isValidSubVehicleActiveDelete);
          const subVehicleId = validSubVehicles?.[0]?.sub_vehicle_id?._id || null;

          // Features
          const getFilteredFeatures = async (query) => {
            const raw = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(query);
            return raw.filter(isValidVehicleFeatureActiveDelete)?.[0]?.features || [];
          };

          const modelFeatures = await getFilteredFeatures({
            deletestatus: false,
            activestatus: true,
            vehicle_id: vehicleId,
            sub_vehicle_id: null,
            variant_id: null,
          });

          const submodelFeatures = await getFilteredFeatures({
            deletestatus: false,
            activestatus: true,
            vehicle_id: vehicleId,
            sub_vehicle_id: subVehicleId,
            variant_id: null,
          });

          const allFeatures = [...modelFeatures, ...submodelFeatures];
          const features = allFeatures.map(f => ({
            feature_value: f.feature_value,
            feature_name: f.feature_id?.feature_name || "",
            unit_text: f.feature_id?.unit_text || "",
            add_to_specs: f.feature_id?.add_to_specs || "",
            icon: f.feature_id?.icon || "",
            input_type_name: f.feature_id?.input_type_id?.input_type_name || "",
            feature_category_order: f.feature_id?.feature_category_id?.order || "",
            feature_category_name: f.feature_id?.feature_category_id?.feature_category_name || ""
          })).sort((a, b) => Number(a.feature_category_order) - Number(b.feature_category_order));

          return {
            ...(vehicleObj.toObject ? vehicleObj.toObject() : vehicleObj),
            price: price,
            webSubModelDetails: validSubVehicles || [],
            webFeaturesDetails: features || [],
            review: totalReview,
            rating: averageRating,
            emi: 0,
          };

        })
      );

      responseData.msg = "Data Fetched Successfully.";
      responseData.data = filteredLowestCSDdata;
      return responseHelper.success(res, responseData);
    }

    // If no pricing data
    responseData.msg = "Data Fetched Successfully.";
    responseData.data = similarmodel;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch vehicleMaster data:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch vehicleMaster data' });
  }
};

const get_user_application_single_carmaster = async (req, res) => {

  try {

    const responseData = {};
    const _id = req.body._id;
    const variantid = req.body.variant_id;
    const transmissionid = req.body.transmission_id;
    const fueltypeid = req.body.fuel_type_id;
    const assigncolourid = req.body.assign_colour_id;   //  no need
    const entitlementid = req.body.entitlement_id;
    const cityid = req.body.city_id;

    const toArray = (val) => (Array.isArray(val) ? val : val ? [val] : []);
    const fuelTypeArr = toArray(fueltypeid);
    const transmissionArr = toArray(transmissionid);
    const entitlementArr = toArray(entitlementid);
    // const assigncolourArr = toArray(assigncolourid);
    // const variantArr = toArray(variantid);


    let StateID; // declare once
    if (req.body.web_state_name) {
      const stateFromWeb = await stateDbHandler.getstateDetailsByQuery({
        state_name: req.body.web_state_name,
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

    let CityID;
    if (req.body.web_city_name) {
      const cityFromWeb = await cityDbHandler.getcityDetailsByQuery({
        city_name: req.body.web_city_name,
        deletestatus: false,
        activestatus: true
      });
      const ProfileCityID = cityFromWeb[0];
      if (ProfileCityID) {
        CityID = ProfileCityID;
      } else {
        const rawcitys = await cityDbHandler.getcityDetailsByQuery({
          deletestatus: false,
          activestatus: true
        });
        CityID = rawcitys[0];
      };

    } else {
      const profileId = req.user.sub;
      const getProfile = await userDbHandler.getUserDetailsById(profileId);
      const ProfileCityID = getProfile?.address?.city_id;
      if (ProfileCityID) {
        CityID = ProfileCityID;
      } else {
        const rawcitys = await cityDbHandler.getcityDetailsByQuery({
          deletestatus: false,
          activestatus: true
        });
        CityID = rawcitys[0];
      };
    }

    // Fetch vehicleMaster
    const vehicleMaster = await vehicleMasterDbHandler.getvehicleMasterDetailsById(_id);
    if (!vehicleMaster) return responseHelper.error(res, { msg: "No such vehicleMaster exists" });

    const Vehicle = [vehicleMaster]
    const BrandId = vehicleMaster.brand_id._id;

    // gallery image 
    const galleryquery = {
      brand_id: BrandId,
      vehicle_id: _id,
      deletestatus: false,
      activestatus: true
    }
    const vehicleGalleryRaw = await vehicleGalleryDbHandler.getvehicleGalleryDetailsByQuery(galleryquery);
    const vehicleGallery = vehicleGalleryRaw.filter(isValidGalleryActiveDelete);
    // colour image 
    const colourgalleryQuery = {
      deletestatus: false,
      activestatus: true,
      brand_id: BrandId,
      vehicle_id: _id,

    }
    const vehicleColourGalleryRow = await vehicleColourDbHandler.getvehicleColourDetailsByQuery(colourgalleryQuery);

    const validVehicleGalleryColours = vehicleColourGalleryRow.filter(isValidVehicleColourActiveDelete);




    const priceQuery = {
      vehicle_id: _id,
      deletestatus: false,
      activestatus: true
    };

    const pricingdata = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(priceQuery, {}, { index_number: 1 });
    const validPricingget = pricingdata.filter(isValidPricingActiveDelete);
    if (validPricingget.length > 0) {
      let refinedResultdata = [];
      refinedResultdata = validPricingget.map(entry => {
        const matchedState = entry.states.find(
          state => state.state_id.toString() === StateID.toString()
        );

        if (matchedState) {
          return {
            _id: entry._id,
            variant_id: entry.variant_id,
            vehicle_id: entry.vehicle_id,
            state_id: matchedState,
          };
        }

        return null;
      }).filter(item => item !== null);

      let variantId = null;
      let subvehicleiddataforRTocalculation = null;
      function getMergedVehiclePricing(Vehicle, refinedResultdata) {
        const priceMap = {};

        refinedResultdata.forEach(entry => {


          variantId = variantid || entry?.variant_id?._id?.toString();
          subvehicleiddataforRTocalculation = entry?.variant_id?.sub_vehicle_id;

          const vehicle = entry.vehicle_id;
          const vehicleId = vehicle?._id?.toString();
          const csdPrice = parseFloat(entry.state_id?.csd_base_price || "Infinity");

          if (!vehicleId) return;
          if (!priceMap[vehicleId] || csdPrice < parseFloat(priceMap[vehicleId].state_id?.csd_base_price || "Infinity")) {
            priceMap[vehicleId] = entry;
          }
        });

        const result = Vehicle.map(model => {
          const modelId = model._id.toString();
          const matchedEntry = priceMap[modelId];

          return {
            ...model,
            price: matchedEntry ? matchedEntry.state_id : null,

          };
        });

        return result;
      }
      const filteredvehicleLowestCSDdata = getMergedVehiclePricing(Vehicle, refinedResultdata);

      if (filteredvehicleLowestCSDdata.length > 0) {

        const filteredLowestCSDdata = await Promise.all(
          filteredvehicleLowestCSDdata.map(async (modelWrapper) => {

            const vehicleId = modelWrapper?.vehicle_id?._id?.toString();

            let totalReview = 0;
            let averageRating = 0;

            if (vehicleId) {
              const ratingQuery = {
                vehicle_id: vehicleId,
                activestatus: true,
                deletestatus: false,
              };

              const ratingRaw = await ratingDbHandler.getratingDetailsByQuery(ratingQuery);
              const ratings = ratingRaw.filter(isValidRatingActiveDelete);

              totalReview = ratings.length;

              const totalRatingSum = ratings.reduce((sum, r) => sum + (r.rating || 0), 0);
              averageRating = totalReview > 0 ? parseFloat((totalRatingSum / totalReview).toFixed(1)) : 0;
            }

            return {
              ...modelWrapper,
              review: totalReview,
              rating: averageRating,
              emi: 0,
            };
          })
        );

        // Variants

        const variantQuery = {
          vehicle_id: _id,
          deletestatus: false,
          activestatus: true,
        };
        const allVariants = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(variantQuery);
        const filteredVariants = allVariants.filter(isValidVariantActiveDelete);
        // if (!filteredVariants.length) return responseHelper.error(res, { msg: "No such Variant exists" });

        if (filteredVariants.length > 0) {


          // citys

          const rawList = await cityDbHandler.getcityDetailsByQuery({ deletestatus: false, activestatus: true });
          const cityList = rawList.filter(isValidCityActiveDelete);
          if (cityList.length > 0) {

            let fueltypeId = null;

            // Pricing
            const pricingQuery = {
              deletestatus: false,
              activestatus: true,
              brand_id: BrandId,
              vehicle_id: _id,
              variant_id: variantId
            };

            const pricingRaw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(pricingQuery, {}, { index_number: 1 });
            const validPricing = pricingRaw.filter(isValidPricingActiveDelete);

            if (validPricing.length > 0) {

              fueltypeId = validPricing[0].variant_id.sub_vehicle_id.fuel_type_id._id

              const stateRTOquery = {
                state_id: StateID._id,
                fuel_type_id: fueltypeId,
                deletestatus: false,
                activestatus: true
              }
              const rawStateRTOList = await StateRTODbHandler.getStateRTODetailsByQuery(stateRTOquery);
              const validStateRTOList = rawStateRTOList.filter(isValidStateRTOActiveDelete);


              const bhCalculatorquery = {
                fuel_type_id: fueltypeId,
                deletestatus: false,
                activestatus: true
              }
              const rawbhCalculatorList = await bhCalculatorDbHandler.getbhCalculatorDetailsByQuery(bhCalculatorquery);
              const validBhCalculatorList = rawbhCalculatorList.filter(isValidbhCalculatorActiveDelete);


              const getallentitlementdata = await entitlementDbHandler.getentitlementDetailsByQuery({ activestatus: true, deletestatus: false });
              const getallentitlementfiltered = getallentitlementdata.filter(isValidEntitlementActiveDelete);
              const pricingData = StateID._id
                ? validPricing[0]?.states.find(
                  s => s?.state_id?._id?.toString() === StateID._id.toString()
                )
                : validPricing[0]?.states?.[0];

              let selectedStatePricingData = null;

              if (pricingData) {

                // Convert to plain object and initialize result
                const plainPricing = JSON.parse(JSON.stringify(pricingData));
                const pricingOnly = {
                  csd_base_price: plainPricing.csd_base_price,
                  CSD_ex_showroom_price: plainPricing.CSD_ex_showroom_price,
                  exshowroom_civil_price: plainPricing.exshowroom_civil_price,
                  state_id: plainPricing.state_id,
                };

                const featuredataqueryforrto = {
                  deletestatus: false,
                  activestatus: true,
                  vehicle_id: _id,
                  sub_vehicle_id: subvehicleiddataforRTocalculation._id,
                  variant_id: null
                };

                const featuredataqueryforrtoraw = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(featuredataqueryforrto);
                const filtersubengineccforrto_third_firstparty = subvehicleiddataforRTocalculation?.engine_cc || 0;
                const filtersubfeaturedataforrto = featuredataqueryforrtoraw.filter(isValidVehicleFeatureActiveDelete)?.[0]?.features || [];
                const displacementWeightFeatures = filtersubfeaturedataforrto.filter(
                  (item) => ["Weight"].includes(item.feature_id?.feature_name)
                );
                function calculateRTOPrice(pricingOnly, validStateRTOList, displacementWeightFeatures, filtersubengineccforrto_third_firstparty) {
                  const vehiclePrice = pricingOnly;
                  // const engineCCFeature = displacementWeightFeatures.find(
                  //   (item) => item.feature_id?.feature_name === "Displacement"
                  // );

                  const weightFeature = displacementWeightFeatures.find(
                    (item) => item.feature_id?.feature_name === "Weight"
                  );

                  // const EngineCCPrice = engineCCFeature ? engineCCFeature.feature_value : 0;
                  const EngineCCPrice = filtersubengineccforrto_third_firstparty ? filtersubengineccforrto_third_firstparty : 0;
                  const WeightPrice = weightFeature ? weightFeature.feature_value : 0;
                  console.log(EngineCCPrice, "EngineCCPrice.........")
                  let totalRTO = 0;

                  validStateRTOList.forEach(rule => {
                    if (rule.rto_tax_calculated_on === "Price" && rule.price_type) {
                      const basePrice = parseFloat(vehiclePrice[rule.price_type]);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            console.log("Matched group:", grp);
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }

                      // 🔹 Calculate RTO amount
                      let rto = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        rto = groupAmount;
                      } else if (rule.calculation_type === "Percentage") {
                        rto = (basePrice * groupAmount) / 100;
                      }

                      // 🔹 Extra Surcharge
                      if (rule.extra_surcharge === "Yes") {
                        if (rule.extra_surcharge_type === "Fixed Amount") {
                          rto += parseFloat(rule.extra_surcharge_amount);
                        } else if (rule.extra_surcharge_type === "Percentage") {
                          rto += (rto * parseFloat(rule.extra_surcharge_amount)) / 100;
                        }
                      }

                      // 🔹 Rebate
                      if (rule.rebate === "Yes") {
                        if (rule.rebate_type === "Fixed Amount") {
                          rto -= parseFloat(rule.rebate_amount);
                        } else if (rule.rebate_type === "Percentage") {
                          rto -= (rto * parseFloat(rule.rebate_amount)) / 100;
                        }
                      }

                      totalRTO += rto;
                    }
                    if (rule.rto_tax_calculated_on === "Engine CC") {

                      const basePrice = parseFloat(EngineCCPrice);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }

                      // 🔹 Calculate RTO amount
                      let rto = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        rto = groupAmount;
                      } else if (rule.calculation_type === "Percentage") {
                        rto = (basePrice * groupAmount) / 100;
                      }

                      // 🔹 Extra Surcharge
                      if (rule.extra_surcharge === "Yes") {
                        if (rule.extra_surcharge_type === "Fixed Amount") {
                          rto += parseFloat(rule.extra_surcharge_amount);
                        } else if (rule.extra_surcharge_type === "Percentage") {
                          rto += (rto * parseFloat(rule.extra_surcharge_amount)) / 100;
                        }
                      }

                      // 🔹 Rebate
                      if (rule.rebate === "Yes") {
                        if (rule.rebate_type === "Fixed Amount") {
                          rto -= parseFloat(rule.rebate_amount);
                        } else if (rule.rebate_type === "Percentage") {
                          rto -= (rto * parseFloat(rule.rebate_amount)) / 100;
                        }
                      }

                      totalRTO += rto;
                    }
                    if (rule.rto_tax_calculated_on === "Weight") {

                      const basePrice = parseFloat(WeightPrice);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }

                      // 🔹 Calculate RTO amount
                      let rto = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        rto = groupAmount;
                      } else if (rule.calculation_type === "Percentage") {
                        rto = (basePrice * groupAmount) / 100;
                      }

                      // 🔹 Extra Surcharge
                      if (rule.extra_surcharge === "Yes") {
                        if (rule.extra_surcharge_type === "Fixed Amount") {
                          rto += parseFloat(rule.extra_surcharge_amount);
                        } else if (rule.extra_surcharge_type === "Percentage") {
                          rto += (rto * parseFloat(rule.extra_surcharge_amount)) / 100;
                        }
                      }

                      // 🔹 Rebate
                      if (rule.rebate === "Yes") {
                        if (rule.rebate_type === "Fixed Amount") {
                          rto -= parseFloat(rule.rebate_amount);
                        } else if (rule.rebate_type === "Percentage") {
                          rto -= (rto * parseFloat(rule.rebate_amount)) / 100;
                        }
                      }

                      totalRTO += rto;
                    }

                  });

                  return totalRTO;
                }
                const rtoTotal = calculateRTOPrice(pricingOnly, validStateRTOList, displacementWeightFeatures, filtersubengineccforrto_third_firstparty);

                let totalotherchargesamount = 0;
                const OtherchargesrawList = await OtherchargesDbHandler.getOtherchargesDetailsByQuery({
                  deletestatus: false,
                  activestatus: true
                });
                const OtherchargesList = OtherchargesrawList.filter(isValidOtherchargesActiveDelete);
                if (OtherchargesList.length > 0) {
                  if (validStateRTOList.length > 0) {

                    let otherchargesRTOList = validStateRTOList[0].other_charges

                    totalotherchargesamount = otherchargesRTOList.reduce((sum, item) => {
                      const taxName = item.tax_id?.tax_name;
                      const existsInMaster = OtherchargesList.some(
                        (oc) => oc.tax_name === taxName
                      );
                      if (existsInMaster) {
                        return sum + Number(item.tax_amount || 0);
                      }
                      return sum;
                    }, 0);

                  }





                }

                console.log("Total RTO Price:", rtoTotal);
                console.log(totalotherchargesamount, "sabse bahr other charge............");

                // ----------------------------------------------------------------------------
                // Bh calculator

                function calculateBhCalculatorPrice(pricingOnly, validBhCalculatorList) {
                  const vehiclePrice = pricingOnly;
                  let totalBhCalculator = 0;
                  validBhCalculatorList.forEach(rule => {
                    if (rule.rto_tax_calculated_on === "Price" && rule.price_type) {
                      const basePrice = parseFloat(vehiclePrice[rule.price_type]);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }

                      // 🔹 Calculate RTO amount
                      let rto = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        rto = groupAmount;
                      } else if (rule.calculation_type === "Percentage") {
                        rto = (basePrice * groupAmount) / 100;
                      }

                      totalBhCalculator += rto;
                    }

                  });

                  return totalBhCalculator;
                }
                const BhCalculatorTotal = calculateBhCalculatorPrice(pricingOnly, validBhCalculatorList);

                let totalBH_otherchargesamount = 0;
                const BhOtherchargesrawList = await OtherchargesDbHandler.getOtherchargesDetailsByQuery({
                  deletestatus: false,
                  activestatus: true,
                  bh_calculator: 'Yes'
                });
                const BhOtherchargesList = BhOtherchargesrawList.filter(isValidOtherchargesActiveDelete);
                if (BhOtherchargesList.length > 0) {
                  if (validBhCalculatorList.length > 0) {

                    let BhotherchargesRTOList = validBhCalculatorList[0].other_charges

                    totalBH_otherchargesamount = BhotherchargesRTOList.reduce((sum, item) => {
                      const taxName = item.tax_id?.tax_name;
                      const existsInMaster = BhOtherchargesList.some(
                        (oc) => oc.tax_name === taxName
                      );
                      if (existsInMaster) {
                        return sum + Number(item.tax_amount || 0);
                      }
                      return sum;
                    }, 0);

                  }

                }

                console.log("Total BhCalculator Total Price:", BhCalculatorTotal);
                console.log(totalBH_otherchargesamount, "sabse bahr Bh cal. other charge............");
                const Bhbyformula = (((BhCalculatorTotal || 0) + (totalBH_otherchargesamount || 0)) * 1.25 * 2) / 15

                // insurance calculate --------------------------------> 
                //  third party calculation

                let numberofyears = 0;
                const rawthirdpartypremiums = await thirdpartypremiumDbHandler.getthirdpartypremiumDetailsByQuery({
                  deletestatus: false,
                  activestatus: true
                });

                function calculateThirdParty(pricingOnly, rawthirdpartypremiums, filtersubengineccforrto_third_firstparty) {
                  const vehiclePrice = pricingOnly;
                  const EngineCCPrice = filtersubengineccforrto_third_firstparty ? filtersubengineccforrto_third_firstparty : 0;
                  let totalThirdParty = 0;

                  rawthirdpartypremiums.forEach(rule => {


                    if (rule.third_party_calculated_on === "Price" && rule.price_type) {
                      const basePrice = parseFloat(vehiclePrice[rule.price_type]);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }



                      // 🔹 Calculate thirdparty amount
                      let thirdparty = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        thirdparty = groupAmount;

                      } else if (rule.calculation_type === "Percentage") {
                        thirdparty = (basePrice * groupAmount) / 100;
                      }

                      totalThirdParty += thirdparty;
                    }
                    if (rule.third_party_calculated_on === "Engine CC") {

                      const basePrice = parseFloat(EngineCCPrice);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }

                      // 🔹 Calculate thirdparty amount
                      let thirdparty = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        thirdparty = groupAmount;
                      } else if (rule.calculation_type === "Percentage") {
                        thirdparty = (basePrice * groupAmount) / 100;
                      }


                      totalThirdParty += thirdparty;
                    }

                    numberofyears = rule.number_of_years

                  });

                  return totalThirdParty;
                }
                const thirdpartyTotal = calculateThirdParty(pricingOnly, rawthirdpartypremiums, filtersubengineccforrto_third_firstparty);
                const FinalTotalThirdParty = thirdpartyTotal * numberofyears;
                console.log(FinalTotalThirdParty, "FinalTotalThirdParty........");


                // First Party Calculation
                let CityOnlyId = null;
                if(cityid){
                   CityOnlyId = cityid;
                }else{
CityOnlyId = CityID._id.toString();
                }
                 

                const rawidvcalculators = await idvcalculatorDbHandler.getidvcalculatorDetailsByQuery({
                  deletestatus: false,
                  activestatus: true
                });

                function calculateIDV(pricingOnly, rawidvcalculators) {
                  const vehiclePrice = pricingOnly;
                  let totalidv = 0;

                  rawidvcalculators.forEach(rule => {

                    if (rule.premium_calculated_on) {
                      const basePrice = parseFloat(vehiclePrice[rule.premium_calculated_on]);
                      if (!basePrice) return;
                      let idv = 0;
                      idv = (basePrice - (basePrice * rule.depreciation) / 100);
                      totalidv = idv;
                    }

                  });

                  return totalidv;
                }
                const IDVTotal = calculateIDV(pricingOnly, rawidvcalculators);
                console.log(IDVTotal, "IDVTotal................");

                const insurancecityquery = {
                  deletestatus: false,
                  activestatus: true,
                  cities_id: { $in: [CityOnlyId] }
                }
                const insuracecityexisting = await insurancecityDbHandler.getinsurancecityDetailsByQuery(insurancecityquery);
                const insurancecityList = insuracecityexisting.filter(isValidinsurancecityActiveDelete);
                const firstpartypremiumList = await firstpartypremiumDbHandler.getfirstpartypremiumDetailsByQuery(
                  {
                    deletestatus: false, activestatus: true,
                    insurancecity_id: { $in: [insurancecityList[0]._id] }
                  }
                );
                const filteredFirstPartyPremiums = firstpartypremiumList.filter(isValidVehicleFirstPartyPremiumActiveDelete);

                let TotalPAI = 0;
                function calculateFirstParty(IDVTotal, filteredFirstPartyPremiums, filtersubengineccforrto_third_firstparty) {
                  const vehiclePrice = IDVTotal;
                  const EngineCCPrice = filtersubengineccforrto_third_firstparty ? filtersubengineccforrto_third_firstparty : 0;
                  let totalfirstParty = 0;

                  filteredFirstPartyPremiums.forEach(rule => {


                    if (rule.first_party_calculated_on === "Price" && rule.price_type) {
                      const basePrice = parseFloat(vehiclePrice);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }



                      // 🔹 Calculate firstparty amount
                      let firstparty = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        firstparty = groupAmount;

                      } else if (rule.calculation_type === "Percentage") {
                        firstparty = (basePrice * groupAmount) / 100;
                      }

                      totalfirstParty += firstparty;
                    }
                    if (rule.first_party_calculated_on === "Engine CC") {

                      const basePrice = parseFloat(EngineCCPrice);
                      if (!basePrice) return;

                      // 🔹 Check amountGroups condition
                      let groupAmount = 0;

                      if (rule.amountGroups && rule.amountGroups.length > 0) {
                        for (const grp of rule.amountGroups) {
                          const amount1 = parseFloat(grp.amount1);
                          const amount2 = parseFloat(grp.amount2);

                          let condition1 = true;
                          let condition2 = true;

                          // Check sign1
                          if (grp.sign1 === "<") {
                            condition1 = basePrice < amount1;
                          } else if (grp.sign1 === ">") {
                            condition1 = basePrice > amount1;
                          } else if (grp.sign1 === "=") {
                            condition1 = basePrice === amount1;
                          }

                          // Check sign2
                          if (grp.sign2 === "<") {
                            condition2 = basePrice < amount2;
                          } else if (grp.sign2 === ">") {
                            condition2 = basePrice > amount2;
                          } else if (grp.sign2 === "=") {
                            condition2 = basePrice === amount2;
                          }

                          if (condition1 && condition2) {
                            groupAmount = parseFloat(grp.amount);
                            break;
                          }
                        }
                      }

                      // 🔹 Calculate firstparty amount
                      let firstparty = 0;
                      if (rule.calculation_type === "Fixed Amount") {
                        firstparty = groupAmount;
                      } else if (rule.calculation_type === "Percentage") {
                        firstparty = (basePrice * groupAmount) / 100;
                      }


                      totalfirstParty += firstparty;
                    }

                    TotalPAI = rule.compulsory_pai_amount
                  });

                  return totalfirstParty;
                }
                const firstpartyTotal = calculateFirstParty(IDVTotal, filteredFirstPartyPremiums, filtersubengineccforrto_third_firstparty);
                console.log(firstpartyTotal, "firstpartyTotal..................");
                console.log(TotalPAI, "TotalPAI.................");

                const totalInsurance =
                  Number(firstpartyTotal) +
                  Number(TotalPAI) +
                  Number(FinalTotalThirdParty);

                console.log(totalInsurance, "totalInsurance.............");




                const result = {
                  price: {
                    ...pricingOnly,
                    index_number: validPricing[0]?.index_number,
                    RTO: (rtoTotal || 0) + (totalotherchargesamount || 0),
                    BH: Bhbyformula,
                    Insurance: totalInsurance,
                  },
                };

                // Apply entitlement conditions
                getallentitlementfiltered.forEach(entitlement => {
                  const {
                    price_label,
                    amount,
                    sign,
                    activestatus,
                    deletestatus,
                    user_category_id,
                  } = entitlement;

                  if (
                    (price_label === 'csd_base_price' ||
                      price_label === 'CSD_ex_showroom_price' ||
                      price_label === 'exshowroom_civil_price') &&
                    activestatus &&
                    !deletestatus &&
                    user_category_id?.user_category_name
                  ) {
                    const label = user_category_id.user_category_name;
                    const priceValue = parseFloat(plainPricing[price_label]);
                    const compareValue = parseFloat(amount);

                    let conditionMet = false;

                    if (sign === '<') conditionMet = priceValue < compareValue;
                    else if (sign === '<=') conditionMet = priceValue <= compareValue;
                    else if (sign === '>') conditionMet = priceValue > compareValue;
                    else if (sign === '>=') conditionMet = priceValue >= compareValue;
                    else if (sign === '==') conditionMet = priceValue === compareValue;
                    else if (sign === '!=') conditionMet = priceValue !== compareValue;

                    result[label] = conditionMet;
                  }
                });

                selectedStatePricingData = result;

              } else {
                selectedStatePricingData = null;
              }


              // Features: Model, Submodel, Variant
              const variantDetails = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery({
                ...variantQuery,
                _id: variantId
              });
              const filteredVariantDetails = variantDetails.filter(isValidVariantActiveDelete);

              if (filteredVariantDetails.length > 0) {
                const subVehicleId = filteredVariantDetails[0]?.sub_vehicle_id?._id;

                // Helper function to fetch and filter feature sets
                const getFilteredFeatures = async (query) => {
                  const raw = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(query);

                  return raw.filter(isValidVehicleFeatureActiveDelete)?.[0]?.features || [];
                };

                const modelFeatures = await getFilteredFeatures({ deletestatus: false, activestatus: true, vehicle_id: _id, sub_vehicle_id: null, variant_id: null });
                const submodelFeatures = await getFilteredFeatures({ deletestatus: false, activestatus: true, vehicle_id: _id, sub_vehicle_id: subVehicleId, variant_id: null });
                const variantFeatures = await getFilteredFeatures({ deletestatus: false, activestatus: true, vehicle_id: _id, sub_vehicle_id: subVehicleId, variant_id: variantId });

                // Combine and simplify
                const allFeatures = [...modelFeatures, ...submodelFeatures, ...variantFeatures];


                const filteredFeatures = allFeatures
                  .map(f => ({
                    feature_value: f.feature_value,
                    feature_name: f.feature_id?.feature_name || "",
                    unit_text: f.feature_id?.unit_text || "",
                    add_to_specs: f.feature_id?.add_to_specs || "",
                    icon: f.feature_id?.icon || "",
                    input_type_name: f.feature_id?.input_type_id?.input_type_name || "",
                    feature_category_order: f.feature_id?.feature_category_id?.order || "",
                    feature_category_name: f.feature_id?.feature_category_id?.feature_category_name || ""
                  }))
                  .sort((a, b) => {
                    // Convert to number in case the order is stored as string
                    return Number(a.feature_category_order) - Number(b.feature_category_order);
                  });

                if (filteredFeatures.length > 0) {

                  const groupedFeatures = Object.values(
                    filteredFeatures.reduce((acc, item) => {
                      if (!acc[item.feature_category_name]) {
                        acc[item.feature_category_name] = {
                          feature_category_name: item.feature_category_name,
                          feature_category_order: item.feature_category_order,
                          features: []
                        };
                      }
                      acc[item.feature_category_name].features.push({
                        feature_name: item.feature_name,
                        feature_value: item.feature_value,
                        unit_text: item.unit_text,
                        add_to_specs: item.add_to_specs,
                        icon: item.icon,
                        input_type_name: item.input_type_name
                      });
                      return acc;
                    }, {})
                  ).sort((a, b) => a.feature_category_order - b.feature_category_order);

                  const filteredSpecs = filteredFeatures.filter(item => item.add_to_specs === "Yes");


                  // vehicle Assign Colour 
                  const colourQuery = {
                    deletestatus: false,
                    activestatus: true,
                    brand_id: BrandId,
                    vehicle_id: _id,

                  }
                  const vehicleColourRow = await vehicleColourDbHandler.getvehicleColourDetailsByQuery(colourQuery);

                  const validVehicleColours = vehicleColourRow.filter(isValidVehicleColourActiveDelete);

                  if (validVehicleColours.length > 0) {
                    const AssigncolourQuery = {
                      deletestatus: false,
                      activestatus: true,
                      brand_id: BrandId,
                      vehicle_id: _id

                    }
                    const vehicleAssignColourRaw = await vehicleAssignColourDbHandler.getvehicleAssignColourDetailsByQuery(AssigncolourQuery);

                    const vehicleAssignColour = vehicleAssignColourRaw.filter(isValidVehicleAssignColourActiveDelete);

                    if (vehicleAssignColour.length > 0) {
                      const DetailsAssigncolourQuery = {
                        deletestatus: false,
                        activestatus: true,
                        brand_id: BrandId,
                        vehicle_id: _id,
                        _id: assigncolourid || vehicleAssignColour[0]._id

                      }
                      const singlevehicleAssignColourRaw = await vehicleAssignColourDbHandler.getvehicleAssignColourDetailsByQuery(DetailsAssigncolourQuery);


                      if (singlevehicleAssignColourRaw.length > 0) {

                        // variant filter fuel, entitlement,transmission

                        const filteredfuel = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery({ activestatus: true, deletestatus: false });


                        const transmissionquery = { activestatus: true, deletestatus: false }
                        const transmissionMaster = await transmissionMasterDbHandler.gettransmissionMasterDetailsByQuery(transmissionquery)

                        const entitlementdata = await entitlementDbHandler.getentitlementDetailsByQuery({ activestatus: true, deletestatus: false });
                        const entitlementfiltered = entitlementdata.filter(isValidEntitlementActiveDelete);

                        // Step 1: Build subvehicle query using fuel and transmission
                        let subvehiclequery = { deletestatus: false, activestatus: true };

                        if (fuelTypeArr.length) {
                          subvehiclequery.fuel_type_id = { $in: fuelTypeArr };
                        }
                        if (transmissionArr.length) {
                          subvehiclequery.transmission_id = { $in: transmissionArr };
                        }
                        const subvehicleraw = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery(subvehiclequery);
                        const filteredsubmodel = subvehicleraw.filter(isValidSubVehicleActiveDelete);

                        if (filteredsubmodel.length > 0) {

                          const subVehicleIds = filteredsubmodel.map(item => item._id);

                          const variantquerybyFET = {
                            vehicle_id: _id,
                            deletestatus: false,
                            activestatus: true,
                            sub_vehicle_id: { $in: subVehicleIds }
                          };

                          const variantraw = await vehicleVarientDbHandler.getvehicleVarientDetailsByQuery(variantquerybyFET);
                          const filteredVariantsbyFET = variantraw.filter(isValidVariantActiveDelete);

                          if (filteredVariantsbyFET.length > 0) {

                            const VariantIds = filteredVariantsbyFET.map(item => item._id);

                            const pricingQuery = {
                              deletestatus: false,
                              activestatus: true,
                              brand_id: BrandId,
                              vehicle_id: _id,
                              variant_id: { $in: VariantIds },
                              states: { $elemMatch: { state_id: StateID } }
                            };

                            const pricingRaw = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(pricingQuery, {}, { index_number: 1 });
                            const validPricing = pricingRaw.filter(isValidPricingActiveDelete);

                            let refinedResult = [];

                            if (validPricing.length > 0) {


                              refinedResult = validPricing.map(entry => {
                                const matchedState = entry.states.find(
                                  state => state.state_id.toString() === StateID.toString()
                                );

                                if (matchedState) {
                                  return {
                                    // _id: entry._id,
                                    variant_id: entry.variant_id,
                                    price: matchedState,
                                  };
                                }

                                return null;
                              }).filter(Boolean);

                              let finalResult;

                              if (entitlementArr && entitlementArr.length > 0) {

                                const entitlequery = {
                                  deletestatus: false,
                                  activestatus: true,
                                  _id: { $in: entitlementArr }
                                };
                                const entitlementItems = await entitlementDbHandler.getentitlementDetailsByQuery(entitlequery);
                                const UsercategoryItems = await userCategoryDbHandler.getuserCategoryDetailsByQuery({ deletestatus: false, activestatus: true });

                                const applyMultipleEntitlementLogic = (refinedResult, entitlementItems, userCategoryItems) => {
                                  let updatedResults = [...refinedResult];

                                  const allCategories = new Set();
                                  for (const item of userCategoryItems) {
                                    if (item.user_category_name) {
                                      allCategories.add(item.user_category_name);
                                    }
                                  }

                                  for (const entitlementItem of entitlementItems) {
                                    const label = entitlementItem.price_label;
                                    const amount = parseFloat(entitlementItem.amount);
                                    const sign = entitlementItem.sign;
                                    const category = entitlementItem.user_category_id?.user_category_name;

                                    updatedResults = updatedResults.map(resultItem => {
                                      const updatedItem = { ...resultItem };
                                      const price = parseFloat(resultItem?.state_id?.[label]);
                                      let isEntitled = false;

                                      if (!isNaN(price)) {
                                        switch (sign) {
                                          case "<": isEntitled = price < amount; break;
                                          case "<=": isEntitled = price <= amount; break;
                                          case ">": isEntitled = price > amount; break;
                                          case ">=": isEntitled = price >= amount; break;
                                          case "==": isEntitled = price == amount; break;
                                          case "!=": isEntitled = price != amount; break;
                                        }
                                      }

                                      if (category) {
                                        updatedItem[category] = isEntitled;
                                      }

                                      return updatedItem;
                                    });
                                  }

                                  updatedResults = updatedResults.map(resultItem => {
                                    const updatedItem = { ...resultItem };
                                    for (const cat of allCategories) {
                                      if (!(cat in updatedItem)) {
                                        updatedItem[cat] = false;
                                      }
                                    }
                                    return updatedItem;
                                  });

                                  return updatedResults;
                                };

                                finalResult = applyMultipleEntitlementLogic(refinedResult, entitlementItems, UsercategoryItems);

                              } else {
                                finalResult = refinedResult.map(item => {
                                  const result = {
                                    variant_id: item.variant_id,
                                    price: item.price
                                  };

                                  let isAtLeastOneEntitlementMatched = false;

                                  entitlementfiltered.forEach(entitlement => {
                                    const { price_label, amount, sign, activestatus, deletestatus, user_category_id } = entitlement;

                                    if (
                                      ['csd_base_price', 'CSD_ex_showroom_price', 'exshowroom_civil_price'].includes(price_label) &&
                                      activestatus &&
                                      !deletestatus &&
                                      user_category_id?.user_category_name
                                    ) {
                                      const label = user_category_id.user_category_name;

                                      // 🔑 FIX yahan hai
                                      const rawValue = item.price?.[price_label];
                                      const priceValue = parseFloat(rawValue);
                                      const compareValue = parseFloat(amount);

                                      let conditionMet = false;

                                      switch (sign) {
                                        case '<': conditionMet = priceValue < compareValue; break;
                                        case '<=': conditionMet = priceValue <= compareValue; break;
                                        case '>': conditionMet = priceValue > compareValue; break;
                                        case '>=': conditionMet = priceValue >= compareValue; break;
                                        case '==': conditionMet = priceValue === compareValue; break;
                                        case '!=': conditionMet = priceValue !== compareValue; break;
                                      }

                                      result[label] = conditionMet;

                                      if (conditionMet) isAtLeastOneEntitlementMatched = true;
                                    }
                                  });

                                  return isAtLeastOneEntitlementMatched ? result : null;
                                })
                                  .filter(Boolean);

                              }

                              const formattedResult = finalResult.map(item => {
                                // agar variant_id mongoose document hai to usko plain JS object me convert karo
                                const variant = item.variant_id?.toObject ? item.variant_id.toObject() : item.variant_id;

                                // sub_vehicle_id ke andar se sirf fuel_type_id aur transmission_id nikal lo
                                const { sub_vehicle_id, ...restVariant } = variant || {};

                                const fuel_type_id = sub_vehicle_id?.fuel_type_id || null;
                                const transmission_id = sub_vehicle_id?.transmission_id || null;

                                return {
                                  ...restVariant,
                                  fuel_type_id,
                                  transmission_id,
                                  price: item.price,
                                  JCO: item.JCO,
                                  Ors: item.Ors,
                                  Officers: item.Officers,
                                };
                              });



                              // Step 3: Final success response
                              responseData.msg = "Data Fetched Successfully.";
                              responseData.data = {
                                ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
                                imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
                                colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
                                // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
                                priceDetails: selectedStatePricingData,
                                featuresDetails: groupedFeatures.length > 0 ? groupedFeatures : [],
                                specifications: filteredSpecs.length > 0 ? filteredSpecs : [],
                                availableColours: vehicleAssignColour,
                                "Fuel Type": filteredfuel.length > 0 ? filteredfuel : [],
                                "Transmission": transmissionMaster.length > 0 ? transmissionMaster : [],
                                "Entitlement": entitlementfiltered.length > 0 ? entitlementfiltered : [],
                                variantsList: formattedResult   // change by variantPriceDetails
                              };
                              return responseHelper.success(res, responseData);
                            }
                          }
                        }


                        // ------------------------------------------------------------------------------------------

                        responseData.msg = "Data Fetched Successfully.";
                        responseData.data = {
                          ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
                          imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
                          colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
                          // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
                          // cityList: cityList,
                          priceDetails: selectedStatePricingData,
                          featuresDetails: groupedFeatures.length > 0 ? groupedFeatures : [],
                          specifications: filteredSpecs.length > 0 ? filteredSpecs : [],
                          availableColours: vehicleAssignColour,
                          // availableColoursDetails: singlevehicleAssignColourRaw,
                          "Fuel Type": filteredfuel.length > 0 ? filteredfuel : [],
                          "Transmission": transmissionMaster.length > 0 ? transmissionMaster : [],
                          "Entitlement": entitlementfiltered.length > 0 ? entitlementfiltered : [],
                          variantsList: []  // change by variantPriceDetails
                        };

                        return responseHelper.success(res, responseData);
                      }
                      // empty single assign colour details

                      responseData.msg = "Data Fetched Successfully.";
                      responseData.data = {
                        ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
                        imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
                        colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
                        // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
                        // cityList: cityList,
                        priceDetails: selectedStatePricingData,
                        featuresDetails: groupedFeatures.length > 0 ? groupedFeatures : [],
                        specifications: filteredSpecs.length > 0 ? filteredSpecs : [],
                        availableColours: vehicleAssignColour,
                        // availableColoursDetails: null,
                        "Fuel Type": [],
                        "Transmission": [],
                        "Entitlement": [],
                        variantsList: []  // change by variantPriceDetails   
                      };

                      return responseHelper.success(res, responseData);

                    }
                    // empty assign colour list
                    responseData.msg = "Data Fetched Successfully.";
                    responseData.data = {
                      ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
                      imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
                      colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
                      // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
                      // cityList: cityList,
                      priceDetails: selectedStatePricingData,
                      featuresDetails: groupedFeatures.length > 0 ? groupedFeatures : [],
                      specifications: filteredSpecs.length > 0 ? filteredSpecs : [],
                      availableColours: [],
                      // availableColoursDetails: null,
                      "Fuel Type": [],
                      "Transmission": [],
                      "Entitlement": [],
                      variantsList: []  // change by variantPriceDetails
                    };
                    return responseHelper.success(res, responseData);

                  }

                  // empty vehicle colour list 
                  responseData.msg = "Data Fetched Successfully.";
                  responseData.data = {
                    ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
                    imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
                    colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
                    // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
                    // cityList: cityList,
                    priceDetails: selectedStatePricingData,
                    featuresDetails: groupedFeatures.length > 0 ? groupedFeatures : [],
                    specifications: filteredSpecs.length > 0 ? filteredSpecs : [],
                    availableColours: [],
                    // availableColoursDetails: null,
                    "Fuel Type": [],
                    "Transmission": [],
                    "Entitlement": [],
                    variantsList: []  // change by variantPriceDetails
                  };
                  return responseHelper.success(res, responseData);


                }

                // empty features list 
                responseData.msg = "Data Fetched Successfully.";
                responseData.data = {
                  ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
                  imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
                  colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
                  // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
                  // cityList: cityList,
                  priceDetails: selectedStatePricingData,
                  featuresDetails: [],
                  specifications: [],
                  availableColours: [],
                  // availableColoursDetails: null,
                  "Fuel Type": [],
                  "Transmission": [],
                  "Entitlement": [],
                  variantsList: []  // change by variantPriceDetails
                };
                return responseHelper.success(res, responseData);

              }
              // empty variant for find sub model id for get all features
              responseData.msg = "Data Fetched Successfully.";
              responseData.data = {
                ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
                imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
                colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
                // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
                // cityList: cityList,
                priceDetails: selectedStatePricingData,
                featuresDetails: [],
                specifications: [],
                availableColours: [],
                // availableColoursDetails: null,
                "Fuel Type": [],
                "Transmission": [],
                "Entitlement": [],
                variantsList: []  // change by variantPriceDetails
              };
              return responseHelper.success(res, responseData);

            }

            // empty pricing list
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = {
              ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
              imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
              colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
              // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
              // cityList: cityList,
              priceDetails: null,
              featuresDetails: [],
              specifications: [],
              availableColours: [],
              // availableColoursDetails: null,
              "Fuel Type": [],
              "Transmission": [],
              "Entitlement": [],
              variantsList: []  // change by variantPriceDetails
            };
            return responseHelper.success(res, responseData);
          }

          // empty state list
          responseData.msg = "Data Fetched Successfully.";
          responseData.data = {
            ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
            imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
            colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
            // AllVariantList: filteredVariants.length > 0 ? filteredVariants : [],
            // cityList: null,
            priceDetails: null,
            featuresDetails: [],
            specifications: [],
            availableColours: [],
            // availableColoursDetails: null,
            "Fuel Type": [],
            "Transmission": [],
            "Entitlement": [],
            variantsList: []  // change by variantPriceDetails
          };
          return responseHelper.success(res, responseData);
        }




        // emplty variant list

        responseData.msg = "Data Fetched Successfully.";
        responseData.data = {
          ...(filteredLowestCSDdata[0]?.toObject ? filteredLowestCSDdata[0].toObject() : filteredLowestCSDdata[0]),
          imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
          colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
          // AllVariantList: [],
          // cityList: null,
          priceDetails: null,
          featuresDetails: [],
          specifications: [],
          availableColours: [],
          // availableColoursDetails: null,
          "Fuel Type": [],
          "Transmission": [],
          "Entitlement": [],
          variantsList: []  // change by variantPriceDetails
        };
        return responseHelper.success(res, responseData);




      }
      else {
        responseData.msg = "Data Fetched Successfully.";
        responseData.data = {
          ...(vehicleMaster[0]?.toObject ? vehicleMaster[0].toObject() : vehicleMaster[0]),
          imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
          colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
          // AllVariantList: [],
          // cityList: null,
          priceDetails: null,
          featuresDetails: [],
          specifications: [],
          availableColours: [],
          // availableColoursDetails: null,
          "Fuel Type": [],
          "Transmission": [],
          "Entitlement": [],
          variantsList: []  // change by variantPriceDetails
        };
        return responseHelper.success(res, responseData);
      }


    }
    else {
      responseData.msg = "Data Fetched Successfully.";
      responseData.data = {
        ...(vehicleMaster[0]?.toObject ? vehicleMaster[0].toObject() : vehicleMaster[0]),
        imagegallery: vehicleGallery.length > 0 ? vehicleGallery : [],
        colourgallery: validVehicleGalleryColours.length > 0 ? validVehicleGalleryColours : [],
        // AllVariantList: [],
        // cityList: null,
        priceDetails: null,
        featuresDetails: [],
        specifications: [],
        availableColours: [],
        // availableColoursDetails: null,
        "Fuel Type": [],
        "Transmission": [],
        "Entitlement": [],
        variantsList: []  // change by variantPriceDetails,

      };
      return responseHelper.success(res, responseData);


    }


  } catch (error) {
    log.error('Failed to fetch vehicleMaster data:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch vehicleMaster data' });
  }
};

const update_admin_active_inactive_vehiclemaster = async (req, res) => {
  try {
    let responseData = {};
    const _id = req.body._id;
    const status = req.body.activestatus;

    const data = await vehicleMasterDbHandler.updatevehicleMasterDetailsById(_id, { activestatus: status });

    if (!data) {
      responseData.msg = "Car not found";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Car updated successfully.";
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to update vehicle status:', error);
    return responseHelper.error(res, { msg: 'Failed to update car status' });
  }
};

const FilterByEntBugFueltransbodysit = async (req, res) => {
  try {
    let responseData = {};
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { activestatus: true, deletestatus: false };

    const budget = ["Under 5Lakh", "5-10 Lakh", "10-15 Lakh", "15-20 Lakh", "20-30 Lakh"]

    // Get all 4 datasets
    const [vehicleBodytypeMaster, vehicleSitter, transmissionMaster, fueldata, entitlementdata] = await Promise.all([
      vehicleBodytypeMasterDbHandler.getvehicleBodytypeMasterDetailsByQuery(query),
      vehicleSitterDbHandler.getvehicleSitterDetailsByQuery(query),
      transmissionMasterDbHandler.gettransmissionMasterDetailsByQuery(query),
      fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery(query),
      entitlementDbHandler.getentitlementDetailsByQuery(query)
    ]);

    const paginatedBodyType = vehicleBodytypeMaster.slice(skip, skip + limit);
    const paginatedSitter = vehicleSitter.slice(skip, skip + limit);
    const paginatedTransmission = transmissionMaster.slice(skip, skip + limit);
    const paginatedFuelType = fueldata.slice(skip, skip + limit);
    const paginatedEntitlement = entitlementdata.slice(skip, skip + limit);

    const maxTotal = Math.max(
      vehicleBodytypeMaster.length,
      vehicleSitter.length,
      transmissionMaster.length,
      fueldata.length,
      entitlementdata.length,
    );

    responseData.msg = "Data fetched successfully.";
    responseData.data = {
      "Body Type": paginatedBodyType.length > 0 ? paginatedBodyType : [],
      "Seating Capacity": paginatedSitter.length > 0 ? paginatedSitter : [],
      "Transmission": paginatedTransmission.length > 0 ? paginatedTransmission : [],
      "Fuel Type": paginatedFuelType.length > 0 ? paginatedFuelType : [],
      "Entitlement": paginatedEntitlement.length > 0 ? paginatedEntitlement : [],
      "Budget": budget,
      "page_number": page,
      "total_count": maxTotal,
      "total_pages": Math.ceil(maxTotal / limit),
    };

    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error('Failed to fetch active vehicleMaster data:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch active vehicleMaster data' });
  }
};

const get_user_app_single_popularcompaircar = async (req, res) => {
  try {
    const { cars } = req.body;

    // ✅ Validation
    if (!Array.isArray(cars) || cars.length < 2) {
      return responseHelper.error(res, { msg: "At least two cars are required for comparison." });
    }

    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      if (!car.brand_id || !car.vehicle_id || !car.variant_id) {
        return responseHelper.error(res, { msg: `Car ${i + 1} is missing brand_id, vehicle_id, or variant_id.` });
      }
    }

    let StateID; // declare once

    if (req.body.web_state_name) {
      const stateFromWeb = await stateDbHandler.getstateDetailsByQuery({
        state_name: req.body.web_state_name,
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

    const getallentitlementdata = await entitlementDbHandler.getentitlementDetailsByQuery({
      activestatus: true,
      deletestatus: false,
    });
    const getallentitlementfiltered = getallentitlementdata.filter(isValidEntitlementActiveDelete);

    const priceQuery = { deletestatus: false, activestatus: true };
    const pricingdata = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(priceQuery, {}, { index_number: 1 });
    const validPricingget = pricingdata.filter(isValidPricingActiveDelete);

    if (!validPricingget.length) {
      return responseHelper.error(res, { msg: "No valid pricing data found." });
    }

    const getPricingWithEntitlement = (vehicle) => {
      const match = validPricingget.find(p => p.vehicle_id?._id?.toString() === vehicle?.vehicle_id?._id?.toString());
      if (!match) return null;

      const stateMatch = StateID?._id
        ? match.states.find(s => s?.state_id?._id?.toString() === StateID._id.toString())
        : match.states?.[0];

      if (!stateMatch) return null;

      const plainPricing = JSON.parse(JSON.stringify(stateMatch));
      const pricing = { ...plainPricing, index_number: match.index_number };

      const entitlements = {};
      getallentitlementfiltered.forEach(entitlement => {
        const { price_label, amount, sign, user_category_id } = entitlement;
        if (
          ['csd_base_price', 'CSD_ex_showroom_price', 'exshowroom_civil_price'].includes(price_label) &&
          user_category_id?.user_category_name
        ) {
          const label = user_category_id.user_category_name;
          const priceValue = parseFloat(plainPricing[price_label] || "0");
          const compareValue = parseFloat(amount);
          let conditionMet = false;

          if (sign === '<') conditionMet = priceValue < compareValue;
          else if (sign === '<=') conditionMet = priceValue <= compareValue;
          else if (sign === '>') conditionMet = priceValue > compareValue;
          else if (sign === '>=') conditionMet = priceValue >= compareValue;
          else if (sign === '==') conditionMet = priceValue === compareValue;
          else if (sign === '!=') conditionMet = priceValue !== compareValue;

          entitlements[label] = conditionMet;
        }
      });

      return { pricing, entitlements };
    };

    const getRatingStats = async (vehicleId) => {
      if (!vehicleId) return { review: 0, rating: 0 };
      const ratingRaw = await ratingDbHandler.getratingDetailsByQuery({
        vehicle_id: vehicleId,
        activestatus: true,
        deletestatus: false,
      });
      const validRatings = ratingRaw.filter(isValidRatingActiveDelete);
      const review = validRatings.length;
      const totalRating = validRatings.reduce((sum, r) => sum + (r.rating || 0), 0);
      const rating = review > 0 ? parseFloat((totalRating / review).toFixed(1)) : 0;
      return { review, rating };
    };

    const getFeaturesDetail = async (vehicleId, variantId) => {
      const variantDetails = await vehicleVarientDbHandler.getvehicleVarientDetailsById(variantId);
      const filteredVariantDetails = [variantDetails].filter(isValidVariantActiveDelete);
      const subVehicleId = filteredVariantDetails?.[0]?.sub_vehicle_id?._id || null;

      const getFilteredFeatures = async (query) => {
        const raw = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(query);
        return raw.filter(isValidVehicleFeatureActiveDelete)?.[0]?.features || [];
      };

      const modelFeatures = await getFilteredFeatures({ deletestatus: false, activestatus: true, vehicle_id: vehicleId, sub_vehicle_id: null, variant_id: null });
      const submodelFeatures = await getFilteredFeatures({ deletestatus: false, activestatus: true, vehicle_id: vehicleId, sub_vehicle_id: subVehicleId, variant_id: null });
      const variantFeatures = await getFilteredFeatures({ deletestatus: false, activestatus: true, vehicle_id: vehicleId, sub_vehicle_id: subVehicleId, variant_id: variantId });

      const allFeatures = [...modelFeatures, ...submodelFeatures, ...variantFeatures];

      return allFeatures
        .map(f => ({
          feature_value: f.feature_value,
          feature_name: f.feature_id?.feature_name || "",
          unit_text: f.feature_id?.unit_text || "",
          add_to_specs: f.feature_id?.add_to_specs || "",
          icon: f.feature_id?.icon || "",
          input_type_name: f.feature_id?.input_type_id?.input_type_name || "",
          feature_category_order: f.feature_id?.feature_category_id?.order || "",
          feature_category_name: f.feature_id?.feature_category_id?.feature_category_name || ""
        }))
        .sort((a, b) => Number(a.feature_category_order) - Number(b.feature_category_order));
    };

    // ✅ Process all cars dynamically
    const transformed = await Promise.all(
      cars.map(async (car, index) => {
        const vehicle = await vehicleMasterDbHandler.getvehicleMasterDetailsById(car.vehicle_id);
        const variant = await vehicleVarientDbHandler.getvehicleVarientDetailsById(car.variant_id);
        const subvehicle = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery({ vehicle_id: car.vehicle_id, brand_id: car.brand_id });

        const stats = await getRatingStats(vehicle._id);
        const features = await getFeaturesDetail(vehicle._id, variant._id);
        const priceInfo = getPricingWithEntitlement({ vehicle_id: vehicle });

        return {
          [`car${index + 1}_details`]: {
            _id: vehicle._id,
            vehicle_name: vehicle.vehicle_name,
            default_image_url: vehicle.default_image_url,
            brochure_image_url: vehicle.brochure_image_url,
            brand_id: {
              _id: car.brand_id,
              brand_name: vehicle.brand_id.brand_name
            },
            variant_id: {
              _id: variant._id,
              variant_name: variant.variant_name,
            },
            price: priceInfo?.pricing || null,
            ...priceInfo?.entitlements,
            webFeaturesDetails: features || [],
            webSubModelDetails: subvehicle || [],
            review: stats.review,
            rating: stats.rating,
            emi: 0
          }
        };
      })
    );

    // Merge array of objects into single object
    const finalData = transformed.reduce((acc, obj) => ({ ...acc, ...obj }), {});

    return responseHelper.success(res, {
      msg: "Popular Compare Car data fetched successfully.",
      data: finalData
    });

  } catch (error) {
    log.error('Failed to fetch PopularCompareCar data:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch PopularCompareCar data' });
  }
};




module.exports = {
  add_admin_vehicleMaster,
  update_admin_vehicleMaster,
  get_admin_allvehicleMaster,
  get_admin_all_active_vehicleMaster,
  get_admin_allvehicleMaster_brandId,
  delete_admin_vehicleMaster,
  update_admin_active_inactive_vehiclemaster,
  get_user_application_allvehicleMaster,
  get_user_application_single_carmaster,
  FilterByEntBugFueltransbodysit,
  multiple_delete_admin_vehiclemaster,
  get_user_application_allvariant,
  get_user_application_allsimilarcar_by_vehicleId,
  get_user_app_single_popularcompaircar
};
