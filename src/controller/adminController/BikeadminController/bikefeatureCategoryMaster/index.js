'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikefeatureCategoryMasterController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const featureCategoryMasterDbHandler = dbService.BikefeatureCategoryMaster;

// Check for add/update conflict
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {
    add_admin_featureCategoryMaster: async (req, res) => {
        try {
            const { feature_category_name,order } = req.body;

            const namequery = { deletestatus: false ,feature_category_name };
            const orderquery = { deletestatus: false ,order };
            const getdata = await featureCategoryMasterDbHandler.getfeatureCategoryMasterDetailsByQuery(namequery);
            const nameconflicts = getdata.filter(isConflict);
            const nameInactiveconflicts = getdata.filter(isValidMyInactive); 
if (nameconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category name already exists." });
            }
            if (nameInactiveconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category name already exists for inactive recore." });
            }

            const ordergetdata = await featureCategoryMasterDbHandler.getfeatureCategoryMasterDetailsByQuery(orderquery);
            const orderconflicts = ordergetdata.filter(isConflict);
             const orderInactiveconflicts = ordergetdata.filter(isValidMyInactive);
            if (orderInactiveconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category order already exists for inactive record." });
            }
            if (orderconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category Order already exists." });
            }
            const newFeatureCategory = { feature_category_name , order };
            const created = await featureCategoryMasterDbHandler.createfeatureCategoryMaster(newFeatureCategory);

            if (!created) {
                return responseHelper.error(res, { msg: "Failed to create feature category." });
            }

            log.info('Feature category created:', created);
            return responseHelper.success(res, { msg: "Feature Category created successfully." });
        } catch (error) {
            log.error('Failed to create feature category:', error);
            return responseHelper.error(res, { msg: 'Failed to create feature category' });
        }
    },

    update_admin_featureCategoryMaster: async (req, res) => {
        try {
            const { _id, feature_category_name ,order } = req.body;

        
          
             const namequery = { deletestatus: false ,feature_category_name , _id: { $ne: _id }};
            const orderquery = { deletestatus: false ,order , _id: { $ne: _id } };
            const getdata = await featureCategoryMasterDbHandler.getfeatureCategoryMasterDetailsByQuery(namequery);
            const nameconflicts = getdata.filter(isConflict);
            const nameInactiveconflicts = getdata.filter(isValidMyInactive); 
if (nameconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category name already exists." });
            }
            if (nameInactiveconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category name already exists for inactive recore." });
            }

            const ordergetdata = await featureCategoryMasterDbHandler.getfeatureCategoryMasterDetailsByQuery(orderquery);
            const orderconflicts = ordergetdata.filter(isConflict);
             const orderInactiveconflicts = ordergetdata.filter(isValidMyInactive);
            if (orderInactiveconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category order already exists for inactive record." });
            }
            if (orderconflicts.length > 0) {
                return responseHelper.error(res, { msg: "Feature category Order already exists." });
            }
            const update = { feature_category_name ,order };
            const updated = await featureCategoryMasterDbHandler.updatefeatureCategoryMasterDetailsById(_id, update);

            if (!updated) {
                return responseHelper.error(res, { msg: "Feature Category not found." });
            }

            log.info('Feature category updated:', updated);
            return responseHelper.success(res, { msg: "Feature Category updated successfully." });
        } catch (error) {
            log.error('Failed to update feature category:', error);
            return responseHelper.error(res, { msg: 'Failed to update feature category' });
        }
    },

    get_admin_allfeatureCategoryMaster: async (req, res) => {
        try {
          const data = await featureCategoryMasterDbHandler.getfeatureCategoryMasterDetailsByQuery({ deletestatus: false });

            if (!data || data.length === 0) {
                return responseHelper.error(res, { msg: "No feature category found." });
            }

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data
            });
        } catch (error) {
            log.error('Failed to fetch feature categories:', error);
            return responseHelper.error(res, { msg: 'Failed to fetch feature categories' });
        }
    },

    get_admin_all_active_featureCategoryMaster: async (req, res) => {
        try {
            const data = await featureCategoryMasterDbHandler.getfeatureCategoryMasterDetailsByQuery({
                activestatus: true,
                deletestatus: false
            });

            if (!data || data.length === 0) {
                return responseHelper.error(res, { msg: "No active feature category found." });
            }

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data
            });
        } catch (error) {
            log.error('Failed to fetch active feature categories:', error);
            return responseHelper.error(res, { msg: 'Failed to fetch feature categories' });
        }
    },

    get_admin_single_featureCategoryMaster: async (req, res) => {
        try {
            const _id = req.params._id;
            const item = await featureCategoryMasterDbHandler.getfeatureCategoryMasterDetailsById(_id);

            if (!item || item.deletestatus === true) {
                return responseHelper.error(res, { msg: "No such feature category exists." });
            }

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: item
            });
        } catch (error) {
            log.error('Failed to fetch feature category:', error);
            return responseHelper.error(res, { msg: 'Failed to fetch feature category' });
        }
    },

    delete_admin_featureCategoryMaster: async (req, res) => {
        try {
            const _id = req.params._id;
            const deleted = await featureCategoryMasterDbHandler.updatefeatureCategoryMasterDetailsById(_id, {
                deletestatus: true
            });

            if (!deleted) {
                return responseHelper.error(res, { msg: "Feature Category not found." });
            }

            return responseHelper.success(res, {
                msg: "Feature Category deleted successfully.",
                data: deleted
            });
        } catch (error) {
            log.error('Failed to delete feature category:', error);
            return responseHelper.error(res, { msg: 'Failed to delete feature category' });
        }
    },

    update_admin_active_inactive: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const updated = await featureCategoryMasterDbHandler.updatefeatureCategoryMasterDetailsById(_id, update);

            if (!updated) {
                return responseHelper.error(res, { msg: "Feature Category not found." });
            }

            log.info('Feature category status updated:', updated);
            return responseHelper.success(res, {
                msg: "Feature Category status updated successfully."
            });
        } catch (error) {
            log.error('Failed to update status:', error);
            return responseHelper.error(res, { msg: 'Failed to update feature category status' });
        }
    }
};
