'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleTagController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleTagDbHandler = dbService.VehicleTag;
const vehiclePriceingDbHandler = dbService.VehiclePriceing;
const subVehicleMasterDbHandler = dbService.SubVehicleTag;
const userDbHandler = dbService.User;
const ratingDbHandler = dbService.Rating;
const stateDbHandler = dbService.State;
const vehicleFeatureDbHandler = dbService.VehicleFeature;
const { ObjectId } = require("mongodb");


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
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVehicleTagOnlyDelete = (item) => {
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

  add_admin_vehicleTag: async (req, res) => {


    try {
      let responseData = {};
      const { brandmodels, tag_name, slug, short_code } = req.body;

      const newvehicleTag = {
        brandmodels,
        tag_name,
        slug,
        short_code
      };

      const data = await vehicleTagDbHandler.createvehicleTag(newvehicleTag);
      if (!data) {
        responseData.msg = "Some error";
        return responseHelper.error(res, responseData);
      }

      log.info('VehicleTag created in the database collection', data);
      responseData.msg = "VehicleTag created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to create vehicleTag:', error);
      return responseHelper.error(res, { msg: 'Failed to create vehicleTag' });
    }
  },

  get_admin_allvehicleTag: async (req, res) => {
    try {
      let responseData = {};
      const { tag_name } = req.body;
      let query = { deletestatus: false };

      if (tag_name) {
        query.tag_name = tag_name;
      }

      const vehicleTagraw = await vehicleTagDbHandler.getvehicleTagDetailsByQuery(query);


      // const isValidVehicleTag = (item) => {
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


      const vehicleTags = vehicleTagraw.filter(isValidVehicleTagActiveDelete);

      if (vehicleTags.length === 0) {
        responseData.msg = "No such vehicleTag exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleTags;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to fetch vehicle tag data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle tag data.' });
    }
  },
  get_admin_all_active_vehicleTag: async (req, res) => {
    try {
      let responseData = {};
      const { tag_name } = req.body;
      let query = { activestatus: true, deletestatus: false };

      if (tag_name) {
        query.tag_name = tag_name;
      }

      const vehicleTagraw = await vehicleTagDbHandler.getvehicleTagDetailsByQuery(query);

      const vehicleTags = vehicleTagraw.filter(isValidVehicleTagActiveDelete);

      if (vehicleTags.length === 0) {
        responseData.msg = "No such vehicleTag exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleTags;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to fetch vehicle tag data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle tag data.' });
    }
  },

  get_admin_single_vehicleTag: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleTag = await vehicleTagDbHandler.getvehicleTagDetailsById(_id);
      if (!vehicleTag) {
        responseData.msg = "No such vehicleTag exists";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleTag;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to fetch vehicleTag by ID:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleTag' });
    }
  },

  delete_admin_vehicleTag: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleTag = await vehicleTagDbHandler.updatevehicleTagDetailsById(_id, { deletestatus: true });

      if (!vehicleTag) {
        responseData.msg = "No such vehicleTag exists";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "VehicleTag deleted successfully.";
      responseData.data = vehicleTag;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to delete vehicleTag:', error);
      return responseHelper.error(res, { msg: 'Failed to delete vehicleTag' });
    }
  },

  update_admin_vehicleTag: async (req, res) => {
    try {
      log.info('Received request to update vehicleTag:', req.body);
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

      const updatevehicleTag = {
        brandmodels,
        tag_name,
        slug,
        short_code
      };

      const data = await vehicleTagDbHandler.updatevehicleTagDetailsById(_id, updatevehicleTag);
      if (!data) {
        responseData.msg = "VehicleTag does not exist";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "VehicleTag updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to update vehicleTag:', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicleTag' });
    }
  },

  get_user_application_allvehicleTag_bytagname: async (req, res) => {
    try {
      let responseData = {};
      const { tag_name } = req.body;
      const page = parseInt(req.body.page_number) || 1;
      const pageLimit = parseInt(req.body.limit) || 10;
      const skip = (page - 1) * pageLimit;




      let StateID; // declare once

 if (req.body.web_state_name) {
        const stateFromWeb = await stateDbHandler.getstateDetailsByQuery({
          state_name:req.body.web_state_name,
          deletestatus: false,
          activestatus: true
        });
       const ProfileStateID = stateFromWeb[0]?.toString();
             if (ProfileStateID) {
        StateID = ProfileStateID;
      } else {
        const rawStates = await stateDbHandler.getstateDetailsByQuery({
          deletestatus: false,
          activestatus: true
        });
        StateID = rawStates[0]?.toString();
      };

    } else {
      const profileId = req.user.sub;
      const getProfile = await userDbHandler.getUserDetailsById(profileId);
      const ProfileStateID = getProfile?.address?.state_id?.toString();
      if (ProfileStateID) {
        StateID = ProfileStateID;
      } else {
        const rawStates = await stateDbHandler.getstateDetailsByQuery({
          deletestatus: false,
          activestatus: true
        });
        StateID = rawStates[0]?.toString();
      };
    }



      let query = { activestatus: true, deletestatus: false };
      if (tag_name) {
        query.tag_name = tag_name;
      }

      const vehicleTagraw = await vehicleTagDbHandler.getvehicleTagDetailsByQuery(query);
      const validTags = vehicleTagraw.filter(isValidVehicleTagActiveDelete);

      let allModels = [];

      for (const tag of validTags) {
        for (const bm of tag.brandmodels || []) {
          if (!bm?.brand_id || bm.brand_id.deletestatus || bm.brand_id.activestatus === false) continue;

          const validModels = (bm.models || []).filter(model =>
            model?.deletestatus === false &&
            model?.activestatus !== false &&
            model?.brand_id?.deletestatus === false &&
            model?.brand_id?.activestatus !== false &&
            model?.body_type_id?.deletestatus === false &&
            model?.body_type_id?.activestatus !== false &&
            (!model.similar_model || model.similar_model.every(sim =>
              sim?.deletestatus === false &&
              sim?.activestatus !== false &&
              sim?.brand_id?.deletestatus === false &&
              sim?.brand_id?.activestatus !== false &&
              sim?.body_type_id?.deletestatus === false &&
              sim?.body_type_id?.activestatus !== false
            )) &&
            (!model.compair_model || model.compair_model.every(comp =>
              comp?.deletestatus === false &&
              comp?.activestatus !== false &&
              comp?.brand_id?.deletestatus === false &&
              comp?.brand_id?.activestatus !== false &&
              comp?.body_type_id?.deletestatus === false &&
              comp?.body_type_id?.activestatus !== false
            ))
          );

          allModels.push(...validModels);
        }
      }

      // Remove duplicates
      const seen = new Set();
      allModels = allModels.filter(model => {
        const idStr = model._id?.toString();
        if (!idStr || seen.has(idStr)) return false;
        seen.add(idStr);
        return true;
      });

      // Pricing data
      const priceQuery = { deletestatus: false, activestatus: true };
      const pricingdata = await vehiclePriceingDbHandler.getvehiclePriceingDetailsByQuery(priceQuery, {}, { index_number: 1 });
      const validPricingget = pricingdata.filter(isValidPricingActiveDelete);
      if (!validPricingget.length) {
        responseData.msg = "No valid vehicle master data available.";
        return responseHelper.error(res, responseData);
      }

      // Prepare pricing map for lowest state price
      const pricingMap = {};
      for (const entry of validPricingget) {

        const matchedState = entry.states.find(
          state => state.state_id?.toString() === StateID
        );
        if (!matchedState) continue;

        const vehicle = entry.vehicle_id;
        const vehicleId = vehicle?._id?.toString();
        const csdPrice = parseFloat(matchedState?.csd_base_price || "Infinity");

        if (!vehicleId) continue;

        if (
          !pricingMap[vehicleId] ||
          csdPrice < parseFloat(pricingMap[vehicleId].stateData?.csd_base_price || "Infinity")
        ) {
          pricingMap[vehicleId] = {
            stateData: matchedState,
            vehicle,
          };
        }
      }


      const enrichedVehicles = await Promise.all(


        allModels.map(async (model) => {
          const modelId = model._id?.toString();
          const priceEntry = pricingMap?.[modelId] || null;

          // ✅ SubVehicle
          const subvehicleData = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery({
            vehicle_id: model._id,
            brand_id: model.brand_id._id,
          });

          const validSubVehicles = subvehicleData.filter(isValidSubVehicleActiveDelete);
          const subVehicleId = validSubVehicles?.[0]?.sub_vehicle_id?._id || null;

          // ✅ Features
          const getFilteredFeatures = async (query) => {
            const raw = await vehicleFeatureDbHandler.getvehicleFeatureDetailsByQuery(query);
            return raw.filter(isValidVehicleFeatureActiveDelete)?.[0]?.features || [];
          };

          const modelFeatures = await getFilteredFeatures({
            deletestatus: false,
            activestatus: true,
            vehicle_id: model._id,
            sub_vehicle_id: null,
            variant_id: null,
          });

          const submodelFeatures = await getFilteredFeatures({
            deletestatus: false,
            activestatus: true,
            vehicle_id: model._id,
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

          // ✅ Always return full model, even if price is null
        return {
             ...(model.toObject ? model.toObject() : model),
            price: priceEntry?.stateData || null,
            webFeaturesDetails: features || [],
            webSubModelDetails: validSubVehicles || [],

          };
        })

      );

      // Filter nulls
      const filteredLowestCSDdata = enrichedVehicles.filter(Boolean);
      const totalCount = filteredLowestCSDdata.length;

      if (!totalCount) {
        responseData.msg = "No valid vehicleMaster data found.";
        return responseHelper.error(res, responseData);
      }

      const paginatedVehicles = filteredLowestCSDdata.slice(skip, skip + pageLimit);

      const reviewAvgRatingData = await Promise.all(
        paginatedVehicles.map(async (modelWrapper) => {
          const vehicleId = modelWrapper._id.toString();
          const ratingQuery = {
            vehicle_id: vehicleId,
            activestatus: true,
            deletestatus: false,
          };

          const ratingRaw = await ratingDbHandler.getratingDetailsByQuery(ratingQuery);
          const ratings = ratingRaw.filter(isValidRatingActiveDelete);

          const totalReview = ratings.length;
          const totalRatingSum = ratings.reduce((sum, rating) => sum + (rating.rating || 0), 0);
          const averageRating = totalReview > 0 ? (totalRatingSum / totalReview).toFixed(1) : 0;

          return {
            ...modelWrapper,
            review: totalReview,
            rating: parseFloat(averageRating),
            emi: 0, // Update this when EMI is calculated
          };
        })
      );

      responseData.msg = "Data fetched successfully.";
      responseData.data = {
        tag_model: reviewAvgRatingData
      };
      responseData.pagination = {
        totalCount,
        page,
        limit: pageLimit,
        totalPages: Math.ceil(totalCount / pageLimit)
      };
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Failed to fetch user-side vehicle tags:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle tag data.' });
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

      const data = await vehicleTagDbHandler.updatevehicleTagDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "vehicleTag not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('vehicleTag updated in the database collection', data);
      responseData.msg = "vehicleTag updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update vehicleTag with error::', error);
      responseData.msg = 'failed to update vehicleTag';
      return responseHelper.error(res, responseData);
    }
  }
};
