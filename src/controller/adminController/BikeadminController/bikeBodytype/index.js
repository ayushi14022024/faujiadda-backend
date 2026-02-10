
'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeBodytypeMasterController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeBodytypeMasterDbHandler = dbService.BikeBodytype;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_BikeBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const { bodytype_name ,  image_alt_text, image_prefix, image_size} = req.body;
              let icon = '';
      let image_path = '';
      if (req.file) {
        icon = `https://new.foujiadda.in/uploads/${req.file.filename}`;
        image_path = icon;
   }

            const newBikeBodytypeMaster = {

                bodytype_name: bodytype_name,

            }

               if (icon) {
        newBikeBodytypeMaster.icon = icon;
      }

      if (image_size) {
        newBikeBodytypeMaster.image_size = image_size;
      }
      if (image_path) {
        newBikeBodytypeMaster.image_path = image_path;
      }
      if (image_alt_text) {
        newBikeBodytypeMaster.image_alt_text = image_alt_text;
      }
      if (image_prefix) {
        newBikeBodytypeMaster.image_prefix = image_prefix;
      }


            const query = {
                bodytype_name: bodytype_name,
                deletestatus: false,
            }
            const getdata = await BikeBodytypeMasterDbHandler.getBikeBodytypeMasterDetailsByQuery(query)
  const conflicts = getdata.filter(isConflict);
                        const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                       if (conflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists." });
                                   }
                                   if (Inactiveconflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists for inactive recore." });
                                   }
             const data = await BikeBodytypeMasterDbHandler.createBikeBodytypeMaster(newBikeBodytypeMaster)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('BikeBodytypeMaster created in the database collection', data);
                responseData.msg = "Bike Body Type created Successfully.";
                return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to create BikeBodytypeMaster with error::', error);
            responseData.msg = 'failed to create Bike Body type';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_allBikeBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }
            const BikeBodytypeMaster = await BikeBodytypeMasterDbHandler.getBikeBodytypeMasterDetailsByQuery(query)
            if (!BikeBodytypeMaster) {
                responseData.msg = "No Such BikeBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeBodytypeMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  BikeBodytypeMaster data with error::', error);
            responseData.msg = 'failed to fetch BikeBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_all_active_BikeBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const query = { activestatus: true, deletestatus: false }
            const BikeBodytypeMaster = await BikeBodytypeMasterDbHandler.getBikeBodytypeMasterDetailsByQuery(query)
            if (!BikeBodytypeMaster) {
                responseData.msg = "No Such BikeBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeBodytypeMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  BikeBodytypeMaster data with error::', error);
            responseData.msg = 'failed to fetch BikeBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_single_BikeBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const BikeBodytypeMaster = await BikeBodytypeMasterDbHandler.getBikeBodytypeMasterDetailsById(_id);
            if (!BikeBodytypeMaster) {
                responseData.msg = "No Such BikeBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeBodytypeMaster;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  BikeBodytypeMaster data with error::', error);
            responseData.msg = 'failed to fetch BikeBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_BikeBodytypeMaster: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const BikeBodytypeMaster = await BikeBodytypeMasterDbHandler.updateBikeBodytypeMasterDetailsById(_id, { deletestatus: true });
            if (!BikeBodytypeMaster) {
                responseData.msg = "No Such BikeBodytypeMaster exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = BikeBodytypeMaster;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  BikeBodytypeMaster data with error::', error);
            responseData.msg = 'failed to Delete BikeBodytypeMaster data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_BikeBodytypeMaster: async (req, res) => {
        try {
            log.info('Recieved request for add BikeBodytypeMaster:', req.body);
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

            const updateBikeBodytypeMaster = {
 bodytype_name: bodytype_name,
  image_alt_text,
        image_prefix
  }
   
      if (icon) {
        updateBikeBodytypeMaster.icon = icon;
      }
      if (image_size) {
        updateBikeBodytypeMaster.image_size = image_size;
      }
      if (image_path) {
        updateBikeBodytypeMaster.image_path = image_path;
      }
            const query = {
                bodytype_name: bodytype_name,
                deletestatus: false,
                _id: { $ne: _id }
            }
       
            const getdata = await BikeBodytypeMasterDbHandler.getBikeBodytypeMasterDetailsByQuery(query)
  const conflicts = getdata.filter(isConflict);
                        const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                       if (conflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists." });
                                   }
                                   if (Inactiveconflicts.length > 0) {
                                       return responseHelper.error(res, { msg: "Body type name already exists for inactive recore." });
                                   }
          
              const data = await BikeBodytypeMasterDbHandler.updateBikeBodytypeMasterDetailsById(_id, updateBikeBodytypeMaster);
                if (!data) {
                    responseData.msg = "BikeBodytypeMaster not Exist"
                    return responseHelper.error(res, responseData);
                }
                log.info('BikeBodytypeMaster updated in the database collection', data);
                responseData.msg = "Bike Body Type updated Successfully.";
                return responseHelper.success(res, responseData);





        } catch (error) {
            log.error('failed to update BikeBodytypeMaster with error::', error);
            responseData.msg = 'failed to update BikeBodytypeMaster';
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

            const data = await BikeBodytypeMasterDbHandler.updateBikeBodytypeMasterDetailsById(_id, updateactive);
            if (!data) {
                responseData.msg = "BikeBodytypeMaster not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('BikeBodytypeMaster updated in the database collection', data);
            responseData.msg = "BikeBodytypeMaster updated Successfully.";
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to update BikeBodytypeMaster with error::', error);
            responseData.msg = 'failed to update BikeBodytypeMaster';
            return responseHelper.error(res, responseData);
        }
    }
};