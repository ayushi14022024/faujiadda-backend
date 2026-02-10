
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminuserServiceController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const userServiceDbHandler = dbService.UserService;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_userService: async (req, res) => {
        try {
            let responseData = {};
            const { user_service_name } = req.body;
            const newuserService = {

                user_service_name: user_service_name,

            }

            const query = {
                user_service_name: user_service_name,
                deletestatus: false,
            }

                        const getdata = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery(query);
                          const conflicts = getdata.filter(isConflict);
                        const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                       if (conflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "User service name already exists." });
                                   }
                                   if (Inactiveconflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "User service name already exists for inactive recore." });
                                   }
             const data = await userServiceDbHandler.createuserService(newuserService)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('userService created in the database collection', data);
                responseData.msg = "User Service Name created Successfully.";
                return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to create userService with error::', error);
            responseData.msg = 'failed to create User Service Name';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_alluserService: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }
            const userService = await userServiceDbHandler.getuserServiceDetailsByQuery(query)
            if (!userService) {
                responseData.msg = "No Such userService exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userService;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userService data with error::', error);
            responseData.msg = 'failed to fetch userService data'
            return responseHelper.error(res, responseData);
        }
    },
  get_admin_all_active_userService: async (req, res) => {
        try {
            let responseData = {};
            const query = { activestatus : true,deletestatus: false }
            const userService = await userServiceDbHandler.getuserServiceDetailsByQuery(query)
            if (!userService) {
                responseData.msg = "No Such userService exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userService;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userService data with error::', error);
            responseData.msg = 'failed to fetch userService data'
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_single_userService: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const userService = await userServiceDbHandler.getuserServiceDetailsById(_id);
            if (!userService) {
                responseData.msg = "No Such userService exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userService;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userService data with error::', error);
            responseData.msg = 'failed to fetch userService data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_userService: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const userService = await userServiceDbHandler.updateuserServiceDetailsById(_id, { deletestatus: true });
            if (!userService) {
                responseData.msg = "No Such userService exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = userService;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  userService data with error::', error);
            responseData.msg = 'failed to Delete userService data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_userService: async (req, res) => {
        try {
            log.info('Recieved request for add userService:', req.body);
            let responseData = {};
            const _id = req.body._id;
            const { user_service_name } = req.body;
            const updateuserService = {

                user_service_name: user_service_name,


            }

            const query = {
                user_service_name: user_service_name,
                deletestatus: false,
                  _id: { $ne: _id } 
            }
       
                        const getdata = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery(query);
                          const conflicts = getdata.filter(isConflict);
                        const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                       if (conflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "User service name already exists." });
                                   }
                                   if (Inactiveconflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "User service name already exists for inactive recore." });
                                   }
              const data = await userServiceDbHandler.updateuserServiceDetailsById(_id, updateuserService);
                if (!data) {
                    responseData.msg = "userService not Exist"
                    return responseHelper.error(res, responseData);
                }
                log.info('userService updated in the database collection', data);
                responseData.msg = "User Service Name updated Successfully.";
                return responseHelper.success(res, responseData);





        } catch (error) {
            log.error('failed to update userService with error::', error);
            responseData.msg = 'failed to update userService';
            return responseHelper.error(res, responseData);
        }
    },

        update_admin_active_inactive: async (req, res) => {
                                                      try {
                                                        
                                                          let responseData = {};
                                                          const _id = req.body._id
                                                        
                                                          const updateactive = {
                                                             activestatus:req.body.activestatus
                                                          }
                                              
                                                            const data = await userServiceDbHandler.updateuserServiceDetailsById(_id, updateactive);
                                                          if (!data) {
                                                              responseData.msg = "userService not Exist"
                                                              return responseHelper.error(res, responseData);
                                                          }
                                                          log.info('userService updated in the database collection', data);
                                                          responseData.msg = "userService updated Successfully.";
                                                          return responseHelper.success(res, responseData);
                                                    } catch (error) {
                                                          log.error('failed to update userService with error::', error);
                                                          responseData.msg = 'failed to update userService';
                                                          return responseHelper.error(res, responseData);
                                                      }
                                                  }
};