
'use strict';
const logger = require('../../../services/logger');
const log = new logger('admintransmissionMasterController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const transmissionMasterDbHandler = dbService.TransmissionTag;



const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_transmissionMaster: async (req, res) => {
        try {
            let responseData = {};
            const { transmission_name } = req.body;
            const newtransmissionMaster = {

                transmission_name: transmission_name,

            }
 const query = {  
                 transmission_name: transmission_name,
                deletestatus: false, };
                      const getdata = await transmissionMasterDbHandler.gettransmissionMasterDetailsByQuery(query);
                        const conflicts = getdata.filter(isConflict);
                      const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                     if (conflicts.length > 0) {
                                     return responseHelper.error(res, { msg: "Transmission name already exists." });
                                 }
                                 if (Inactiveconflicts.length > 0) {
                                     return responseHelper.error(res, { msg: "Transmission name already exists for inactive recore." });
                                 }

         

   const data = await transmissionMasterDbHandler.createtransmissionMaster(newtransmissionMaster)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('transmissionMaster created in the database collection', data);
                responseData.msg = " Transmission created Successfully.";
                return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('failed to create transmissionMaster with error::', error);
            responseData.msg = 'failed to create  Transmission';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_alltransmissionMaster: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }
            const transmissionMaster = await transmissionMasterDbHandler.gettransmissionMasterDetailsByQuery(query)
            if (!transmissionMaster) {
                responseData.msg = "No Such transmissionMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = transmissionMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  transmissionMaster data with error::', error);
            responseData.msg = 'failed to fetch transmissionMaster data'
            return responseHelper.error(res, responseData);
        }
    },
   get_admin_all_active_transmissionMaster: async (req, res) => {
        try {
            let responseData = {};
            const query = { activestatus : true, deletestatus: false }
            const transmissionMaster = await transmissionMasterDbHandler.gettransmissionMasterDetailsByQuery(query)
            if (!transmissionMaster) {
                responseData.msg = "No Such transmissionMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = transmissionMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  transmissionMaster data with error::', error);
            responseData.msg = 'failed to fetch transmissionMaster data'
            return responseHelper.error(res, responseData);
        }
    },


    get_admin_single_transmissionMaster: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const transmissionMaster = await transmissionMasterDbHandler.gettransmissionMasterDetailsById(_id);
            if (!transmissionMaster) {
                responseData.msg = "No Such transmissionMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = transmissionMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  transmissionMaster data with error::', error);
            responseData.msg = 'failed to fetch transmissionMaster data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_transmissionMaster: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const transmissionMaster = await transmissionMasterDbHandler.updatetransmissionMasterDetailsById(_id, { deletestatus: true });
            if (!transmissionMaster) {
                responseData.msg = "No Such transmissionMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = transmissionMaster;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  transmissionMaster data with error::', error);
            responseData.msg = 'failed to Delete transmissionMaster data'
            return responseHelper.error(res, responseData);
        }
    },

 update_admin_transmissionMaster: async (req, res) => {
  try {
    let responseData = {};
    const { _id, transmission_name } = req.body;

    // Find if another transmission with the same name exists (not deleted)
    const query = {
      transmission_name,
      deletestatus: false,   // ✅ only check deletestatus, ignore activestatus
      _id: { $ne: _id }       // ✅ exclude current record from check
    };
 
                      const getdata = await transmissionMasterDbHandler.gettransmissionMasterDetailsByQuery(query);
                        const conflicts = getdata.filter(isConflict);
                      const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                     if (conflicts.length > 0) {
                                     return responseHelper.error(res, { msg: "Transmission name already exists." });
                                 }
                                 if (Inactiveconflicts.length > 0) {
                                     return responseHelper.error(res, { msg: "Transmission name already exists for inactive recore." });
                                 }

    // Proceed with update
    const updatePayload = { transmission_name };
    const data = await transmissionMasterDbHandler.updatetransmissionMasterDetailsById(_id, updatePayload);

    if (!data) {
      responseData.msg = "Transmission not found.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Transmission updated successfully.";
    responseData.data = data;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to update transmission with error::', error);
    return responseHelper.error(res, { msg: 'Failed to update transmission' });
  }
}
,

    update_admin_active_inactive: async (req, res) => {
                                      try {
                                        
                                          let responseData = {};
                                          const _id = req.body._id
                                        
                                          const updateactive = {
                                             activestatus:req.body.activestatus
                                          }
                              
                                            const data = await transmissionMasterDbHandler.updatetransmissionMasterDetailsById(_id, updateactive);
                                          if (!data) {
                                              responseData.msg = "transmission not Exist"
                                              return responseHelper.error(res, responseData);
                                          }
                                          log.info('transmission updated in the database collection', data);
                                          responseData.msg = "transmission updated Successfully.";
                                          return responseHelper.success(res, responseData);
                                    } catch (error) {
                                          log.error('failed to update transmission with error::', error);
                                          responseData.msg = 'failed to update transmission';
                                          return responseHelper.error(res, responseData);
                                      }
                                  }
};