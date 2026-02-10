'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminuserCombineCategoryController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const userCombineCategoryDbHandler = dbService.UserCombineCategory;
const { ObjectId } = require("mongodb");

const isValidUserCombineCategoryActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const userCategory = item?.user_category_id ?? null;
  const userService = item?.user_service_id ?? null;
  const userPayLevel = item?.user_paylevel_id ?? null;
  const userFromPayLevel = item?.from_user_paylevel_id ?? null;
  if (!isValidRef(userCategory)) return false;
  if (!isValidRef(userService)) return false;
  if (!isValidRef(userPayLevel)) return false;
  if (!isValidRef(userFromPayLevel)) return false;
  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isValidUserCombineCategoryOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false;
  };

  const userCategory = item?.user_category_id ?? null;
  const userService = item?.user_service_id ?? null;
  const userPayLevel = item?.user_paylevel_id ?? null;
  const userFromPayLevel = item?.from_user_paylevel_id ?? null;
  if (!isValidRef(userCategory)) return false;
  if (!isValidRef(userService)) return false;
  if (!isValidRef(userPayLevel)) return false;
 if (!isValidRef(userFromPayLevel)) return false;
  return true;
};


module.exports = {
  add_admin_userCombineCategory: async (req, res) => {
    try {
      let responseData = {};
      const { user_combine_category_name, user_category_id, user_service_id, user_paylevel_id,
        from_user_paylevel_id
       } = req.body;

    

     const query = {
         user_combine_category_name:user_combine_category_name,
         deletestatus: false
       };
                 const existing = await userCombineCategoryDbHandler.getuserCombineCategoryDetailsByQuery(query);
               const MyInactiveiltered = existing.filter(isValidMyInactive);
               if(MyInactiveiltered.length > 0){
               responseData.msg = "User Combinne Category Name  already exists for inactive record.";
                 return responseHelper.error(res, responseData);
               }
                const combineActiveDeleteFiltered = existing.filter(isValidUserCombineCategoryActiveDelete);
           
               if (combineActiveDeleteFiltered.length > 0) {
                 responseData.msg = "User Combinne Category Name already exists.";
                 return responseHelper.error(res, responseData);
               }
           
             const combineDeleteFiltered = existing.filter(isValidUserCombineCategoryOnlyDelete);
             if (combineDeleteFiltered.length > 0) {
                 responseData.msg = "User Combinne Category Name already exists for inactive reference record.";
                 return responseHelper.error(res, responseData);
               }
           


   
      const newRecord = {
        user_combine_category_name,
        user_category_id,
        user_service_id,
        user_paylevel_id,
        from_user_paylevel_id
      };

      const data = await userCombineCategoryDbHandler.createuserCombineCategory(newRecord);
      if (!data) {
        return responseHelper.error(res, { msg: "Failed to create record." });
      }

      log.info('Created userCombineCategory:', data);
      return responseHelper.success(res, {
        msg: "User Combine Category created successfully.",
        data
      });
    } catch (error) {
      log.error('Error in add_admin_userCombineCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to create userCombineCategory' });
    }
  },

  get_admin_alluserCombineCategory: async (req, res) => {
    try {
      const data = await userCombineCategoryDbHandler.getuserCombineCategoryDetailsByQuery({ deletestatus: false });

      const filtered = data.filter(isValidUserCombineCategoryActiveDelete);
      if (filtered.length === 0) {
        return responseHelper.error(res, { msg: "No valid User Combine Categories found." });
      }

      return responseHelper.success(res, {
        msg: "Data fetched successfully.",
        data: filtered
      });
    } catch (error) {
      log.error('Error in get_admin_alluserCombineCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch userCombineCategory data' });
    }
  },

  get_admin_all_active_userCombineCategory: async (req, res) => {
    try {
      const data = await userCombineCategoryDbHandler.getuserCombineCategoryDetailsByQuery({
        deletestatus: false,
        activestatus: true
      });

      const filtered = data.filter(isValidUserCombineCategoryActiveDelete);
      if (filtered.length === 0) {
        return responseHelper.error(res, { msg: "No active User Combine Categories found." });
      }

      return responseHelper.success(res, {
        msg: "Data fetched successfully.",
        data: filtered
      });
    } catch (error) {
      log.error('Error in get_admin_all_active_userCombineCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch active userCombineCategory data' });
    }
  },

  get_admin_single_userCombineCategory: async (req, res) => {
    try {
      const _id = req.params._id;
      const data = await userCombineCategoryDbHandler.getuserCombineCategoryDetailsById(_id);

   
      return responseHelper.success(res, {
        msg: "Data fetched successfully.",
        data
      });
    } catch (error) {
      log.error('Error in get_admin_single_userCombineCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch userCombineCategory data' });
    }
  },

  delete_admin_userCombineCategory: async (req, res) => {
    try {
      const _id = req.params._id;
      const data = await userCombineCategoryDbHandler.updateuserCombineCategoryDetailsById(_id, { deletestatus: true });

      if (!data) {
        return responseHelper.error(res, { msg: "User Combine Category not found." });
      }

      return responseHelper.success(res, {
        msg: "User Combine Category deleted successfully.",
        data
      });
    } catch (error) {
      log.error('Error in delete_admin_userCombineCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to delete userCombineCategory' });
    }
  },

  update_admin_userCombineCategory: async (req, res) => {
    try {
           let responseData = {};
      const { _id, user_combine_category_name, user_category_id, user_service_id, user_paylevel_id,
        from_user_paylevel_id
       } = req.body;

     const query = {
         user_combine_category_name:user_combine_category_name,
         deletestatus: false,
          _id: { $ne: _id }
       };
                 const existing = await userCombineCategoryDbHandler.getuserCombineCategoryDetailsByQuery(query);
               const MyInactiveiltered = existing.filter(isValidMyInactive);
               if(MyInactiveiltered.length > 0){
               responseData.msg = "User Combinne Category Name  already exists for inactive record.";
                 return responseHelper.error(res, responseData);
               }
                const combineActiveDeleteFiltered = existing.filter(isValidUserCombineCategoryActiveDelete);
           
               if (combineActiveDeleteFiltered.length > 0) {
                 responseData.msg = "User Combinne Category Name already exists.";
                 return responseHelper.error(res, responseData);
               }
           
             const combineDeleteFiltered = existing.filter(isValidUserCombineCategoryOnlyDelete);
             if (combineDeleteFiltered.length > 0) {
                 responseData.msg = "User Combinne Category Name already exists for inactive reference record.";
                 return responseHelper.error(res, responseData);
               }
           
      const updatePayload = {
        user_combine_category_name,
        user_category_id,
        user_service_id,
        user_paylevel_id,
        from_user_paylevel_id
      };

      const data = await userCombineCategoryDbHandler.updateuserCombineCategoryDetailsById(_id, updatePayload);
      if (!data) {
        return responseHelper.error(res, { msg: "User Combine Category not found." });
      }

      return responseHelper.success(res, {
        msg: "User Combine Category updated successfully.",
        data
      });
    } catch (error) {
      log.error('Error in update_admin_userCombineCategory:', error);
      return responseHelper.error(res, { msg: 'Failed to update userCombineCategory' });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      const { _id, activestatus } = req.body;

      const data = await userCombineCategoryDbHandler.updateuserCombineCategoryDetailsById(_id, { activestatus });

      if (!data) {
        return responseHelper.error(res, { msg: "User Combine Category not found." });
      }

      return responseHelper.success(res, {
        msg: "User Combine Category status updated successfully.",
        data
      });
    } catch (error) {
      log.error('Error in update_admin_active_inactive:', error);
      return responseHelper.error(res, { msg: 'Failed to update userCombineCategory status' });
    }
  }
};
