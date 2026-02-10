
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleBrandController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleBrandDbHandler = dbService.VehicleBrand;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};




module.exports = {
    add_admin_vehicleBrand: async (req, res) => {

        try {
            let responseData = {};
            const { brand_name, order, image_alt_text, image_prefix, image_size } = req.body;
            let brand_logo = '';
            let image_path = '';
            // if (req.file && req.file.location) {
            //     brand_logo = req.file.location;
            // }

            if (parseInt(order) === 0) {
                responseData.msg = "Order must be greater than zero.";
                return responseHelper.error(res, responseData);
            }

            if (req.file) {
                brand_logo = `https://new.foujiadda.in/uploads/${req.file.filename}`;
                image_path = brand_logo;
            }
            const newvehicleBrand = {
                brand_name: brand_name,
                brand_logo: brand_logo,
                image_size: image_size,
                image_path: image_path,
                order: order,
                image_alt_text: image_alt_text,
                image_prefix: image_prefix
            };

          

            const namequery = {
                brand_name: brand_name,
                deletestatus: false,
            };

            const namegetdata = await vehicleBrandDbHandler.getvehicleBrandDetailsByQuery(namequery);
    
             const conflicts = namegetdata.filter(isConflict);
            const Inactiveconflicts = namegetdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand name already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand name already exists for inactive recore." });
                       }
           
            
            const orderquery = {
                order: order,
                deletestatus: false,
            };

            const getorderdata = await vehicleBrandDbHandler.getvehicleBrandDetailsByQuery(orderquery);
    const orderconflicts = getorderdata.filter(isConflict);
            const orderInactiveconflicts = getorderdata.filter(isValidMyInactive); 
           if (orderconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists." });
                       }
                       if (orderInactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists for inactive recore." });
                       }


            const data = await vehicleBrandDbHandler.createvehicleBrand(newvehicleBrand);
            if (!data) {
                responseData.msg = "Some error";
                return responseHelper.error(res, responseData);
            }

            log.info('vehicleBrand created in the database collection', data);
            responseData.msg = "vehicleBrand created Successfully.";
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('Failed to create vehicleBrand with error::', error);
            responseData.msg = 'Failed to create vehicleBrand';
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_allvehicleBrand: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }

            const vehicleBrand = await vehicleBrandDbHandler.getvehicleBrandDetailsByQuery(query)
            if (!vehicleBrand) {
                responseData.msg = "No Such vehicleBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleBrand;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleBrand data with error::', error);
            responseData.msg = 'failed to fetch vehicleBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_all_active_vehicleBrand: async (req, res) => {
        try {
            let responseData = {};
            const query = { activestatus: true, deletestatus: false }

            const vehicleBrand = await vehicleBrandDbHandler.getvehicleBrandDetailsByQuery(query)
            if (!vehicleBrand) {
                responseData.msg = "No Such vehicleBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleBrand;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleBrand data with error::', error);
            responseData.msg = 'failed to fetch vehicleBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_single_vehicleBrand: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleBrand = await vehicleBrandDbHandler.getvehicleBrandDetailsById(_id);
            if (!vehicleBrand) {
                responseData.msg = "No Such vehicleBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleBrand;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleBrand data with error::', error);
            responseData.msg = 'failed to fetch vehicleBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    delete_admin_vehicleBrand: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleBrand = await vehicleBrandDbHandler.updatevehicleBrandDetailsById(_id, { deletestatus: true });
            if (!vehicleBrand) {
                responseData.msg = "No Such vehicleBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = vehicleBrand;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  vehicleBrand data with error::', error);
            responseData.msg = 'failed to Delete vehicleBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    update_admin_vehicleBrand: async (req, res) => {
        try {
            log.info('Received request to update vehicleBrand:', req.body);
            let responseData = {};

            const _id = req.body._id;
            const { brand_name, order, image_alt_text, image_prefix, image_size } = req.body;
            let brand_logo = '';
            let image_path = '';
            // if (req.file && req.file.location) {
            //     brand_logo = req.file.location;
            // }
            if (parseInt(order) === 0) {
                responseData.msg = "Order must be greater than zero.";
                return responseHelper.error(res, responseData);
            }
            if (req.file) {
                brand_logo = `https://new.foujiadda.in/uploads/${req.file.filename}`;

                image_path = brand_logo;
            }
            const updatevehicleBrand = {
                brand_name: brand_name,
                order: order,
                image_alt_text: image_alt_text,
                image_prefix: image_prefix
            };

            if (brand_logo) {
                updatevehicleBrand.brand_logo = brand_logo;
            }
            if (image_size) {
                updatevehicleBrand.image_size = image_size;
            }
            if (image_path) {
                updatevehicleBrand.image_path = image_path;
            }

             const namequery = {
                brand_name: brand_name,
                deletestatus: false,
                   _id: { $ne: _id }
            };

            const namegetdata = await vehicleBrandDbHandler.getvehicleBrandDetailsByQuery(namequery);
    
             const conflicts = namegetdata.filter(isConflict);
            const Inactiveconflicts = namegetdata.filter(isValidMyInactive); 
           if (conflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand name already exists." });
                       }
                       if (Inactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand name already exists for inactive recore." });
                       }
           
            
            const orderquery = {
                order: order,
                deletestatus: false,
                   _id: { $ne: _id }
            };

            const getorderdata = await vehicleBrandDbHandler.getvehicleBrandDetailsByQuery(orderquery);
    const orderconflicts = getorderdata.filter(isConflict);
            const orderInactiveconflicts = getorderdata.filter(isValidMyInactive); 
           if (orderconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists." });
                       }
                       if (orderInactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists for inactive recore." });
                       }



            const data = await vehicleBrandDbHandler.updatevehicleBrandDetailsById(_id, updatevehicleBrand);
            if (!data) {
                responseData.msg = "Vehicle brand does not exist.";
                return responseHelper.error(res, responseData);
            }

            log.info('Vehicle brand updated in the database collection', data);
            responseData.msg = "Vehicle brand updated successfully.";
            return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('Failed to update vehicleBrand with error::', error);
            responseData.msg = 'Failed to update vehicleBrand.';
            return responseHelper.error(res, responseData);
        }
    },
    update_admin_active_inactive_vehiclebrand: async (req, res) => {
        try {
            console.log(req.body);

            let responseData = {};
            const _id = req.body._id

            const updatevehiclebrand = {
                activestatus: req.body.activestatus
            }

            const data = await vehicleBrandDbHandler.updatevehicleBrandDetailsById(_id, updatevehiclebrand);
            if (!data) {
                responseData.msg = "Vehicle Brand not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('brandFaq updated in the database collection', data);
            responseData.msg = "Car Brand updated Successfully.";
            return responseHelper.success(res, responseData);







        } catch (error) {
            log.error('failed to update car brand with error::', error);
            responseData.msg = 'failed to update car brand';
            return responseHelper.error(res, responseData);
        }
    },

// application apis ...................................

    get_user_application_allvehicleBrand: async (req, res) => {
        try {
            let responseData = {};

            const page = parseInt(req.body.page_number) || 1;
            const limit = parseInt(req.body.limit) || 10;
            const skip = (page - 1) * limit;

            const query = { activestatus: true, deletestatus: false };

            const vehicleBrand = await vehicleBrandDbHandler.getvehicleBrandDetailsLimitPageByQuery(query, {}, limit, skip);

            const total = await vehicleBrandDbHandler.countVehicleBrandLimitPageByQuery(query);

            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleBrand;
            responseData.pagination = {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            };

            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch vehicleBrand data with error::', error);
            return responseHelper.error(res, { msg: 'failed to fetch vehicleBrand data' });
        }
    }
    ,





};