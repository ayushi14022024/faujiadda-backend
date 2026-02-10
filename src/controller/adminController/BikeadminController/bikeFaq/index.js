'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeFaqController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeFaqDbHandler = dbService.BikeFaq;
const { ObjectId } = require("mongodb");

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
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isValidBikeFaqOnlyDelete = (item) => {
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

module.exports = {
  add_admin_BikeFaq: async (req, res) => {
    try {
      let responseData = {};
      const { vehicle_id, brand_id, question, answer } = req.body;

      const query = {
        vehicle_id,
        brand_id,
        question,
        deletestatus: false
      };

      const existing = await BikeFaqDbHandler.getBikeFaqDetailsByQuery(query);
     const MyInactiveiltered = existing.filter(isValidMyInactive);
                                  if(MyInactiveiltered.length>0){
                                            responseData.msg = "This Question  already exists for inactive record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                             const BikefaqActiveDeleteFiltered = existing.filter(isValidBikeFaqActiveDelete);
                                        
                                            if (BikefaqActiveDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
                                          const BikefaqDeleteFiltered = existing.filter(isValidBikeFaqOnlyDelete);
                                          if (BikefaqDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists  for inactive reference record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
      const data = await BikeFaqDbHandler.createBikeFaq({ vehicle_id, brand_id, question, answer });
      if (!data) {
        responseData.msg = 'Failed to create Bike FAQ';
        return responseHelper.error(res, responseData);
      }

      log.info('BikeFaq created', data);
      responseData.msg = 'Bike FAQ created successfully';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to create BikeFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to create BikeFaq' });
    }
  },

  update_admin_BikeFaq: async (req, res) => {
    try {
      log.info('Received request to update BikeFaq:', req.body);
      let responseData = {};
      const { _id, vehicle_id, brand_id, question, answer } = req.body;

      const query = {
        vehicle_id,
        brand_id,
        question,
        deletestatus: false,
           _id: { $ne: _id }
      };

      const existing = await BikeFaqDbHandler.getBikeFaqDetailsByQuery(query);
     const MyInactiveiltered = existing.filter(isValidMyInactive);
                                  if(MyInactiveiltered.length>0){
                                            responseData.msg = "This Question  already exists for inactive record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                             const BikefaqActiveDeleteFiltered = existing.filter(isValidBikeFaqActiveDelete);
                                        
                                            if (BikefaqActiveDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
                                          const BikefaqDeleteFiltered = existing.filter(isValidBikeFaqOnlyDelete);
                                          if (BikefaqDeleteFiltered.length > 0) {
                                              responseData.msg = "This Question already exists  for inactive reference record.";
                                              return responseHelper.error(res, responseData);
                                            }
      const data = await BikeFaqDbHandler.updateBikeFaqDetailsById(_id, {
        vehicle_id,
        brand_id,
        question,
        answer
      });

      if (!data) {
        responseData.msg = 'Bike FAQ not found';
        return responseHelper.error(res, responseData);
      }

      log.info('BikeFaq updated', data);
      responseData.msg = 'Bike FAQ updated successfully';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to update BikeFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to update BikeFaq' });
    }
  },

  get_admin_allBikeFaq: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false };
      const { vehicle_id, brand_id } = req.query;

      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const BikeFaq = await BikeFaqDbHandler.getBikeFaqDetailsByQuery(query);
      const BikeFaqdata = BikeFaq.filter(isValidBikeFaqActiveDelete);

      if (BikeFaqdata.length === 0) {
        responseData.msg = 'No Bike FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data fetched successfully';
      responseData.data = BikeFaqdata;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch BikeFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeFaq data' });
    }
  },

  get_admin_all_active_BikeFaq: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false, activestatus: true };
      const { vehicle_id, brand_id } = req.query;

      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const BikeFaq = await BikeFaqDbHandler.getBikeFaqDetailsByQuery(query);
      const BikeFaqdata = BikeFaq.filter(isValidBikeFaqActiveDelete);

      if (BikeFaqdata.length === 0) {
        responseData.msg = 'No Bike FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data fetched successfully';
      responseData.data = BikeFaqdata;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch BikeFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeFaq data' });
    }
  },

get_user_application_allBikeFaq: async (req, res) => {
  try {
    let responseData = {};
    const page = parseInt(req.body.page_number) || 1;
    const limit = parseInt(req.body.limit) || 10;
    const skip = (page - 1) * limit;
    const { vehicle_id, brand_id } = req.body;

    const query = { deletestatus: false, activestatus: true };
    if (vehicle_id) query.vehicle_id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;

    // Step 1: Fetch ALL matching BikeFaqs
    const allFaqs = await BikeFaqDbHandler.getBikeFaqDetailsByQuery(query);

    // Step 2: Validate each faq
    const validFaqs = allFaqs.filter(isValidBikeFaqActiveDelete);

    // Step 3: Pagination on valid results
    const totalCount = validFaqs.length;
    const paginatedFaqs = validFaqs.slice(skip, skip + limit);

    if (!paginatedFaqs.length) {
      responseData.msg = 'No Bike FAQ found.';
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
    log.error('Failed to fetch BikeFaq data with error::', error);
    return responseHelper.error(res, { msg: 'Failed to fetch BikeFaq data' });
  }
},

  get_admin_single_BikeFaq: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeFaq = await BikeFaqDbHandler.getBikeFaqDetailsById(_id);

      if (!BikeFaq) {
        responseData.msg = 'No Bike FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data fetched successfully';
      responseData.data = BikeFaq;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch BikeFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeFaq data' });
    }
  },

  delete_admin_BikeFaq: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeFaq = await BikeFaqDbHandler.updateBikeFaqDetailsById(_id, { deletestatus: true });

      if (!BikeFaq) {
        responseData.msg = 'No Bike FAQ found.';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Bike FAQ deleted successfully';
      responseData.data = BikeFaq;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to delete BikeFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to delete BikeFaq' });
    }
  },
 multiple_delete_admin_Bikefaq: async (req, res) => {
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
  
      const multipledelete = await BikeFaqDbHandler.updateBikeFaqByQuery(deleteQuery, updateObj);
  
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
  },
  update_admin_active_inactive: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.body._id;

      const data = await BikeFaqDbHandler.updateBikeFaqDetailsById(_id, {
        activestatus: req.body.activestatus
      });

      if (!data) {
        responseData.msg = 'Bike FAQ not found';
        return responseHelper.error(res, responseData);
      }

      log.info('BikeFaq updated', data);
      responseData.msg = 'Bike FAQ status updated successfully';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to update BikeFaq with error::', error);
      return responseHelper.error(res, { msg: 'Failed to update BikeFaq' });
    }
  }
};