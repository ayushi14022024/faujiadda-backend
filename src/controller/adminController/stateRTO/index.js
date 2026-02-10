'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminStateRTOController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const { query } = require('express');
const { Query } = require('mongoose');
const StateRTODbHandler = dbService.StateRTO;
const { ObjectId } = require("mongodb");


const isValidStateRTOActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === "string" || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  // Check state_id
  const state = item?.state_id ?? null;
  if (!isValidRef(state)) {
    return false;
  }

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

const isValidStateRTOOnlyDelete = (item) =>{
    const isValidRef = (ref) => {
        if (ref === null || ref === undefined) return true;
        if (typeof ref === 'string' || ref instanceof ObjectId) return true;
        return ref.deletestatus === false;
    };

    // Check state_id
  const state = item?.state_id ?? null;
  if (!isValidRef(state)) {
    return false;
  }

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
    get_all_admin_StateRTO: async (req, res) => {
        try {
             const { fuel_type_id, state_id ,tax_id } = req.query;
    const query = { deletestatus: false };

    if (state_id) query.state_id = state_id;
    if (fuel_type_id) query.fuel_type_id = fuel_type_id;
 if (tax_id) query.tax_id = tax_id;
            const rawList = await StateRTODbHandler.getStateRTODetailsByQuery(query);
            const StateRTOList = rawList.filter(isValidStateRTOActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: StateRTOList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    get_all_admin_active_StateRTO: async (req, res) => {
        try {
            const stateId = req.body.state_id;

            const query = {
                deletestatus: false,
                activestatus: true
            }
            if (stateId) { query.state_id = stateId };
            const rawList = await StateRTODbHandler.getStateRTODetailsByQuery(query);
            const StateRTOList = rawList.filter(isValidStateRTOActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: StateRTOList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    add_admin_StateRTO: async (req, res) => {
        try {
              let responseData = {};
            const {  state_id, rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
                extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
              amountGroups,other_charges
            } = req.body;

         
          const newStateRTO = { state_id, rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
               extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
              amountGroups, other_charges};
            const query = {
                deletestatus: false,
                state_id,
                fuel_type_id
            };
            const existing = await StateRTODbHandler.getStateRTODetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected State and Fueltype for inactive record.";
                return responseHelper.error(res, responseData);
            }
          
            const StateRTOActiveDeleteFiltered = existing.filter(isValidStateRTOActiveDelete);

            if (StateRTOActiveDeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected State and Fueltype.";
                return responseHelper.error(res, responseData);
            }

            const StateRTODeleteFiltered = existing.filter(isValidStateRTOOnlyDelete);
            if (StateRTODeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected State and Fueltype for inactive reference record.";
                return responseHelper.error(res, responseData);
            }
          
 const createdStateRTO = await StateRTODbHandler.createStateRTO(newStateRTO);
            if (!createdStateRTO) {
                return responseHelper.error(res, { msg: "Failed to create StateRTO." });
            }

            log.info('StateRTO created:', createdStateRTO);
            return responseHelper.success(res, { msg: "StateRTO created successfully." });
        } catch (error) {
            log.error('Failed to create StateRTO with error:', error);
            return responseHelper.error(res, { msg: 'Failed to create StateRTO.' });
        }
    },

    update_admin_StateRTO: async (req, res) => {
        try {
              let responseData = {};
            const { _id, state_id, rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
            extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
                amountGroups,other_charges} = req.body;
            const updateStateRTO = {  state_id, rto_tax_calculated_on ,fuel_type_id,price_type,calculation_type,
               extra_surcharge,extra_surcharge_type,extra_surcharge_amount,rebate,rebate_type,rebate_amount,
                amountGroups,other_charges};
          
            const query = {
                deletestatus: false,
                fuel_type_id,
                state_id,
                _id: { $ne: _id }
            };
            const existing = await StateRTODbHandler.getStateRTODetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected State and Fueltype for inactive record.";
                return responseHelper.error(res, responseData);
            }
            const StateRTOActiveDeleteFiltered = existing.filter(isValidStateRTOActiveDelete);

            if (StateRTOActiveDeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected State and Fueltype.";
                return responseHelper.error(res, responseData);
            }

            const StateRTODeleteFiltered = existing.filter(isValidStateRTOOnlyDelete);
            if (StateRTODeleteFiltered.length > 0) {
                responseData.msg = "This RTO already exists for the selected State and Fueltype for inactive reference record.";
                return responseHelper.error(res, responseData);
            }
     const updated = await StateRTODbHandler.updateStateRTODetailsById(_id, updateStateRTO);
            if (!updated) {
                return responseHelper.error(res, { msg: "StateRTO not found" });
            }

            log.info('StateRTO updated:', updated);
            return responseHelper.success(res, { msg: "StateRTO updated successfully." });
        } catch (error) {
            log.error('Failed to update StateRTO with error:', error);
            return responseHelper.error(res, { msg: 'Failed to update StateRTO.' });
        }
    },

    get_admin_single_StateRTO: async (req, res) => {
        try {
            const _id = req.params._id;
            const StateRTO = await StateRTODbHandler.getStateRTODetailsById(_id);


            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: StateRTO
            });
        } catch (error) {
            log.error('Failed to fetch StateRTO data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch StateRTO data' });
        }
    },

    delete_StateRTO_Account: async (req, res) => {
        try {
            const id = req.params._id;
            const existing = await StateRTODbHandler.getStateRTODetailsById(id);

            if (!existing) {
                return responseHelper.error(res, { msg: "Account does not exist." });
            }

            const deleted = await StateRTODbHandler.updateStateRTODetailsById(id, { deletestatus: true });
            if (!deleted) {
                return responseHelper.error(res, { msg: "Error while deleting the StateRTO." });
            }

            return responseHelper.success(res, { msg: "StateRTO deleted successfully." });
        } catch (error) {
            log.error('Failed to delete StateRTO with error::', error);
            return responseHelper.error(res, { msg: 'Failed to delete StateRTO.' });
        }
    },
 multiple_delete_admin_StateRTO: async (req, res) => {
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
  
      const multipledelete = await StateRTODbHandler.updateStateRTOByQuery(deleteQuery, updateObj);
  
      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }
  
      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete StateRTO data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },

    update_admin_active_inactive_StateRTO: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const result = await StateRTODbHandler.updateStateRTODetailsById(_id, update);
            if (!result) {
                return responseHelper.error(res, { msg: "StateRTO not found" });
            }

            log.info('StateRTO status updated:', result);
            return responseHelper.success(res, { msg: "StateRTO status updated successfully." });
        } catch (error) {
            log.error('Failed to update StateRTO with error::', error);
            return responseHelper.error(res, { msg: 'Failed to update StateRTO' });
        }
    }
};
