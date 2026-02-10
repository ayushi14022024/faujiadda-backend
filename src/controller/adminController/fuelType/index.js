'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminfuelTypeMasterController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const fuelTypeMasterDbHandler = dbService.FuelTypeTag;


const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};


module.exports = {

    add_admin_fuelTypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const { fuel_type_name ,  image_alt_text, image_prefix, image_size} = req.body;

      let icon = '';
      let image_path = '';
      if (req.file) {
        icon = `https://new.foujiadda.in/uploads/${req.file.filename}`;
        image_path = icon;
   }
   const newfuelTypeMaster = { fuel_type_name };
    if (icon) {
        newfuelTypeMaster.icon = icon;
      }

      if (image_size) {
        newfuelTypeMaster.image_size = image_size;
      }
      if (image_path) {
        newfuelTypeMaster.image_path = image_path;
      }
      if (image_alt_text) {
        newfuelTypeMaster.image_alt_text = image_alt_text;
      }
      if (image_prefix) {
        newfuelTypeMaster.image_prefix = image_prefix;
      }




            const query = { deletestatus:false,fuel_type_name };
            const getdata = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery(query);
              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Fuel type name already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Fuel type name already exists for inactive recore." });
                       }
                       
            const data = await fuelTypeMasterDbHandler.createfuelTypeMaster(newfuelTypeMaster);
            if (!data) {
                responseData.msg = "Some error";
                return responseHelper.error(res, responseData);
            }

            log.info('fuelTypeMaster created in the database collection', data);
            responseData.msg = "Fuel Type created Successfully.";
            return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('failed to create fuelTypeMaster with error::', error);
            return responseHelper.error(res, { msg: 'failed to create Fuel Type Name' });
        }
    },

    get_admin_allfuelTypeMaster: async (req, res) => {
        try {
            const data = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery({ deletestatus: false });
              if (!data || data.length === 0) {
                          return responseHelper.error(res, { msg: "No Fuel Type found." });
                      }

            return responseHelper.success(res, {
                msg: "Data Fetched Successfully.",
                data: data
            });
        } catch (error) {
            log.error('failed to fetch fuelTypeMaster data with error::', error);
            return responseHelper.error(res, { msg: 'failed to fetch fuelTypeMaster data' });
        }
    },

    get_admin_all_active_fuelTypeMaster: async (req, res) => {
        try {
            const data = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery({ activestatus: true, deletestatus: false });
             if (!data || data.length === 0) {
                          return responseHelper.error(res, { msg: "No active Fuel type found." });
                      }
          

            return responseHelper.success(res, {
                msg: "Data Fetched Successfully.",
                data: data
            });
        } catch (error) {
            log.error('failed to fetch fuelTypeMaster data with error::', error);
            return responseHelper.error(res, { msg: 'failed to fetch fuelTypeMaster data' });
        }
    },

    get_admin_single_fuelTypeMaster: async (req, res) => {
        try {
            const _id = req.params._id;
            const data = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsById(_id);

   if (!data) {
                          return responseHelper.error(res, { msg: "No Fuel type found." });
                      }
            return responseHelper.success(res, {
                msg: "Data Fetched Successfully.",
                data :data
            });
        } catch (error) {
            log.error('failed to fetch fuelTypeMaster data with error::', error);
            return responseHelper.error(res, { msg: 'failed to fetch fuelTypeMaster data' });
        }
    },

    delete_admin_fuelTypeMaster: async (req, res) => {
        try {
            const _id = req.params._id;
            const deleted = await fuelTypeMasterDbHandler.updatefuelTypeMasterDetailsById(_id, { deletestatus: true });

            if (!deleted) {
                return responseHelper.error(res, { msg: "No Such fuelTypeMaster exists" });
            }

            return responseHelper.success(res, {
                msg: "Data Deleted Successfully.",
                data: deleted
            });
        } catch (error) {
            log.error('failed to delete fuelTypeMaster with error::', error);
            return responseHelper.error(res, { msg: 'failed to delete fuelTypeMaster data' });
        }
    },

    update_admin_fuelTypeMaster: async (req, res) => {
        try {
            const _id = req.body._id;
            const { fuel_type_name ,  image_alt_text, image_prefix, image_size} = req.body;
  let icon = '';

      let image_path = '';
      console.log(req.file);

      if (req.file) {
        icon = `https://new.foujiadda.in/uploads/${req.file.filename}`;

        image_path = icon;
      }




            const updatefuelTypeMaster = { fuel_type_name ,  image_alt_text, image_prefix};
 if (icon) {
        updatefuelTypeMaster.icon = icon;
      }
      if (image_size) {
        updatefuelTypeMaster.image_size = image_size;
      }
      if (image_path) {
        updatefuelTypeMaster.image_path = image_path;
      }

       
    const query = { deletestatus:false,fuel_type_name ,  _id: { $ne: _id }};
            const getdata = await fuelTypeMasterDbHandler.getfuelTypeMasterDetailsByQuery(query);
              const conflicts = getdata.filter(isConflict);
            const Inactiveconflicts = getdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Fuel type name already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Fuel type name already exists for inactive recore." });
                       }
            const updated = await fuelTypeMasterDbHandler.updatefuelTypeMasterDetailsById(_id, updatefuelTypeMaster);
            if (!updated) {
                return responseHelper.error(res, { msg: "Fuel Type not Exist" });
            }

            log.info('fuelTypeMaster updated in the database collection', updated);
            return responseHelper.success(res, { msg: "Fuel Type updated Successfully." });

        } catch (error) {
            log.error('failed to update fuelTypeMaster with error::', error);
            return responseHelper.error(res, { msg: 'failed to update fuelTypeMaster' });
        }
    },

    update_admin_active_inactive: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const updated = await fuelTypeMasterDbHandler.updatefuelTypeMasterDetailsById(_id, update);
            if (!updated) {
                return responseHelper.error(res, { msg: "Fuel Type not Exist" });
            }

            log.info('fuelTypeMaster updated in the database collection', updated);
            return responseHelper.success(res, { msg: "Fuel Type updated Successfully." });
        } catch (error) {
            log.error('failed to update fuelTypeMaster with error::', error);
            return responseHelper.error(res, { msg: 'failed to update fuelTypeMaster' });
        }
    }
};
