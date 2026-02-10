
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminuserPaylevelController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const userPaylevelDbHandler = dbService.UserPaylevel;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_userPaylevel: async (req, res) => {
        try {
            let responseData = {};
            const { user_paylevel_number } = req.body;
            const newuserPaylevel = {

                user_paylevel_number: user_paylevel_number,

            }

            const query = {
                user_paylevel_number: user_paylevel_number,
                deletestatus: false,
            }
            const getdata = await userPaylevelDbHandler.getuserPaylevelDetailsByQuery(query)
              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "User Paylevel Number already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "User Paylevel Number already exists for inactive recore." });
                       }

                const data = await userPaylevelDbHandler.createuserPaylevel(newuserPaylevel)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('userPaylevel created in the database collection', data);
                responseData.msg = "User Paylevel Number created Successfully.";
                return responseHelper.success(res, responseData);
           



        } catch (error) {
            log.error('failed to create userPaylevel with error::', error);
            responseData.msg = 'failed to create User Paylevel Number';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_alluserPaylevel: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }
            const userPaylevel = await userPaylevelDbHandler.getuserPaylevelDetailsByQuery(query)
            if (!userPaylevel) {
                responseData.msg = "No Such userPaylevel exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userPaylevel;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userPaylevel data with error::', error);
            responseData.msg = 'failed to fetch userPaylevel data'
            return responseHelper.error(res, responseData);
        }
    },

  get_admin_all_active_userPaylevel: async (req, res) => {
        try {
            let responseData = {};
            const query = {activestatus : true, deletestatus: false }
            const userPaylevel = await userPaylevelDbHandler.getuserPaylevelDetailsByQuery(query)
            if (!userPaylevel) {
                responseData.msg = "No Such userPaylevel exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userPaylevel;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userPaylevel data with error::', error);
            responseData.msg = 'failed to fetch userPaylevel data'
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_single_userPaylevel: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const userPaylevel = await userPaylevelDbHandler.getuserPaylevelDetailsById(_id);
            if (!userPaylevel) {
                responseData.msg = "No Such userPaylevel exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = userPaylevel;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  userPaylevel data with error::', error);
            responseData.msg = 'failed to fetch userPaylevel data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_userPaylevel: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const userPaylevel = await userPaylevelDbHandler.updateuserPaylevelDetailsById(_id, { deletestatus: true });
            if (!userPaylevel) {
                responseData.msg = "No Such userPaylevel exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = userPaylevel;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  userPaylevel data with error::', error);
            responseData.msg = 'failed to Delete userPaylevel data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_userPaylevel: async (req, res) => {
        try {
            log.info('Recieved request for add userPaylevel:', req.body);
            let responseData = {};
            const _id = req.body._id;
            const { user_paylevel_number } = req.body;
            const updateuserPaylevel = {

                user_paylevel_number: user_paylevel_number,


            }

            const query = {
                user_paylevel_number: user_paylevel_number,
                deletestatus: false,
                  _id: { $ne: _id } 
            }

            const getdata = await userPaylevelDbHandler.getuserPaylevelDetailsByQuery(query)
              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "User Paylevel Number already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "User Paylevel Number already exists for inactive recore." });
                       }

  const data = await userPaylevelDbHandler.updateuserPaylevelDetailsById(_id, updateuserPaylevel);
                if (!data) {
                    responseData.msg = "userPaylevel not Exist"
                    return responseHelper.error(res, responseData);
                }
                log.info('userPaylevel updated in the database collection', data);
                responseData.msg = "User Paylevel Number updated Successfully.";
                return responseHelper.success(res, responseData);





        } catch (error) {
            log.error('failed to update userPaylevel with error::', error);
            responseData.msg = 'failed to update userPaylevel';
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
                                          
                                                        const data = await userPaylevelDbHandler.updateuserPaylevelDetailsById(_id, updateactive);
                                                      if (!data) {
                                                          responseData.msg = "userPaylevel not Exist"
                                                          return responseHelper.error(res, responseData);
                                                      }
                                                      log.info('userPaylevel updated in the database collection', data);
                                                      responseData.msg = "userPaylevel updated Successfully.";
                                                      return responseHelper.success(res, responseData);
                                                } catch (error) {
                                                      log.error('failed to update userPaylevel with error::', error);
                                                      responseData.msg = 'failed to update userPaylevel';
                                                      return responseHelper.error(res, responseData);
                                                  }
                                              }
};