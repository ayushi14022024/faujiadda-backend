
'use strict';
const logger = require('../../../../services/logger');
const log = new logger('admininputtypeController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const inputtypeDbHandler = dbService.BikeInputType;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_inputtype: async (req, res) => {
        try {
            let responseData = {};
            const { input_type_name} = req.body;
            const newinputtype = {
                input_type_name: input_type_name,
              
               
            }

            const query = {
                input_type_name:input_type_name,
                deletestatus:false,
            }
            const getdata = await inputtypeDbHandler.getinputtypeDetailsByQuery(query)

              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Input type name already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Input type name already exists for inactive recore." });
                       }

                 const data = await inputtypeDbHandler.createinputtype(newinputtype)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('inputtype created in the database collection', data);
                responseData.msg = "inputtype created Successfully.";
                return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to create inputtype with error::', error);
            responseData.msg = 'failed to create inputtype';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_allinputtype: async (req, res) => {
        try {
            let responseData = {};
            const query = {deletestatus:false}
            const inputtype = await inputtypeDbHandler.getinputtypeDetailsByQuery(query)
            if (!inputtype) {
                responseData.msg = "No Such inputtype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = inputtype;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  inputtype data with error::', error);
            responseData.msg = 'failed to fetch inputtype data'
            return responseHelper.error(res, responseData);
        }
    },
 get_admin_all_active_inputtype: async (req, res) => {
        try {
            let responseData = {};
            const query = {activestatus : true,deletestatus:false}
            const inputtype = await inputtypeDbHandler.getinputtypeDetailsByQuery(query)
            if (!inputtype) {
                responseData.msg = "No Such inputtype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = inputtype;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  inputtype data with error::', error);
            responseData.msg = 'failed to fetch inputtype data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_single_inputtype: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const inputtype = await inputtypeDbHandler.getinputtypeDetailsById(_id);
            if (!inputtype) {
                responseData.msg = "No Such inputtype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = inputtype;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  inputtype data with error::', error);
            responseData.msg = 'failed to fetch inputtype data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_inputtype: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
       
            const inputtype = await  inputtypeDbHandler.updateinputtypeDetailsById(_id, {deletestatus:true});
            if (!inputtype) {
                responseData.msg = "No Such inputtype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = inputtype;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  inputtype data with error::', error);
            responseData.msg = 'failed to Delete inputtype data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_inputtype: async (req, res) => {
        try {
            log.info('Recieved request for add inputtype:', req.body);
            let responseData = {};
            // const _id = req.params._id
            const { input_type_name ,_id} = req.body;
            const updateinputtype = {
                input_type_name: input_type_name,
             
                
            }
       
            const query = {
                input_type_name:input_type_name,
                deletestatus:false,
                _id: { $ne: _id }
            }
 
            const getdata = await inputtypeDbHandler.getinputtypeDetailsByQuery(query)

              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Input type name already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Input type name already exists for inactive recore." });
                       }

            
             const data = await inputtypeDbHandler.updateinputtypeDetailsById(_id, updateinputtype);
            if (!data) {
                responseData.msg = "inputtype not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('inputtype updated in the database collection', data);
            responseData.msg = "inputtype updated Successfully.";
            return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('failed to update inputtype with error::', error);
            responseData.msg = 'failed to update inputtype';
            return responseHelper.error(res, responseData);
        }
    },
          update_admin_active_inactive: async (req, res) => {
                      try {
                  
                        let responseData = {};
                        const _id = req.body._id
                  
                        const updateactive = {
                          activestatus: req.body.activestatus
                        }
                  
                        const data = await inputtypeDbHandler.updateinputtypeDetailsById(_id, updateactive);
                        if (!data) {
                          responseData.msg = "inputtype not Exist"
                          return responseHelper.error(res, responseData);
                        }
                        log.info('inputtype updated in the database collection', data);
                        responseData.msg = "inputtype updated Successfully.";
                        return responseHelper.success(res, responseData);
                      } catch (error) {
                        log.error('failed to update inputtype with error::', error);
                        responseData.msg = 'failed to update inputtype';
                        return responseHelper.error(res, responseData);
                      }
                    }
};