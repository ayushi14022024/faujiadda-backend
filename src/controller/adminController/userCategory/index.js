
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminuserCategoryController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const userCategoryDbHandler = dbService.UserCategory;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

   add_admin_userCategory: async (req, res) => {
    try {
      let responseData = {};
      const { user_category_name } = req.body;

      const query = { user_category_name:user_category_name ,   deletestatus: false

      };
      const getdata = await userCategoryDbHandler.getuserCategoryDetailsByQuery(query);
  const conflicts = getdata.filter(isConflict);
                const Inactiveconflicts = getdata.filter(isValidMyInactive); 
               if (conflicts.length > 0) {
                               return responseHelper.error(res, { msg: "User Category name already exists." });
                           }
                           if (Inactiveconflicts.length > 0) {
                               return responseHelper.error(res, { msg: "User Category name already exists for inactive recore." });
                           }

      const newuserCategory = { user_category_name };
      const data = await userCategoryDbHandler.createuserCategory(newuserCategory);

      if (!data) {
        responseData.msg = "Some error occurred.";
        return responseHelper.error(res, responseData);
      }

      log.info('UserCategory created in DB:', data);
      responseData.msg = "User Category created successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to create userCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to create User Category' });
    }
  },

    get_admin_alluserCategory: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }
            const userCategory = await userCategoryDbHandler.getuserCategoryDetailsByQuery(query)
            if (!userCategory) {
                responseData.msg = "No Such userCategory exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userCategory;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userCategory data with error::', error);
            responseData.msg = 'failed to fetch userCategory data'
            return responseHelper.error(res, responseData);
        }
    },
 get_admin_all_active_userCategory: async (req, res) => {
        try {
            let responseData = {};
            const query = { activestatus : true, deletestatus: false }
            const userCategory = await userCategoryDbHandler.getuserCategoryDetailsByQuery(query)
            if (!userCategory) {
                responseData.msg = "No Such userCategory exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userCategory;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userCategory data with error::', error);
            responseData.msg = 'failed to fetch userCategory data'
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_single_userCategory: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const userCategory = await userCategoryDbHandler.getuserCategoryDetailsById(_id);
            if (!userCategory) {
                responseData.msg = "No Such userCategory exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userCategory;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userCategory data with error::', error);
            responseData.msg = 'failed to fetch userCategory data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_userCategory: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const userCategory = await userCategoryDbHandler.updateuserCategoryDetailsById(_id, { deletestatus: true });
            if (!userCategory) {
                responseData.msg = "No Such userCategory exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = userCategory;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  userCategory data with error::', error);
            responseData.msg = 'failed to Delete userCategory data'
            return responseHelper.error(res, responseData);
        }
    },

      update_admin_userCategory: async (req, res) => {
    try {
      let responseData = {};
      const { _id, user_category_name } = req.body;

      const query = {
        user_category_name,
        deletestatus: false,
        _id: { $ne: _id },
      };

      const getdata = await userCategoryDbHandler.getuserCategoryDetailsByQuery(query);
  const conflicts = getdata.filter(isConflict);
                const Inactiveconflicts = getdata.filter(isValidMyInactive); 
               if (conflicts.length > 0) {
                               return responseHelper.error(res, { msg: "User Category name already exists." });
                           }
                           if (Inactiveconflicts.length > 0) {
                               return responseHelper.error(res, { msg: "User Category name already exists for inactive recore." });
                           }

      const updateData = { user_category_name };
      const data = await userCategoryDbHandler.updateuserCategoryDetailsById(_id, updateData);

      if (!data) {
        responseData.msg = "User Category not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "User Category updated successfully.";
      responseData.data = data;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to update userCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to update User Category' });
    }
  },
      update_admin_active_inactive: async (req, res) => {
                                          try {
                                            
                                              let responseData = {};
                                              const _id = req.body._id
                                            
                                              const updateactive = {
                                                 activestatus:req.body.activestatus
                                              }
                                  
                                                const data = await userCategoryDbHandler.updateuserCategoryDetailsById(_id, updateactive);
                                              if (!data) {
                                                  responseData.msg = "userCategory not Exist"
                                                  return responseHelper.error(res, responseData);
                                              }
                                              log.info('userCategory updated in the database collection', data);
                                              responseData.msg = "userCategory updated Successfully.";
                                              return responseHelper.success(res, responseData);
                                        } catch (error) {
                                              log.error('failed to update userCategory with error::', error);
                                              responseData.msg = 'failed to update userCategory';
                                              return responseHelper.error(res, responseData);
                                          }
                                      }
};