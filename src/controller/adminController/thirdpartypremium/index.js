'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminthirdpartypremiumController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const thirdpartypremiumDbHandler = dbService.thirdpartypremium;

const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

  add_admin_thirdpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const {  third_party_calculated_on ,calculation_type,number_of_years, amountGroups } = req.body;
        const query = { deletestatus:false,third_party_calculated_on };
                  const getdata = await thirdpartypremiumDbHandler.getthirdpartypremiumDetailsByQuery(query);
                    const conflicts = getdata.filter(isConflict);
                  const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                 if (conflicts.length > 0) {
                                 return responseHelper.error(res, { msg: " On This Third Party Calcutation already exists." });
                             }
                             if (Inactiveconflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "On This Third Party Calcutation already exists for inactive recore." });
                             }
        
      const newthirdpartypremium = {
       third_party_calculated_on ,calculation_type,number_of_years, amountGroups,
          price_type: "exshowroom_civil_price"
      };

      const created = await thirdpartypremiumDbHandler.createthirdpartypremium(newthirdpartypremium);
      if (!created) {
        responseData.msg = "Failed to create Third Party Calcutation.";
        return responseHelper.error(res, responseData);
      }

      log.info('Third Party Calcutation created:', created);
      responseData.msg = "Third Party Calcutation created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error creating thirdpartypremium:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  update_admin_thirdpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const { _id,  third_party_calculated_on ,calculation_type,number_of_years, amountGroups} = req.body;

      const query = { deletestatus:false,third_party_calculated_on, _id: { $ne: _id } };
                  const getdata = await thirdpartypremiumDbHandler.getthirdpartypremiumDetailsByQuery(query);
                    const conflicts = getdata.filter(isConflict);
                  const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                 if (conflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "On This Third Party Calcutation already exists." });
                             }
                             if (Inactiveconflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "On This Third Party Calcutation already exists for inactive recore." });
                             }
                         
      const updated = await thirdpartypremiumDbHandler.updatethirdpartypremiumDetailsById(_id, {
    third_party_calculated_on ,calculation_type,number_of_years, amountGroups,
       price_type: "exshowroom_civil_price"
      });

      if (!updated) {
        responseData.msg = "Third Party Calcutation not found.";
        return responseHelper.error(res, responseData);
      }

      log.info('thirdpartypremium updated:', updated);
      responseData.msg = "Third Party Calcutation  updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error updating Third Party Calcutation:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_allthirdpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const rawthirdpartypremiums = await thirdpartypremiumDbHandler.getthirdpartypremiumDetailsByQuery({ deletestatus: false });

      responseData.msg = "Data fetched successfully.";
      responseData.data = rawthirdpartypremiums;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching Third Party Calcutation:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_all_active_thirdpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const rawthirdpartypremiums = await thirdpartypremiumDbHandler.getthirdpartypremiumDetailsByQuery({
        deletestatus: false,
        activestatus: true
      });

     
      responseData.msg = "Data fetched successfully.";
      responseData.data = rawthirdpartypremiums;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching active Third Party Calcutation :', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_single_thirdpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const thirdpartypremium = await thirdpartypremiumDbHandler.getthirdpartypremiumDetailsById(_id);

      if (!thirdpartypremium || thirdpartypremium.deletestatus) {
        responseData.msg = "No such Third Party Calcutation exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = thirdpartypremium;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching single thirdpartypremium:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  delete_admin_thirdpartypremium: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;

      const deleted = await thirdpartypremiumDbHandler.updatethirdpartypremiumDetailsById(_id, {
        deletestatus: true,
        activestatus: false
      });

      if (!deleted) {
        responseData.msg = "No such Third Party Calcutation exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Third Party Calcutation deleted successfully.";
      responseData.data = deleted;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error deleting Third Party Calcutation:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      let responseData = {};
      const { _id, activestatus } = req.body;

      const updated = await thirdpartypremiumDbHandler.updatethirdpartypremiumDetailsById(_id, { activestatus });

      if (!updated) {
        responseData.msg = "Third Party Calcutation not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Third Party Calcutation updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error updating Third Party Calcutation status:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

   multiple_delete_admin_thirdpartypremium: async (req, res) => {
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
    
        const multipledelete = await thirdpartypremiumDbHandler.updatethirdpartypremiumByQuery(deleteQuery, updateObj);
    
        if (!multipledelete || multipledelete.modifiedCount === 0) {
          responseData.msg = "No matching records found for deletion.";
          return responseHelper.error(res, responseData);
        }
    
        responseData.msg = "All Selected records deleted successfully.";
        responseData.data = multipledelete;
        return responseHelper.success(res, responseData);
      } catch (error) {
        log.error("Failed to delete thirdpartypremium data with error:", error);
        return responseHelper.error(res, { msg: "Failed to delete data." });
      }
    },

};
