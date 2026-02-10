'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminbrandFaqController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const brandFaqDbHandler = dbService.BrandFaq;
const { ObjectId } = require("mongodb");

const isValidVehicleBrandActiveDelete = (item) => {
  const brand = item.brand_id || {};

  const isValidReference = (ref) => {
    if (!ref) return true;

    if (typeof ref === 'string' || ref instanceof ObjectId) {
      return true;
    }
    return ref.deletestatus === false && ref.activestatus === true;
  };

  if (!isValidReference(brand)) {
    return false;
  }

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVehicleBrandOnlyDelete = (item) => {
  const brand = item.brand_id || {};

  const isValidReference = (ref) => {
    if (!ref) return true;

    if (typeof ref === 'string' || ref instanceof ObjectId) {
      return true;
    }
    return ref.deletestatus === false;
  };

  if (!isValidReference(brand)) {
    return false;
  }

  return true;
};


module.exports = {
  add_admin_brandFaq: async (req, res) => {
    try {
      let responseData = {};
      const { brand_id, question, answer } = req.body;
      const newbrandFaq = { brand_id, question, answer };

      const query = {
        deletestatus: false,
        brand_id,
        question,
      };

      const existing = await brandFaqDbHandler.getbrandFaqDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Qustion already exists for the selected brand for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const vehicleBrandActiveDeleteFiltered = existing.filter(isValidVehicleBrandActiveDelete);

      if (vehicleBrandActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Qustion already exists for the selected brand.";
        return responseHelper.error(res, responseData);
      }

      const vehicleBrandDeleteFiltered = existing.filter(isValidVehicleBrandOnlyDelete);
      if (vehicleBrandDeleteFiltered.length > 0) {
        responseData.msg = "This Qustion already exists for the selected brand for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const data = await brandFaqDbHandler.createbrandFaq(newbrandFaq);
      if (!data) {
        responseData.msg = "Some error";
        return responseHelper.error(res, responseData);
      }

      log.info('brandFaq created in the database collection', data);
      responseData.msg = "brandFaq created Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to create brandFaq with error::', error);
      return responseHelper.error(res, { msg: 'failed to create brandFaq' });
    }
  },

  update_admin_brandFaq: async (req, res) => {
    try {
      log.info('Recieved request for update brandFaq:', req.body);
      let responseData = {};
      const _id = req.body._id;
      const { brand_id, question, answer } = req.body;

      const updatebrandFaq = { brand_id, question, answer };

      const query = {
        deletestatus: false,
        brand_id,
        question,
        _id: { $ne: _id }
      };

      const existing = await brandFaqDbHandler.getbrandFaqDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Qustion already exists for the selected brand for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const vehicleBrandActiveDeleteFiltered = existing.filter(isValidVehicleBrandActiveDelete);

      if (vehicleBrandActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Qustion already exists for the selected brand.";
        return responseHelper.error(res, responseData);
      }

      const vehicleBrandDeleteFiltered = existing.filter(isValidVehicleBrandOnlyDelete);
      if (vehicleBrandDeleteFiltered.length > 0) {
        responseData.msg = "This Qustion already exists for the selected brand for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const data = await brandFaqDbHandler.updatebrandFaqDetailsById(_id, updatebrandFaq);
      if (!data) {
        return responseHelper.error(res, { msg: "brandFaq not Exist" });
      }

      log.info('brandFaq updated in the database collection', data);
      return responseHelper.success(res, { msg: "brandFaq updated Successfully." });
    } catch (error) {
      log.error('failed to update brandFaq with error::', error);
      return responseHelper.error(res, { msg: 'failed to update brandFaq' });
    }
  },

  get_admin_allbrandFaq: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false };
      const { brand_id } = req.query;

      if (brand_id) {
        query.brand_id = brand_id;
      }

      const brandFaqList = await brandFaqDbHandler.getbrandFaqDetailsByQuery(query);
      const filteredFaqs = brandFaqList.filter(isValidVehicleBrandActiveDelete);

      if (filteredFaqs.length === 0) {
        return responseHelper.error(res, { msg: "No such brandFaq exists" });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = filteredFaqs;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch brandFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch brandFaq data' });
    }
  },

  get_admin_all_active_brandFaq: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false, activestatus: true };
      const { brand_id } = req.query;

      if (brand_id) {
        query.brand_id = brand_id;
      }

      const brandFaqList = await brandFaqDbHandler.getbrandFaqDetailsByQuery(query);
      const filteredFaqs = brandFaqList.filter(isValidVehicleBrandActiveDelete);

      if (filteredFaqs.length === 0) {
        return responseHelper.error(res, { msg: "No such brandFaq exists" });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = filteredFaqs;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch brandFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch brandFaq data' });
    }
  },

  get_user_application_allbrandFaq: async (req, res) => {
    try {
      let responseData = {};
      const page = parseInt(req.body.page_number) || 1;
      const limit = parseInt(req.body.limit) || 10;
      const skip = (page - 1) * limit;

      const query = { activestatus: true, deletestatus: false };
      if (req.body.brand_id) {
        query.brand_id = req.body.brand_id;
      }

      // Step 1: Fetch all matching brandFaqs (without pagination)
      const allFaqs = await brandFaqDbHandler.getbrandFaqDetailsByQuery(query);

      // Step 2: Validate
      const validFaqs = allFaqs.filter(isValidVehicleBrandActiveDelete);

      // Step 3: Pagination AFTER validation
      const totalCount = validFaqs.length;
      const paginatedFaqs = validFaqs.slice(skip, skip + limit);

      if (!paginatedFaqs.length) {
        return responseHelper.error(res, { msg: "No vehicle FAQ found." });
      }

      // Step 4: Prepare response
      responseData.msg = "Data fetched successfully.";
      responseData.totalRecords = totalCount;
      responseData.currentPage = page;
      responseData.totalPages = Math.ceil(totalCount / limit);
      responseData.data = paginatedFaqs;

      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch brandFaq data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch brandFaq data' });
    }
  },

  get_admin_single_brandFaq: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const brandFaq = await brandFaqDbHandler.getbrandFaqDetailsById(_id);


      responseData.msg = "Data Fetched Successfully.";
      responseData.data = brandFaq;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to fetch  brandFaq data with error::', error);
      return responseHelper.error(res, { msg: 'failed to fetch brandFaq data' });
    }
  },

  delete_admin_brandFaq: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const brandFaq = await brandFaqDbHandler.updatebrandFaqDetailsById(_id, { deletestatus: true });

      if (!brandFaq) {
        return responseHelper.error(res, { msg: "No Such brandFaq exists" });
      }

      responseData.msg = "Data Deleted Successfully.";
      responseData.data = brandFaq;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to Deleted brandFaq data with error::', error);
      return responseHelper.error(res, { msg: 'failed to Delete brandFaq data' });
    }
  },

  multiple_delete_admin_brandfaq: async (req, res) => {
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

      const multipledelete = await brandFaqDbHandler.updatebrandFaqByQuery(deleteQuery, updateObj);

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
  }

  ,

  update_admin_active_inactive_brandFaq: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.body._id;
      const updatebrandFaq = { activestatus: req.body.activestatus };

      const data = await brandFaqDbHandler.updatebrandFaqDetailsById(_id, updatebrandFaq);
      if (!data) {
        return responseHelper.error(res, { msg: "brandFaq not Exist" });
      }

      log.info('brandFaq status updated in the database collection', data);
      return responseHelper.success(res, { msg: "Brand FAQ updated Successfully." });
    } catch (error) {
      log.error('failed to update brandFaq status with error::', error);
      return responseHelper.error(res, { msg: 'failed to update brandFaq' });
    }
  }
};
