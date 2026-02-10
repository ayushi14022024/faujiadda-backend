'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminPopularCompareCarController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const PopularCompareCarDbHandler = dbService.PopularCompareCar;
const vehiclePriceingDbHandler = dbService.VehiclePriceing;
const subVehicleMasterDbHandler = dbService.SubVehicleTag;
const vehicleFeatureDbHandler = dbService.VehicleFeature;
const userDbHandler = dbService.User;
const ratingDbHandler = dbService.Rating;
const stateDbHandler = dbService.State;
const { ObjectId } = require("mongodb");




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
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidPopularCompairCarOnlyDelete = (item) => {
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


module.exports = {
  add_admin_PopularCompareCar: async (req, res) => {
    try {
      const { car1_details, car2_details } = req.body;
      if (!car1_details || !car2_details) {
        return responseHelper.error(res, { msg: "Missing car details." });
      }

      const newData = { car1_details, car2_details };
      const data = await PopularCompareCarDbHandler.createPopularCompareCar(newData);

      if (!data) {
        return responseHelper.error(res, { msg: "Error saving data." });
      }

      log.info("PopularCompareCar created", data);
      return responseHelper.success(res, { msg: "Data created successfully." });
    } catch (error) {
      log.error("Error creating PopularCompareCar:", error);
      return responseHelper.error(res, { msg: "Error creating data." });
    }
  },

  get_admin_allPopularCompareCar: async (req, res) => {
    try {
      const query = { deletestatus: false };
      const raw = await PopularCompareCarDbHandler.getPopularCompareCarDetailsByQuery(query);
      const filtered = raw.filter(isValidPopularCompairCarActiveDelete);

      if (!filtered.length) {
        return responseHelper.error(res, { msg: "No valid compare car data found." });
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

  get_admin_all_active_PopularCompareCar: async (req, res) => {
    try {
      const query = { activestatus: true, deletestatus: false };
      const raw = await PopularCompareCarDbHandler.getPopularCompareCarDetailsByQuery(query);
      const filtered = raw.filter(isValidPopularCompairCarActiveDelete);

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

  get_admin_ids_for_edit_PopularCompareCar: async (req, res) => {
    try {
      let _ids = req.query.ids;
      if (!_ids) return responseHelper.error(res, { msg: "Please provide IDs." });
      if (!Array.isArray(_ids)) _ids = [_ids];

      const query = {
        _id: { $in: _ids },
        activestatus: true,
        deletestatus: false,
      };

      const raw = await PopularCompareCarDbHandler.getPopularCompareCarDetailsByQuery(query);
      const filtered = raw.filter(isValidPopularCompairCarActiveDelete);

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

  delete_admin_PopularCompareCar: async (req, res) => {
    try {
      const _id = req.params._id;
      const result = await PopularCompareCarDbHandler.updatePopularCompareCarDetailsById(_id, {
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

  update_admin_PopularCompareCar: async (req, res) => {
    try {
      const { _id, car1_details, car2_details } = req.body;
      if (!_id || !car1_details || !car2_details) {
        return responseHelper.error(res, { msg: "Missing required fields." });
      }

      const updateObj = { car1_details, car2_details };
      const updated = await PopularCompareCarDbHandler.updatePopularCompareCarDetailsById(_id, updateObj);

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
      const updated = await PopularCompareCarDbHandler.updatePopularCompareCarDetailsById(_id, {
        activestatus,
      });

      if (!updated) {
        return responseHelper.error(res, { msg: "PopularCompareCar not found." });
      }

      log.info("PopularCompareCar status updated:", updated);
      return responseHelper.success(res, { msg: "Status updated successfully." });
    } catch (error) {
      log.error("Status update error:", error);
      return responseHelper.error(res, { msg: "Failed to update status." });
    }
  },

  get_user_application_all_active_PopularCompareCar: async (req, res) => {
    try {
      let responseData = {};
      const page = parseInt(req.body.page_number) || 1;
      const limit = parseInt(req.body.limit) || 10;
      const skip = (page - 1) * limit;

      const query = { activestatus: true, deletestatus: false };

      const raw = await PopularCompareCarDbHandler.getPopularCompairDetailsLimitPageByQuery(query);
      const filtered = raw.filter(isValidPopularCompairCarActiveDelete);

      const priceQuery = { deletestatus: false, activestatus: true };
      const pricingdata = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(priceQuery, {}, { index_number: 1 });
      const validPricingget = pricingdata.filter(isValidPricingActiveDelete);

      if (validPricingget.length === 0) {
        responseData.msg = "No valid vehicle master data available.";
        return responseHelper.error(res, responseData);
      }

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

      const refinedResultdata = validPricingget.map(entry => {
        const matchedState = entry.states.find(
          state => state.state_id.toString() === StateID.toString()
        );
        return matchedState ? { vehicle_id: entry.vehicle_id, price: matchedState } : null;
      }).filter(item => item !== null);

      const updateCarDetailsWithState = async (carDetails) => {
        const vehicleId = carDetails.vehicle_id?._id?.toString();
        const vehicleName = carDetails.vehicle_id?.vehicle_name;
        const matches = refinedResultdata.filter(ref => ref.vehicle_id?.vehicle_name === vehicleName);

        let state_id = null;
        if (matches.length > 0) {
          const minPriceItem = matches.reduce((min, current) => {
            const currentPrice = parseFloat(current.price?.csd_base_price || "0");
            const minPrice = parseFloat(min.price?.csd_base_price || "0");
            return currentPrice < minPrice ? current : min;
          });
          state_id = minPriceItem.price || null;
        }

        // Fetch subModel
        const subvehicleData = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery({
          vehicle_id: carDetails.vehicle_id._id,
          brand_id: carDetails.brand_id._id,
        });
        const validSubVehicles = subvehicleData.filter(isValidSubVehicleActiveDelete);

        // Fetch features
        const getFilteredFeatures = async (query) => {
          const raw = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(query);
          return raw.filter(isValidVehicleFeatureActiveDelete)?.[0]?.features || [];
        };

        const subVehicleId = validSubVehicles?.[0]?.sub_vehicle_id?._id || null;

        const modelFeatures = await getFilteredFeatures({
          deletestatus: false,
          activestatus: true,
          vehicle_id: carDetails.vehicle_id._id,
          sub_vehicle_id: null,
          variant_id: null,
        });

        const submodelFeatures = await getFilteredFeatures({
          deletestatus: false,
          activestatus: true,
          vehicle_id: carDetails.vehicle_id._id,
          sub_vehicle_id: subVehicleId,
          variant_id: null,
        });

        const allFeatures = [...modelFeatures, ...submodelFeatures];
        const webFeaturesDetails = allFeatures.map(f => ({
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
          ...carDetails,
          state_id,
          webSubModelDetails: validSubVehicles || [],
          webFeaturesDetails: webFeaturesDetails || [],
        };
      };

      const updatedFiltered = await Promise.all(filtered.map(async (item) => ({
        ...item,
        car1_details: await updateCarDetailsWithState(item.car1_details),
        car2_details: await updateCarDetailsWithState(item.car2_details),
      })));

      const totalCount = updatedFiltered.length;
      const paginated = updatedFiltered.slice(skip, skip + limit);

      if (!paginated.length) {
        return responseHelper.error(res, { msg: "No valid active data found." });
      }

      const transformed = await Promise.all(paginated.map(async (item) => {
        const getRatingInfo = async (vehicleId) => {
          const ratingRaw = await ratingDbHandler.getratingDetailsByQuery({
            vehicle_id: vehicleId,
            activestatus: true,
            deletestatus: false,
          });
          const ratings = ratingRaw.filter(isValidRatingActiveDelete);
          const totalReview = ratings.length;
          const totalRating = ratings.reduce((sum, r) => sum + (r.rating || 0), 0);
          const averageRating = totalReview > 0 ? parseFloat((totalRating / totalReview).toFixed(1)) : 0;
          return { totalReview, averageRating };
        };

        const car1VehicleId = item.car1_details.vehicle_id?._id;
        const car2VehicleId = item.car2_details.vehicle_id?._id;

        const car1RatingData = await getRatingInfo(car1VehicleId);
        const car2RatingData = await getRatingInfo(car2VehicleId);

        return {
          // _id: item._id,
          car1_details: {
              ...item.car1_details.vehicle_id,
              price: item.car1_details.state_id,
              webSubModelDetails: item.car1_details.webSubModelDetails,
              webFeaturesDetails: item.car1_details.webFeaturesDetails,
              review: car1RatingData.totalReview,
            rating: car1RatingData.averageRating,
            emi: 0,
           
          },
          car2_details: {
           ...item.car2_details.vehicle_id,
              price: item.car2_details.state_id,
              webSubModelDetails: item.car2_details.webSubModelDetails,
              webFeaturesDetails: item.car2_details.webFeaturesDetails,
               review: car2RatingData.totalReview,
            rating: car2RatingData.averageRating,
            emi: 0,
          },
        };
      }));

      return responseHelper.success(res, {
        msg: "Data fetched successfully.",
        data: transformed,
        pagination: {
          total_count: totalCount,
          page_number: page,
          limit: limit,
          total_pages: Math.ceil(totalCount / limit)
        }
      });

    } catch (error) {
      log.error("Active fetch error:", error);
      return responseHelper.error(res, { msg: "Fetch error." });
    }
  }


};
