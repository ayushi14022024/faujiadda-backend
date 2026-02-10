'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminentitlementController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const entitlementDbHandler = dbService.Entitlement;
const { ObjectId } = require("mongodb");



const isValidEntitlementActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const usercategory = item?.user_category_id ?? null;

  if (!isValidRef(usercategory)) {
    return false;
  }

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isValidEntitlementOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false ;
  };

  const usercategory = item?.user_category_id ?? null;

  if (!isValidRef(usercategory)) {
    return false;
  }

  return true;
};
module.exports = {
    add_admin_entitlement: async (req, res) => {
        try {
                 let responseData = {};
            const { price_label, amount, sign, user_category_id } = req.body;

            const newEntitlement = { price_label, amount, sign, user_category_id };
         const query = {
                          deletestatus: false ,
                     user_category_id
                      };
                      const existing = await entitlementDbHandler.getentitlementDetailsByQuery(query);
                         const MyInactiveiltered = existing.filter(isValidMyInactive);
                            if(MyInactiveiltered.length>0){
                                      responseData.msg = "This User Category Name  already exists for inactive record.";
                                        return responseHelper.error(res, responseData);
                                      }
                                       const entitlementActiveDeleteFiltered = existing.filter(isValidEntitlementActiveDelete);
                                  
                                      if (entitlementActiveDeleteFiltered.length > 0) {
                                        responseData.msg = "This User Category Name already exists";
                                        return responseHelper.error(res, responseData);
                                      }
                                  
                                    const entitlementDeleteFiltered = existing.filter(isValidEntitlementOnlyDelete);
                                    if (entitlementDeleteFiltered.length > 0) {
                                        responseData.msg = "This  User Category Name already exists  for inactive reference record.";
                                        return responseHelper.error(res, responseData);
                                      }
                                  
                       
            const created = await entitlementDbHandler.createentitlement(newEntitlement);
            if (!created) {
                return responseHelper.error(res, {
                    msg: "Some error occurred while creating entitlement."
                });
            }

            log.info('Entitlement created:', created);
            return responseHelper.success(res, { msg: "Entitlement created successfully." });
        } catch (error) {
            log.error('Error creating entitlement:', error);
            return responseHelper.error(res, { msg: 'Failed to create entitlement' });
        }
    },

    update_admin_entitlement: async (req, res) => {
        try {
                 let responseData = {};
            const { _id, price_label, amount, sign, user_category_id } = req.body;
            const update = { price_label, amount, sign, user_category_id };

           
              const query = {
                          deletestatus: false ,
                     user_category_id,
                      _id: { $ne: _id }
                      };
                      const existing = await entitlementDbHandler.getentitlementDetailsByQuery(query);
                         const MyInactiveiltered = existing.filter(isValidMyInactive);
                            if(MyInactiveiltered.length>0){
                                      responseData.msg = "This User Category Name  already exists for inactive record.";
                                        return responseHelper.error(res, responseData);
                                      }
                                       const entitlementActiveDeleteFiltered = existing.filter(isValidEntitlementActiveDelete);
                                  
                                      if (entitlementActiveDeleteFiltered.length > 0) {
                                        responseData.msg = "This User Category Name already exists";
                                        return responseHelper.error(res, responseData);
                                      }
                                  
                                    const entitlementDeleteFiltered = existing.filter(isValidEntitlementOnlyDelete);
                                    if (entitlementDeleteFiltered.length > 0) {
                                        responseData.msg = "This  User Category Name already exists  for inactive reference record.";
                                        return responseHelper.error(res, responseData);
                                      }
                                  


            const updated = await entitlementDbHandler.updateentitlementDetailsById(_id, update);
            if (!updated) {
                return responseHelper.error(res, { msg: "Entitlement not found." });
            }

            log.info('Entitlement updated:', updated);
            return responseHelper.success(res, { msg: "Entitlement updated successfully." });
        } catch (error) {
            log.error('Error updating entitlement:', error);
            return responseHelper.error(res, { msg: 'Failed to update entitlement' });
        }
    },

    get_admin_allentitlement: async (req, res) => {
        try {
            const data = await entitlementDbHandler.getentitlementDetailsByQuery({ deletestatus: false });
            const filtered = data.filter(isValidEntitlementActiveDelete);

            if (filtered.length === 0) {
                return responseHelper.error(res, { msg: "No entitlement found." });
            }

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: filtered
            });
        } catch (error) {
            log.error('Error fetching entitlements:', error);
            return responseHelper.error(res, { msg: 'Failed to fetch entitlement data' });
        }
    },

    get_admin_active_allentitlement: async (req, res) => {
        try {
            const data = await entitlementDbHandler.getentitlementDetailsByQuery({
                activestatus: true,
                deletestatus: false
            });
            const filtered = data.filter(isValidEntitlementActiveDelete);

            if (filtered.length === 0) {
                return responseHelper.error(res, { msg: "No active entitlement found." });
            }

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: filtered
            });
        } catch (error) {
            log.error('Error fetching active entitlements:', error);
            return responseHelper.error(res, { msg: 'Failed to fetch entitlement data' });
        }
    },

    get_admin_single_entitlement: async (req, res) => {
        try {
            const _id = req.params._id;
            const item = await entitlementDbHandler.getentitlementDetailsById(_id);

        

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: item
            });
        } catch (error) {
            log.error('Error fetching entitlement:', error);
            return responseHelper.error(res, { msg: 'Failed to fetch entitlement data' });
        }
    },

    delete_admin_entitlement: async (req, res) => {
        try {
            const _id = req.params._id;
            const updated = await entitlementDbHandler.updateentitlementDetailsById(_id, { deletestatus: true });

            if (!updated) {
                return responseHelper.error(res, { msg: "No such entitlement exists." });
            }

            return responseHelper.success(res, {
                msg: "Entitlement deleted successfully.",
                data: updated
            });
        } catch (error) {
            log.error('Error deleting entitlement:', error);
            return responseHelper.error(res, { msg: 'Failed to delete entitlement data' });
        }
    },

    update_admin_active_inactive: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const updated = await entitlementDbHandler.updateentitlementDetailsById(_id, update);
            if (!updated) {
                return responseHelper.error(res, { msg: "Entitlement not found." });
            }

            log.info('Entitlement status updated:', updated);
            return responseHelper.success(res, { msg: "Entitlement status updated successfully." });
        } catch (error) {
            log.error('Error updating entitlement status:', error);
            return responseHelper.error(res, { msg: 'Failed to update entitlement' });
        }
    }
};
