
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminenquiryController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const enquiryDbHandler = dbService.Enquiry;
const likeunlikeDbHandler = dbService.LikeUnlike;
const { ObjectId } = require("mongodb");


const isValidEnquiryActiveDelete = (item) => {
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


  const user = item.enquiry_user_id ?? null;
  const vehicle = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;
  const city = item.city_id ?? null;

  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidRef(city)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidVariant(variant)) return false;


  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidEnquiryOnlyDelete = (item) => {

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


  const user = item.enquiry_user_id ?? null;
  const vehicle = item.vehicle_id ?? null;
  const variant = item.variant_id ?? null;
  const city = item.city_id ?? null;

  // Final validation
  if (!isValidRef(user)) return false;
  if (!isValidRef(city)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidVariant(variant)) return false;


  return true;
};

module.exports = {

  add_admin_enquiry: async (req, res) => {
    try {
      let responseData = {};
      const { vehicle_id, variant_id, enquiry_user_id, city_id, name, contact } = req.body;

      const newenquiry = {
        vehicle_id,
        enquiry_user_id,
        city_id,
        name,
        contact
      };
          if (variant_id) {
        newenquiry.variant_id = variant_id;
      }
      const data = await enquiryDbHandler.createenquiry(newenquiry);
      if (!data) {
        responseData.msg = "Some error occurred while saving.";
        return responseHelper.error(res, responseData);
      }

      log.info("enquiry created in the database collection", data);
      responseData.msg = "Vehicle enquiry created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error("Failed to create enquiry with error:", error);
      return responseHelper.error(res, { msg: "Failed to create enquiry." });
    }
  }
  ,

  get_admin_allenquiry: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;
      const query = { deletestatus: false };

      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.enquiry_user_id) query.enquiry_user_id = dataid.enquiry_user_id;
      if (dataid.variant_id) query.variant_id = dataid.variant_id;
      if (dataid.city_id) query.city_id = dataid.city_id;

      const enquiryRaw = await enquiryDbHandler.getenquiryDetailsByQuery(
        query
      );
      const enquiry = enquiryRaw.filter(isValidEnquiryActiveDelete);

      if (enquiry.length === 0) {
        responseData.msg = "No such enquiry exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = enquiry;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle enquiry data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle enquiry data." });
    }
  }
  ,
  get_admin_all_active_enquiry: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.body;
      const query = { activestatus: true, deletestatus: false };

      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.enquiry_user_id) query.enquiry_user_id = dataid.enquiry_user_id;
      if (dataid.variant_id) query.variant_id = dataid.variant_id;
      if (dataid.city_id) query.city_id = dataid.city_id;

      const enquiryRaw = await enquiryDbHandler.getenquiryDetailsByQuery(query);
      const enquiry = enquiryRaw.filter(isValidEnquiryActiveDelete);

      if (enquiry.length === 0) {
        responseData.msg = "No such enquiry exists.";
        return responseHelper.error(res, responseData);
      }


      responseData.msg = "Data fetched successfully.";
      responseData.data = enquiry;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to fetch vehicle enquiry data:", error);
      return responseHelper.error(res, { msg: "Failed to fetch vehicle enquiry data." });
    }
  },

  delete_admin_enquiry: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const enquiry = await enquiryDbHandler.updateenquiryDetailsById(_id, { deletestatus: true });
      if (!enquiry) {
        responseData.msg = "No Such enquiry exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Deleted Successfully.";
      responseData.data = enquiry;
      return responseHelper.success(res, responseData);



    } catch (error) {
      log.error('failed to Deleted  enquiry data with error::', error);
      responseData.msg = 'failed to Delete enquiry data'
      return responseHelper.error(res, responseData);
    }
  },

  update_admin_enquiry: async (req, res) => {
    try {
      log.info('Recieved request for add enquiry:', req.body);
      let responseData = {};
      const _id = req.body._id
      const { vehicle_id, variant_id, enquiry_user_id, city_id, name, contact } = req.body;

      const updateenquiry = {
        vehicle_id,
        enquiry_user_id,
        city_id,
        name,
        contact
      }

     if (variant_id) {
        updateenquiry.variant_id = variant_id;
      }
      const data = await enquiryDbHandler.updateenquiryDetailsById(_id, updateenquiry);
      if (!data) {
        responseData.msg = "vehicle Price not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('enquiry updated in the database collection', data);
      responseData.msg = "vehicle Price updated Successfully.";
      return responseHelper.success(res, responseData);


    } catch (error) {
      log.error('failed to update enquiry with error::', error);
      responseData.msg = 'failed to update enquiry';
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

      const data = await enquiryDbHandler.updateenquiryDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "enquiry not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('enquiry updated in the database collection', data);
      responseData.msg = "enquiry updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update enquiry with error::', error);
      responseData.msg = 'failed to update enquiry';
      return responseHelper.error(res, responseData);
    }
  },

};