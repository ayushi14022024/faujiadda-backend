
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleSitterController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleSitterDbHandler = dbService.VehicleSitting;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_vehicleSitter: async (req, res) => {
        try {
            let responseData = {};
            const { seat_number } = req.body;
            const newvehicleSitter = {

                seat_number: seat_number,

            }

            const query = {
                seat_number: seat_number,
                deletestatus: false,
            }
            const getdata = await vehicleSitterDbHandler.getvehicleSitterDetailsByQuery(query)
    
              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Vehicle Seat Number already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Vehicle Seat Number already exists for inactive recore." });
                       }

           const data = await vehicleSitterDbHandler.createvehicleSitter(newvehicleSitter)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('vehicleSitter created in the database collection', data);
                responseData.msg = "Vehicle Seat Number created Successfully.";
                return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to create vehicleSitter with error::', error);
            responseData.msg = 'failed to create vehicle Seat Number';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_allvehicleSitter: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }
            const vehicleSitter = await vehicleSitterDbHandler.getvehicleSitterDetailsByQuery(query)
            if (!vehicleSitter) {
                responseData.msg = "No Such vehicleSitter exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleSitter;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleSitter data with error::', error);
            responseData.msg = 'failed to fetch vehicleSitter data'
            return responseHelper.error(res, responseData);
        }
    },

 get_admin_all_active_vehicleSitter: async (req, res) => {
        try {
            let responseData = {};
            const query = {activestatus : true, deletestatus: false }
            const vehicleSitter = await vehicleSitterDbHandler.getvehicleSitterDetailsByQuery(query)
            if (!vehicleSitter) {
                responseData.msg = "No Such vehicleSitter exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleSitter;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleSitter data with error::', error);
            responseData.msg = 'failed to fetch vehicleSitter data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_single_vehicleSitter: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleSitter = await vehicleSitterDbHandler.getvehicleSitterDetailsById(_id);
            if (!vehicleSitter) {
                responseData.msg = "No Such vehicleSitter exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleSitter;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleSitter data with error::', error);
            responseData.msg = 'failed to fetch vehicleSitter data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_vehicleSitter: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleSitter = await vehicleSitterDbHandler.updatevehicleSitterDetailsById(_id, { deletestatus: true });
            if (!vehicleSitter) {
                responseData.msg = "No Such vehicleSitter exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = vehicleSitter;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  vehicleSitter data with error::', error);
            responseData.msg = 'failed to Delete vehicleSitter data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_vehicleSitter: async (req, res) => {
        try {
            log.info('Recieved request for add vehicleSitter:', req.body);
            let responseData = {};
            const _id = req.body._id;
            const { seat_number } = req.body;
            const updatevehicleSitter = {

                seat_number: seat_number,


            }

            const query = {
                seat_number: seat_number,
                deletestatus: false,
                  _id: { $ne: _id } 
            }
          
            const getdata = await vehicleSitterDbHandler.getvehicleSitterDetailsByQuery(query)
    
              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Vehicle Seat Number already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Vehicle Seat Number already exists for inactive recore." });
                       }
               const data = await vehicleSitterDbHandler.updatevehicleSitterDetailsById(_id, updatevehicleSitter);
                if (!data) {
                    responseData.msg = "vehicleSitter not Exist"
                    return responseHelper.error(res, responseData);
                }
                log.info('vehicleSitter updated in the database collection', data);
                responseData.msg = "Vehicle Seat Number updated Successfully.";
                return responseHelper.success(res, responseData);





        } catch (error) {
            log.error('failed to update vehicleSitter with error::', error);
            responseData.msg = 'failed to update vehicleSitter';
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
                      
                            const data = await vehicleSitterDbHandler.updatevehicleSitterDetailsById(_id, updateactive);
                            if (!data) {
                              responseData.msg = "vehicleSitter not Exist"
                              return responseHelper.error(res, responseData);
                            }
                            log.info('vehicleSitter updated in the database collection', data);
                            responseData.msg = "vehicleSitter updated Successfully.";
                            return responseHelper.success(res, responseData);
                          } catch (error) {
                            log.error('failed to update vehicleSitter with error::', error);
                            responseData.msg = 'failed to update vehicleSitter';
                            return responseHelper.error(res, responseData);
                          }
                        }
};