'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminbhCalculatorController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const { query } = require('express');
const { Query } = require('mongoose');
const bhCalculatorDbHandler = dbService.bhCalculator;
const { ObjectId } = require("mongodb");


const isValidbhCalculatorActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === "string" || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };



  // Check fuel_type_id
  const fueltype = item?.fuel_type_id ?? null;
  if (!isValidRef(fueltype)) {
    return false;
  }

  // ✅ Check each tax_id in other_charges array
  if (Array.isArray(item?.other_charges)) {
    for (const charge of item.other_charges) {
      const tax = charge?.tax_id ?? null;
      if (!isValidRef(tax)) {
        return false;
      }
    }
  }

  return true;
};

const isValidMyInactive = (item) => {
    if (item.deletestatus === false && item.activestatus === false) return true;
    return false
};

const isValidbhCalculatorOnlyDelete = (item) =>{
    const isValidRef = (ref) => {
        if (ref === null || ref === undefined) return true;
        if (typeof ref === 'string' || ref instanceof ObjectId) return true;
        return ref.deletestatus === false;
    };


  // Check fuel_type_id
  const fueltype = item?.fuel_type_id ?? null;
  if (!isValidRef(fueltype)) {
    return false;
  }

  // ✅ Check each tax_id in other_charges array
  if (Array.isArray(item?.other_charges)) {
    for (const charge of item.other_charges) {
      const tax = charge?.tax_id ?? null;
      if (!isValidRef(tax)) {
        return false;
      }
    }
  }

    return true;
};
module.exports = {
    get_all_admin_bhCalculator: async (req, res) => {
        try {
             const { fuel_type_id ,tax_id } = req.query;
    const query = { deletestatus: false };

   
    if (fuel_type_id) query.fuel_type_id = fuel_type_id;
 if (tax_id) query.tax_id = tax_id;
 
            const rawList = await bhCalculatorDbHandler.getbhCalculatorDetailsByQuery(query);
            const bhCalculatorList = rawList.filter(isValidbhCalculatorActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: bhCalculatorList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    get_all_admin_active_bhCalculator: async (req, res) => {
        try {
         
            const query = {
                deletestatus: false,
                activestatus: true
            }
          
            const rawList = await bhCalculatorDbHandler.getbhCalculatorDetailsByQuery(query);
            const bhCalculatorList = rawList.filter(isValidbhCalculatorActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: bhCalculatorList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    add_admin_bhCalculator: async (req, res) => {
        try {
              let responseData = {};
            const {   rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
                extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
              amountGroups,other_charges
            } = req.body;

         
          const newbhCalculator = {  rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
               extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
              amountGroups, other_charges};
            const query = {
                deletestatus: false,
                fuel_type_id
            };
            const existing = await bhCalculatorDbHandler.getbhCalculatorDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected Fueltype for inactive record.";
                return responseHelper.error(res, responseData);
            }
          
            const bhCalculatorActiveDeleteFiltered = existing.filter(isValidbhCalculatorActiveDelete);

            if (bhCalculatorActiveDeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected Fueltype.";
                return responseHelper.error(res, responseData);
            }

            const bhCalculatorDeleteFiltered = existing.filter(isValidbhCalculatorOnlyDelete);
            if (bhCalculatorDeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected Fueltype for inactive reference record.";
                return responseHelper.error(res, responseData);
            }
          
 const createdbhCalculator = await bhCalculatorDbHandler.createbhCalculator(newbhCalculator);
            if (!createdbhCalculator) {
                return responseHelper.error(res, { msg: "Failed to create bhCalculator." });
            }

            log.info('bhCalculator created:', createdbhCalculator);
            return responseHelper.success(res, { msg: "bhCalculator created successfully." });
        } catch (error) {
            log.error('Failed to create bhCalculator with error:', error);
            return responseHelper.error(res, { msg: 'Failed to create bhCalculator.' });
        }
    },

    update_admin_bhCalculator: async (req, res) => {
        try {
              let responseData = {};
            const { _id, rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
            extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
                amountGroups,other_charges} = req.body;
            const updatebhCalculator = { rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
               extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
                amountGroups,other_charges};
          
            const query = {
                deletestatus: false,
                fuel_type_id,
                _id: { $ne: _id }
            };
            const existing = await bhCalculatorDbHandler.getbhCalculatorDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected  Fueltype for inactive record.";
                return responseHelper.error(res, responseData);
            }
            const bhCalculatorActiveDeleteFiltered = existing.filter(isValidbhCalculatorActiveDelete);

            if (bhCalculatorActiveDeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected  Fueltype.";
                return responseHelper.error(res, responseData);
            }

            const bhCalculatorDeleteFiltered = existing.filter(isValidbhCalculatorOnlyDelete);
            if (bhCalculatorDeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected  Fueltype for inactive reference record.";
                return responseHelper.error(res, responseData);
            }
     const updated = await bhCalculatorDbHandler.updatebhCalculatorDetailsById(_id, updatebhCalculator);
            if (!updated) {
                return responseHelper.error(res, { msg: "bhCalculator not found" });
            }

            log.info('bhCalculator updated:', updated);
            return responseHelper.success(res, { msg: "bhCalculator updated successfully." });
        } catch (error) {
            log.error('Failed to update bhCalculator with error:', error);
            return responseHelper.error(res, { msg: 'Failed to update bhCalculator.' });
        }
    },

    get_admin_single_bhCalculator: async (req, res) => {
        try {
            const _id = req.params._id;
            const bhCalculator = await bhCalculatorDbHandler.getbhCalculatorDetailsById(_id);


            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: bhCalculator
            });
        } catch (error) {
            log.error('Failed to fetch bhCalculator data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch bhCalculator data' });
        }
    },

    delete_bhCalculator_Account: async (req, res) => {
        try {
            const id = req.params._id;
            const existing = await bhCalculatorDbHandler.getbhCalculatorDetailsById(id);

            if (!existing) {
                return responseHelper.error(res, { msg: "Account does not exist." });
            }

            const deleted = await bhCalculatorDbHandler.updatebhCalculatorDetailsById(id, { deletestatus: true });
            if (!deleted) {
                return responseHelper.error(res, { msg: "Error while deleting the bhCalculator." });
            }

            return responseHelper.success(res, { msg: "bhCalculator deleted successfully." });
        } catch (error) {
            log.error('Failed to delete bhCalculator with error::', error);
            return responseHelper.error(res, { msg: 'Failed to delete bhCalculator.' });
        }
    },
 multiple_delete_admin_bhCalculator: async (req, res) => {
    try {
      let responseData = {};
      const _ids = req.body.ids;
  
   
      if (!Array.isArray(_ids) || _ids.length === 0) {
        responseData.msg = "Please provide an array of IDs in the 'ids' body param.";
        return responseHelper.error(res, responseData);
      }
  
      const deleteQuery = {
        _id: { $in: _ids },
      };
  
      const updateObj = {
        deletestatus: true,
      };
  
      const multipledelete = await bhCalculatorDbHandler.updatebhCalculatorByQuery(deleteQuery, updateObj);
  
      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }
  
      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete bhCalculator data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },

    update_admin_active_inactive_bhCalculator: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const result = await bhCalculatorDbHandler.updatebhCalculatorDetailsById(_id, update);
            if (!result) {
                return responseHelper.error(res, { msg: "bhCalculator not found" });
            }

            log.info('bhCalculator status updated:', result);
            return responseHelper.success(res, { msg: "bhCalculator status updated successfully." });
        } catch (error) {
            log.error('Failed to update bhCalculator with error::', error);
            return responseHelper.error(res, { msg: 'Failed to update bhCalculator' });
        }
    }
};
