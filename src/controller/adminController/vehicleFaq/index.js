'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleFaqController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleFaqDbHandler = dbService.VehicleFaq;
const { ObjectId } = require("mongodb");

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
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isValidVehicleFaqOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false ;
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

module.exports = {
  add_admin_vehicleFaq: async (req, res) => {
    try {
      let responseData = {};
      const { vehicle_id, brand_id, question, answer } = req.body;

      const query = {
        vehicle_id,
        brand_id,
        question,
        deletestatus: false
      };

      const existing = await vehicleFaqDbHandler.getvehicleFaqDetailsByQuery(query);
     const MyInactiveiltered = existing.filter(isValidMyInactive);
                                  if(MyInactiveiltered.length>0){
                                            responseData.msg = "This Question  already exists for inactive record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                             const vehiclefaqActiveDeleteFiltered = existing.filter(isValidVehicleFaqActiveDelete);
                                        
                                            if (vehiclefaqActiveDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
                                          const vehiclefaqDeleteFiltered = existing.filter(isValidVehicleFaqOnlyDelete);
                                          if (vehiclefaqDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists  for inactive reference record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
      const data = await vehicleFaqDbHandler.createvehicleFaq({ vehicle_id, brand_id, question, answer });
      if (!data) {
        responseData.msg = 'Failed to create vehicle FAQ';
        return responseHelper.error(res, responseData);
      }

      log.info('vehicleFaq created', data);
      responseData.msg = 'Vehicle FAQ created successfully';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to create vehicleFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to create vehicleFaq' });
    }
  },

  update_admin_vehicleFaq: async (req, res) => {
    try {
      log.info('Received request to update vehicleFaq:', req.body);
      let responseData = {};
      const { _id, vehicle_id, brand_id, question, answer } = req.body;

      const query = {
        vehicle_id,
        brand_id,
        question,
        deletestatus: false,
           _id: { $ne: _id }
      };

      const existing = await vehicleFaqDbHandler.getvehicleFaqDetailsByQuery(query);
     const MyInactiveiltered = existing.filter(isValidMyInactive);
                                  if(MyInactiveiltered.length>0){
                                            responseData.msg = "This Question  already exists for inactive record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                             const vehiclefaqActiveDeleteFiltered = existing.filter(isValidVehicleFaqActiveDelete);
                                        
                                            if (vehiclefaqActiveDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
                                          const vehiclefaqDeleteFiltered = existing.filter(isValidVehicleFaqOnlyDelete);
                                          if (vehiclefaqDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists  for inactive reference record.";
                                              return responseHelper.error(res, responseData);
                                            }
      const data = await vehicleFaqDbHandler.updatevehicleFaqDetailsById(_id, {
        vehicle_id,
        brand_id,
        question,
        answer
      });

      if (!data) {
        responseData.msg = 'Vehicle FAQ not found';
        return responseHelper.error(res, responseData);
      }

      log.info('vehicleFaq updated', data);
      responseData.msg = 'Vehicle FAQ updated successfully';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to update vehicleFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicleFaq' });
    }
  },

  get_admin_allvehicleFaq: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false };
      const { vehicle_id, brand_id } = req.query;

      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const vehicleFaq = await vehicleFaqDbHandler.getvehicleFaqDetailsByQuery(query);
      const vehicleFaqdata = vehicleFaq.filter(isValidVehicleFaqActiveDelete);

      if (vehicleFaqdata.length === 0) {
        responseData.msg = 'No vehicle FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data fetched successfully';
      responseData.data = vehicleFaqdata;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch vehicleFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleFaq data' });
    }
  },

  get_admin_all_active_vehicleFaq: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false, activestatus: true };
      const { vehicle_id, brand_id } = req.query;

      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const vehicleFaq = await vehicleFaqDbHandler.getvehicleFaqDetailsByQuery(query);
      const vehicleFaqdata = vehicleFaq.filter(isValidVehicleFaqActiveDelete);

      if (vehicleFaqdata.length === 0) {
        responseData.msg = 'No vehicle FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data fetched successfully';
      responseData.data = vehicleFaqdata;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch vehicleFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleFaq data' });
    }
  },

get_user_application_allvehicleFaq: async (req, res) => {
  try {
    let responseData = {};
    const page = parseInt(req.body.page_number) || 1;
    const limit = parseInt(req.body.limit) || 10;
    const skip = (page - 1) * limit;
    const { vehicle_id, brand_id } = req.body;

    const query = { deletestatus: false, activestatus: true };
    if (vehicle_id) query.vehicle_id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;

    // Step 1: Fetch ALL matching vehicleFaqs
    const allFaqs = await vehicleFaqDbHandler.getvehicleFaqDetailsByQuery(query);

    // Step 2: Validate each faq
    const validFaqs = allFaqs.filter(isValidVehicleFaqActiveDelete);

    // Step 3: Pagination on valid results
    const totalCount = validFaqs.length;
    const paginatedFaqs = validFaqs.slice(skip, skip + limit);

    if (!paginatedFaqs.length) {
      responseData.msg = 'No vehicle FAQ found.';
      return responseHelper.error(res, responseData);
    }

    // Step 4: Prepare response
    responseData.msg = 'Data fetched successfully';
    responseData.totalRecords = totalCount;
    responseData.currentPage = page;
    responseData.totalPages = Math.ceil(totalCount / limit);
    responseData.data = paginatedFaqs;

    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error('Failed to fetch vehicleFaq data with error::', error);
    return responseHelper.error(res, { msg: 'Failed to fetch vehicleFaq data' });
  }
},


  get_admin_single_vehicleFaq: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleFaq = await vehicleFaqDbHandler.getvehicleFaqDetailsById(_id);

      if (!vehicleFaq) {
        responseData.msg = 'No Car FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data fetched successfully';
      responseData.data = vehicleFaq;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch vehicleFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleFaq data' });
    }
  },

  delete_admin_vehicleFaq: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleFaq = await vehicleFaqDbHandler.updatevehicleFaqDetailsById(_id, { deletestatus: true });

      if (!vehicleFaq) {
        responseData.msg = 'No vehicle FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Vehicle FAQ deleted successfully';
      responseData.data = vehicleFaq;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to delete vehicleFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to delete vehicleFaq' });
    }
  },
 multiple_delete_admin_vehiclefaq: async (req, res) => {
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
  
      const multipledelete = await vehicleFaqDbHandler.updatevehicleFaqByQuery(deleteQuery, updateObj);
  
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
  },
  update_admin_active_inactive: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.body._id;

      const data = await vehicleFaqDbHandler.updatevehicleFaqDetailsById(_id, {
        activestatus: req.body.activestatus
      });

      if (!data) {
        responseData.msg = 'Vehicle FAQ not found';
        return responseHelper.error(res, responseData);
      }

      log.info('vehicleFaq updated', data);
      responseData.msg = 'Vehicle FAQ status updated successfully';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to update vehicleFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicleFaq' });
    }
  }
};