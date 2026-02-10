'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminfirstpartypremiumController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const firstpartypremiumDbHandler = dbService.firstpartypremium;
const { ObjectId } = require("mongodb");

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
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVehicleFirstPartyPremiumOnlyDelete = (item) => {
  const FirstPartyPremium = item.insurancecity_id || {};

  const isValidReference = (ref) => {
    if (!ref) return true;

    if (typeof ref === 'string' || ref instanceof ObjectId) {
      return true;
    }
    return ref.deletestatus === false;
  };

  if (!isValidReference(FirstPartyPremium)) {
    return false;
  }

  return true;
};


module.exports = {
  add_admin_firstpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const { insurancecity_id, first_party_calculated_on ,calculation_type,compulsory_pai_amount, amountGroups  } = req.body;
      const newfirstpartypremium = { insurancecity_id, first_party_calculated_on ,calculation_type,compulsory_pai_amount, amountGroups ,
       price_type: "exshowroom_civil_price"
        };

      const query = {
        deletestatus: false,
        insurancecity_id
      };

      const existing = await firstpartypremiumDbHandler.getfirstpartypremiumDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This First Party Premium already exists for the selected City Group Name for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const vehicleFirstPartyPremiumActiveDeleteFiltered = existing.filter(isValidVehicleFirstPartyPremiumActiveDelete);

      if (vehicleFirstPartyPremiumActiveDeleteFiltered.length > 0) {
        responseData.msg = "This First Party Premium already exists for the selected City Group Name.";
        return responseHelper.error(res, responseData);
      }

      const vehicleFirstPartyPremiumDeleteFiltered = existing.filter(isValidVehicleFirstPartyPremiumOnlyDelete);
      if (vehicleFirstPartyPremiumDeleteFiltered.length > 0) {
        responseData.msg = "This First Party Premium already exists for the selected City Group Name for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const data = await firstpartypremiumDbHandler.createfirstpartypremium(newfirstpartypremium);
      if (!data) {
        responseData.msg = "Some error";
        return responseHelper.error(res, responseData);
      }

      log.info('firstpartypremium created in the database collection', data);
      responseData.msg = "First Party Premium created Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to create firstpartypremium with error::', error);
      return responseHelper.error(res, { msg: 'failed to create First Party Premium' });
    }
  },

  update_admin_firstpartypremium: async (req, res) => {
    try {
      log.info('Recieved request for update firstpartypremium:', req.body);
      let responseData = {};
      const _id = req.body._id;
      const { insurancecity_id, first_party_calculated_on ,calculation_type,compulsory_pai_amount, amountGroups   } = req.body;

      const updatefirstpartypremium = { insurancecity_id, first_party_calculated_on ,calculation_type,compulsory_pai_amount, amountGroups  ,
           price_type: "exshowroom_civil_price"
       };

      const query = {
        deletestatus: false,
        insurancecity_id,
        _id: { $ne: _id }
      };

      const existing = await firstpartypremiumDbHandler.getfirstpartypremiumDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This First Party Premium already exists for the selected City Group Name for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const vehicleFirstPartyPremiumActiveDeleteFiltered = existing.filter(isValidVehicleFirstPartyPremiumActiveDelete);

      if (vehicleFirstPartyPremiumActiveDeleteFiltered.length > 0) {
        responseData.msg = "This First Party Premium already exists for the selected City Group Name.";
        return responseHelper.error(res, responseData);
      }

      const vehicleFirstPartyPremiumDeleteFiltered = existing.filter(isValidVehicleFirstPartyPremiumOnlyDelete);
      if (vehicleFirstPartyPremiumDeleteFiltered.length > 0) {
        responseData.msg = "This First Party Premium already exists for the selected City Group Name for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const data = await firstpartypremiumDbHandler.updatefirstpartypremiumDetailsById(_id, updatefirstpartypremium);
      if (!data) {
        return responseHelper.error(res, { msg: "First Party Premium not Exist" });
      }

      log.info('firstpartypremium updated in the database collection', data);
      return responseHelper.success(res, { msg: "First Party Premium updated Successfully." });
    } catch (error) {
      log.error('failed to update firstpartypremium with error::', error);
      return responseHelper.error(res, { msg: 'failed to update First Party Premium' });
    }
  },

  get_admin_allfirstpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false };
      const { insurancecity_id } = req.query;

      if (insurancecity_id) {
        query.insurancecity_id = insurancecity_id;
      }

      const firstpartypremiumList = await firstpartypremiumDbHandler.getfirstpartypremiumDetailsByQuery(query);
      const filteredFirstPartyPremiums = firstpartypremiumList.filter(isValidVehicleFirstPartyPremiumActiveDelete);

      if (filteredFirstPartyPremiums.length === 0) {
        return responseHelper.error(res, { msg: "No such First Party Premium exists" });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = filteredFirstPartyPremiums;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch First Party Premium data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch First Party Premium data' });
    }
  },

  get_admin_all_active_firstpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false, activestatus: true };
      const { insurancecity_id } = req.query;

      if (insurancecity_id) {
        query.insurancecity_id = insurancecity_id;
      }

      const firstpartypremiumList = await firstpartypremiumDbHandler.getfirstpartypremiumDetailsByQuery(query);
      const filteredFirstPartyPremiums = firstpartypremiumList.filter(isValidVehicleFirstPartyPremiumActiveDelete);

      if (filteredFirstPartyPremiums.length === 0) {
        return responseHelper.error(res, { msg: "No such First Party Premium exists" });
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = filteredFirstPartyPremiums;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch firstpartypremium data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch First Party Premium data' });
    }
  },

  get_user_application_allfirstpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const page = parseInt(req.body.page_number) || 1;
      const limit = parseInt(req.body.limit) || 10;
      const skip = (page - 1) * limit;

      const query = { activestatus: true, deletestatus: false };
      if (req.body.insurancecity_id) {
        query.insurancecity_id = req.body.insurancecity_id;
      }

      // Step 1: Fetch all matching firstpartypremiums (without pagination)
      const allFirstPartyPremiums = await firstpartypremiumDbHandler.getfirstpartypremiumDetailsByQuery(query);

      // Step 2: Validate
      const validFirstPartyPremiums = allFirstPartyPremiums.filter(isValidVehicleFirstPartyPremiumActiveDelete);

      // Step 3: Pagination AFTER validation
      const totalCount = validFirstPartyPremiums.length;
      const paginatedFirstPartyPremiums = validFirstPartyPremiums.slice(skip, skip + limit);

      if (!paginatedFirstPartyPremiums.length) {
        return responseHelper.error(res, { msg: "No First Party Premium Found." });
      }

      // Step 4: Prepare response
      responseData.msg = "Data fetched successfully.";
      responseData.totalRecords = totalCount;
      responseData.currentPage = page;
      responseData.totalPages = Math.ceil(totalCount / limit);
      responseData.data = paginatedFirstPartyPremiums;

      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch firstpartypremium data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch firstpartypremium data' });
    }
  },

  get_admin_single_firstpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const firstpartypremium = await firstpartypremiumDbHandler.getfirstpartypremiumDetailsById(_id);


      responseData.msg = "Data Fetched Successfully.";
      responseData.data = firstpartypremium;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to fetch  firstpartypremium data with error::', error);
      return responseHelper.error(res, { msg: 'failed to fetch First Party Premium data' });
    }
  },

  delete_admin_firstpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const firstpartypremium = await firstpartypremiumDbHandler.updatefirstpartypremiumDetailsById(_id, { deletestatus: true });

      if (!firstpartypremium) {
        return responseHelper.error(res, { msg: "No Such First Party Premium exists" });
      }

      responseData.msg = "Data Deleted Successfully.";
      responseData.data = firstpartypremium;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to Deleted firstpartypremium data with error::', error);
      return responseHelper.error(res, { msg: 'failed to Delete First Party Premium data' });
    }
  },

  multiple_delete_admin_firstpartypremium: async (req, res) => {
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

      const multipledelete = await firstpartypremiumDbHandler.updatefirstpartypremiumByQuery(deleteQuery, updateObj);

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

  update_admin_active_inactive_firstpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.body._id;
      const updatefirstpartypremium = { activestatus: req.body.activestatus };

      const data = await firstpartypremiumDbHandler.updatefirstpartypremiumDetailsById(_id, updatefirstpartypremium);
      if (!data) {
        return responseHelper.error(res, { msg: "First Party Premium not Exist" });
      }

      log.info('firstpartypremium status updated in the database collection', data);
      return responseHelper.success(res, { msg: "First Party Premium Fupdated Successfully." });
    } catch (error) {
      log.error('failed to update firstpartypremium status with error::', error);
      return responseHelper.error(res, { msg: 'failed to update First Party Premium' });
    }
  }
};
