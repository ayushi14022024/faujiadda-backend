
'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeBrandController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeBrandDbHandler = dbService.BikeBrand;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};




module.exports = {
    add_admin_BikeBrand: async (req, res) => {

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
            const newBikeBrand = {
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

            const namegetdata = await BikeBrandDbHandler.getBikeBrandDetailsByQuery(namequery);
    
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

            const getorderdata = await BikeBrandDbHandler.getBikeBrandDetailsByQuery(orderquery);
    const orderconflicts = getorderdata.filter(isConflict);
            const orderInactiveconflicts = getorderdata.filter(isValidMyInactive); 
           if (orderconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists." });
                       }
                       if (orderInactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists for inactive recore." });
                       }


            const data = await BikeBrandDbHandler.createBikeBrand(newBikeBrand);
            if (!data) {
                responseData.msg = "Some error";
                return responseHelper.error(res, responseData);
            }

            log.info('BikeBrand created in the database collection', data);
            responseData.msg = "BikeBrand created Successfully.";
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('Failed to create BikeBrand with error::', error);
            responseData.msg = 'Failed to create BikeBrand';
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_allBikeBrand: async (req, res) => {
        try {
            let responseData = {};
            const query = { deletestatus: false }

            const BikeBrand = await BikeBrandDbHandler.getBikeBrandDetailsByQuery(query)
            if (!BikeBrand) {
                responseData.msg = "No Such BikeBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeBrand;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  BikeBrand data with error::', error);
            responseData.msg = 'failed to fetch BikeBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_all_active_BikeBrand: async (req, res) => {
        try {
            let responseData = {};
            const query = { activestatus: true, deletestatus: false }

            const BikeBrand = await BikeBrandDbHandler.getBikeBrandDetailsByQuery(query)
            if (!BikeBrand) {
                responseData.msg = "No Such BikeBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeBrand;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  BikeBrand data with error::', error);
            responseData.msg = 'failed to fetch BikeBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    get_admin_single_BikeBrand: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const BikeBrand = await BikeBrandDbHandler.getBikeBrandDetailsById(_id);
            if (!BikeBrand) {
                responseData.msg = "No Such BikeBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeBrand;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  BikeBrand data with error::', error);
            responseData.msg = 'failed to fetch BikeBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    delete_admin_BikeBrand: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const BikeBrand = await BikeBrandDbHandler.updateBikeBrandDetailsById(_id, { deletestatus: true });
            if (!BikeBrand) {
                responseData.msg = "No Such BikeBrand exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = BikeBrand;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  BikeBrand data with error::', error);
            responseData.msg = 'failed to Delete BikeBrand data'
            return responseHelper.error(res, responseData);
        }
    },
    update_admin_BikeBrand: async (req, res) => {
        try {
            log.info('Received request to update BikeBrand:', req.body);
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
            const updateBikeBrand = {
                brand_name: brand_name,
                order: order,
                image_alt_text: image_alt_text,
                image_prefix: image_prefix
            };

            if (brand_logo) {
                updateBikeBrand.brand_logo = brand_logo;
            }
            if (image_size) {
                updateBikeBrand.image_size = image_size;
            }
            if (image_path) {
                updateBikeBrand.image_path = image_path;
            }

             const namequery = {
                brand_name: brand_name,
                deletestatus: false,
                   _id: { $ne: _id }
            };

            const namegetdata = await BikeBrandDbHandler.getBikeBrandDetailsByQuery(namequery);
    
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

            const getorderdata = await BikeBrandDbHandler.getBikeBrandDetailsByQuery(orderquery);
    const orderconflicts = getorderdata.filter(isConflict);
            const orderInactiveconflicts = getorderdata.filter(isValidMyInactive); 
           if (orderconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists." });
                       }
                       if (orderInactiveconflicts.length > 0) {
                           return responseHelper.error(res, { msg: "Brand Order already exists for inactive recore." });
                       }



            const data = await BikeBrandDbHandler.updateBikeBrandDetailsById(_id, updateBikeBrand);
            if (!data) {
                responseData.msg = "Bike brand does not exist.";
                return responseHelper.error(res, responseData);
            }

            log.info('Bike brand updated in the database collection', data);
            responseData.msg = "Bike brand updated successfully.";
            return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('Failed to update BikeBrand with error::', error);
            responseData.msg = 'Failed to update BikeBrand.';
            return responseHelper.error(res, responseData);
        }
    },
    update_admin_active_inactive_Bikebrand: async (req, res) => {
        try {
            console.log(req.body);

            let responseData = {};
            const _id = req.body._id

            const updateBikebrand = {
                activestatus: req.body.activestatus
            }

            const data = await BikeBrandDbHandler.updateBikeBrandDetailsById(_id, updateBikebrand);
            if (!data) {
                responseData.msg = "Bike Brand not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('brandFaq updated in the database collection', data);
            responseData.msg = "Bike Brand updated Successfully.";
            return responseHelper.success(res, responseData);







        } catch (error) {
            log.error('failed to update Bike brand with error::', error);
            responseData.msg = 'failed to update Bike brand';
            return responseHelper.error(res, responseData);
        }
    },

// application apis ...................................

    get_user_application_allBikeBrand: async (req, res) => {
        try {
            let responseData = {};

            const page = parseInt(req.body.page_number) || 1;
            const limit = parseInt(req.body.limit) || 10;
            const skip = (page - 1) * limit;

            const query = { activestatus: true, deletestatus: false };

            const BikeBrand = await BikeBrandDbHandler.getBikeBrandDetailsLimitPageByQuery(query, {}, limit, skip);

            const total = await BikeBrandDbHandler.countBikeBrandLimitPageByQuery(query);

            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeBrand;
            responseData.pagination = {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            };

            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch BikeBrand data with error::', error);
            return responseHelper.error(res, { msg: 'failed to fetch BikeBrand data' });
        }
    }
    ,





};