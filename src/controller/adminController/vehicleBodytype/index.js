
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleBodytypeMasterController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleBodytypeMasterDbHandler = dbService.VehicleBodytype;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_vehicleBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const { bodytype_name ,  image_alt_text, image_prefix, image_size} = req.body;
              let icon = '';
      let image_path = '';
      if (req.file) {
        icon = `https://new.foujiadda.in/uploads/${req.file.filename}`;
        image_path = icon;
   }

            const newvehicleBodytypeMaster = {

                bodytype_name: bodytype_name,

            }

               if (icon) {
        newvehicleBodytypeMaster.icon = icon;
      }

      if (image_size) {
        newvehicleBodytypeMaster.image_size = image_size;
      }
      if (image_path) {
        newvehicleBodytypeMaster.image_path = image_path;
      }
      if (image_alt_text) {
        newvehicleBodytypeMaster.image_alt_text = image_alt_text;
      }
      if (image_prefix) {
        newvehicleBodytypeMaster.image_prefix = image_prefix;
      }


            const query = {
                bodytype_name: bodytype_name,
                deletestatus: false,
            }
            const getdata = await vehicleBodytypeMasterDbHandler.getvehicleBodytypeMasterDetailsByQuery(query)
  const conflicts = getdata.filter(isConflict);
                        const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                       if (conflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists." });
                                   }
                                   if (Inactiveconflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists for inactive recore." });
                                   }
             const data = await vehicleBodytypeMasterDbHandler.createvehicleBodytypeMaster(newvehicleBodytypeMaster)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('vehicleBodytypeMaster created in the database collection', data);
                responseData.msg = "Vehicle Body Type created Successfully.";
                return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to create vehicleBodytypeMaster with error::', error);
            responseData.msg = 'failed to create vehicle Body type';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_allvehicleBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }
            const vehicleBodytypeMaster = await vehicleBodytypeMasterDbHandler.getvehicleBodytypeMasterDetailsByQuery(query)
            if (!vehicleBodytypeMaster) {
                responseData.msg = "No Such vehicleBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleBodytypeMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleBodytypeMaster data with error::', error);
            responseData.msg = 'failed to fetch vehicleBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_all_active_vehicleBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const query = { activestatus: true, deletestatus: false }
            const vehicleBodytypeMaster = await vehicleBodytypeMasterDbHandler.getvehicleBodytypeMasterDetailsByQuery(query)
            if (!vehicleBodytypeMaster) {
                responseData.msg = "No Such vehicleBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleBodytypeMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleBodytypeMaster data with error::', error);
            responseData.msg = 'failed to fetch vehicleBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_single_vehicleBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleBodytypeMaster = await vehicleBodytypeMasterDbHandler.getvehicleBodytypeMasterDetailsById(_id);
            if (!vehicleBodytypeMaster) {
                responseData.msg = "No Such vehicleBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleBodytypeMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleBodytypeMaster data with error::', error);
            responseData.msg = 'failed to fetch vehicleBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_vehicleBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleBodytypeMaster = await vehicleBodytypeMasterDbHandler.updatevehicleBodytypeMasterDetailsById(_id, { deletestatus: true });
            if (!vehicleBodytypeMaster) {
                responseData.msg = "No Such vehicleBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = vehicleBodytypeMaster;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  vehicleBodytypeMaster data with error::', error);
            responseData.msg = 'failed to Delete vehicleBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_vehicleBodytypeMaster: async (req, res) => {
        try {
            log.info('Recieved request for add vehicleBodytypeMaster:', req.body);
            let responseData = {};
            const _id = req.body._id;
            const { bodytype_name ,  image_alt_text, image_prefix, image_size } = req.body;

              let icon = '';

      let image_path = '';
      console.log(req.file);

      if (req.file) {
        icon = `https://new.foujiadda.in/uploads/${req.file.filename}`;

        image_path = icon;
      }

            const updatevehicleBodytypeMaster = {
 bodytype_name: bodytype_name,
  image_alt_text,
        image_prefix
  }
   
      if (icon) {
        updatevehicleBodytypeMaster.icon = icon;
      }
      if (image_size) {
        updatevehicleBodytypeMaster.image_size = image_size;
      }
      if (image_path) {
        updatevehicleBodytypeMaster.image_path = image_path;
      }
            const query = {
                bodytype_name: bodytype_name,
                deletestatus: false,
                _id: { $ne: _id }
            }
       
            const getdata = await vehicleBodytypeMasterDbHandler.getvehicleBodytypeMasterDetailsByQuery(query)
  const conflicts = getdata.filter(isConflict);
                        const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                       if (conflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists." });
                                   }
                                   if (Inactiveconflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists for inactive recore." });
                                   }
          
              const data = await vehicleBodytypeMasterDbHandler.updatevehicleBodytypeMasterDetailsById(_id, updatevehicleBodytypeMaster);
                if (!data) {
                    responseData.msg = "vehicleBodytypeMaster not Exist"
                    return responseHelper.error(res, responseData);
                }
                log.info('vehicleBodytypeMaster updated in the database collection', data);
                responseData.msg = "Vehicle Body Type updated Successfully.";
                return responseHelper.success(res, responseData);





        } catch (error) {
            log.error('failed to update vehicleBodytypeMaster with error::', error);
            responseData.msg = 'failed to update vehicleBodytypeMaster';
            return responseHelper.error(res, responseData);
        }
    },
    update_admin_active_inactive: async (req, res) => {
        try {
console.log(req.body);

            let responseData = {};
            const _id = req.body._id

            const updateactive = {
                activestatus: req.body.activestatus
            }

            const data = await vehicleBodytypeMasterDbHandler.updatevehicleBodytypeMasterDetailsById(_id, updateactive);
            if (!data) {
                responseData.msg = "vehicleBodytypeMaster not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('vehicleBodytypeMaster updated in the database collection', data);
            responseData.msg = "vehicleBodytypeMaster updated Successfully.";
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to update vehicleBodytypeMaster with error::', error);
            responseData.msg = 'failed to update vehicleBodytypeMaster';
            return responseHelper.error(res, responseData);
        }
    }
};