'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminidvcalculatorController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const idvcalculatorDbHandler = dbService.idvcalculator;

const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

  add_admin_idvcalculator: async (req, res) => {
    try {
      let responseData = {};
      const { premium_calculated_on, depreciation } = req.body;
        const query = { deletestatus:false,premium_calculated_on };
                  const getdata = await idvcalculatorDbHandler.getidvcalculatorDetailsByQuery(query);
                    const conflicts = getdata.filter(isConflict);
                  const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                 if (conflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "IDV Calculator name already exists." });
                             }
                             if (Inactiveconflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "IDV Calculator name already exists for inactive recore." });
                             }

      const newidvcalculator = {
        premium_calculated_on,
        depreciation,
        activestatus: true,
        deletestatus: false,
      };

      const created = await idvcalculatorDbHandler.createidvcalculator(newidvcalculator);
      if (!created) {
        responseData.msg = "Failed to create idvcalculator.";
        return responseHelper.error(res, responseData);
      }

      log.info('idvcalculator created:', created);
      responseData.msg = "IDV Calculator created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error creating idvcalculator:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  update_admin_idvcalculator: async (req, res) => {
    try {
      let responseData = {};
      const { _id, premium_calculated_on, depreciation } = req.body;

      const query = { deletestatus:false,premium_calculated_on, _id: { $ne: _id } };
                  const getdata = await idvcalculatorDbHandler.getidvcalculatorDetailsByQuery(query);
                    const conflicts = getdata.filter(isConflict);
                  const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                 if (conflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "IDV Calculator  name already exists." });
                             }
                             if (Inactiveconflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "IDV Calculator  name already exists for inactive recore." });
                             }
                         
      const updated = await idvcalculatorDbHandler.updateidvcalculatorDetailsById(_id, {
   
        premium_calculated_on,
        depreciation
      });

      if (!updated) {
        responseData.msg = "IDV Calculator  not found.";
        return responseHelper.error(res, responseData);
      }

      log.info('idvcalculator updated:', updated);
      responseData.msg = "IDV Calculator  updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error updating idvcalculator:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_allidvcalculator: async (req, res) => {
    try {
      let responseData = {};
      const rawidvcalculators = await idvcalculatorDbHandler.getidvcalculatorDetailsByQuery({ deletestatus: false });

      responseData.msg = "Data fetched successfully.";
      responseData.data = rawidvcalculators;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching idvcalculators:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_all_active_idvcalculator: async (req, res) => {
    try {
      let responseData = {};
      const rawidvcalculators = await idvcalculatorDbHandler.getidvcalculatorDetailsByQuery({
        deletestatus: false,
        activestatus: true
      });

     
      responseData.msg = "Data fetched successfully.";
      responseData.data = rawidvcalculators;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching active IDV Calculator :', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_single_idvcalculator: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const idvcalculator = await idvcalculatorDbHandler.getidvcalculatorDetailsById(_id);

      if (!idvcalculator || idvcalculator.deletestatus) {
        responseData.msg = "No such idvcalculator exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = idvcalculator;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching single idvcalculator:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  delete_admin_idvcalculator: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;

      const deleted = await idvcalculatorDbHandler.updateidvcalculatorDetailsById(_id, {
        deletestatus: true,
        activestatus: false
      });

      if (!deleted) {
        responseData.msg = "No such idvcalculator exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "IDV Calculator  deleted successfully.";
      responseData.data = deleted;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error deleting idvcalculator:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      let responseData = {};
      const { _id, activestatus } = req.body;

      const updated = await idvcalculatorDbHandler.updateidvcalculatorDetailsById(_id, { activestatus });

      if (!updated) {
        responseData.msg = "IDV Calculator  not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "IDV Calculator  updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error updating idvcalculator status:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

   multiple_delete_admin_idvcalculator: async (req, res) => {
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
    
        const multipledelete = await idvcalculatorDbHandler.updateidvcalculatorByQuery(deleteQuery, updateObj);
    
        if (!multipledelete || multipledelete.modifiedCount === 0) {
          responseData.msg = "No matching records found for deletion.";
          return responseHelper.error(res, responseData);
        }
    
        responseData.msg = "All Selected records deleted successfully.";
        responseData.data = multipledelete;
        return responseHelper.success(res, responseData);
      } catch (error) {
        log.error("Failed to delete idvcalculator data with error:", error);
        return responseHelper.error(res, { msg: "Failed to delete data." });
      }
    },

};
