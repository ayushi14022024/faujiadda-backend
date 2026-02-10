'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminOtherchargesController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const { query } = require('express');
const { Query } = require('mongoose');
const OtherchargesDbHandler = dbService.OtherCharges;
const { ObjectId } = require("mongodb");


const isValidOtherchargesActiveDelete = (item) => {
  const isValidRef = (ref) => {
    // Null, undefined, string, or ObjectId → valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === "string" ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    // Otherwise populated object → must be active & not deleted
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidStateArray = (states) => {
    if (!Array.isArray(states)) return true;
    return states.every((s) => isValidRef(s));
  };

  const isValidCityArray = (cities) => {
    if (!Array.isArray(cities)) return true;
    for (const c of cities) {
      if (!isValidRef(c)) return false; // city itself
      if (c?.state_id && !isValidRef(c.state_id)) return false; // city’s state_id
    }
    return true;
  };

  // Extract
  const states = item?.states_id ?? [];
  const cities = item?.cities_id ?? [];

  // Final validation
  if (!isValidStateArray(states)) return false;
  if (!isValidCityArray(cities)) return false;

  return true;
};

const isValidMyInactive = (item) => {
    if (item.deletestatus === false && item.activestatus === false) return true;
    return false
};

const isValidOtherchargesOnlyDelete = (item) =>{
  const isValidRef = (ref) => {
    // Null, undefined, string, or ObjectId → valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === "string" ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    // Otherwise populated object → must be active & not deleted
    return ref.deletestatus === false ;
  };

  const isValidStateArray = (states) => {
    if (!Array.isArray(states)) return true;
    return states.every((s) => isValidRef(s));
  };

  const isValidCityArray = (cities) => {
    if (!Array.isArray(cities)) return true;
    for (const c of cities) {
      if (!isValidRef(c)) return false; // city itself
      if (c?.state_id && !isValidRef(c.state_id)) return false; // city’s state_id
    }
    return true;
  };

  // Extract
  const states = item?.states_id ?? [];
  const cities = item?.cities_id ?? [];

  // Final validation
  if (!isValidStateArray(states)) return false;
  if (!isValidCityArray(cities)) return false;

  return true;
};
module.exports = {
    get_all_admin_Othercharges: async (req, res) => {
        try {
             const { cities_id, states_id ,bh_other_charges} = req.query;
    const query = { deletestatus: false };

    if (states_id) query.states_id = states_id;
    if (cities_id) query.cities_id = cities_id;
    if (bh_other_charges=="Yes") {
             query.bh_calculator = "Yes";
           const rawBHotherchargeList = await OtherchargesDbHandler.getOtherchargesDetailsByQuery(query);
            const OtherchargesforBHList = rawBHotherchargeList.filter(isValidOtherchargesActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: OtherchargesforBHList
            });


      
        }

            const rawList = await OtherchargesDbHandler.getOtherchargesDetailsByQuery(query);
            const OtherchargesList = rawList.filter(isValidOtherchargesActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: OtherchargesList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    get_all_admin_active_Othercharges: async (req, res) => {
        try {
            const stateId = req.body.states_id;

            const query = {
                deletestatus: false,
                activestatus: true
            }
            if (stateId) { query.states_id = stateId };

             if (req.query.bh_other_charges=="Yes") {
             query.bh_calculator = "Yes";
           const rawBHotherchargeList = await OtherchargesDbHandler.getOtherchargesDetailsByQuery(query);
            const OtherchargesforBHList = rawBHotherchargeList.filter(isValidOtherchargesActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: OtherchargesforBHList
            });


      
        }

            const rawList = await OtherchargesDbHandler.getOtherchargesDetailsByQuery(query);
            const OtherchargesList = rawList.filter(isValidOtherchargesActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: OtherchargesList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },


    add_admin_Othercharges: async (req, res) => {
        try {
              let responseData = {};
            const { tax_name,bh_calculator, states_id, description ,cities_id} = req.body;
  const newOthercharges = { tax_name,bh_calculator, states_id ,cities_id };
            if (description) newOthercharges.description = description;
          const query = {
  deletestatus: false,
  tax_name,
  states_id: { $in: states_id }  // agar koi bhi state match kare to aa jayega
};
            const existing = await OtherchargesDbHandler.getOtherchargesDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This Tax Name  already exists for the selected State for inactive record.";
                return responseHelper.error(res, responseData);
            }
          
            const OtherchargesActiveDeleteFiltered = existing.filter(isValidOtherchargesActiveDelete);

            if (OtherchargesActiveDeleteFiltered.length > 0) {
                responseData.msg = "This Tax Name already exists for the selected State.";
                return responseHelper.error(res, responseData);
            }

            const OtherchargesDeleteFiltered = existing.filter(isValidOtherchargesOnlyDelete);
            if (OtherchargesDeleteFiltered.length > 0) {
                responseData.msg = "This  Tax Name already exists for the selected State for inactive reference record.";
                return responseHelper.error(res, responseData);
            }

          const createdOthercharges = await OtherchargesDbHandler.createOthercharges(newOthercharges);
            if (!createdOthercharges) {
                return responseHelper.error(res, { msg: "Failed to create Othercharges." });
            }

            log.info('Othercharges created:', createdOthercharges);
            return responseHelper.success(res, { msg: "Othercharges created successfully." });
        } catch (error) {
            log.error('Failed to create Othercharges with error:', error);
            return responseHelper.error(res, { msg: 'Failed to create Othercharges.' });
        }
    },

    update_admin_Othercharges: async (req, res) => {
        try {
              let responseData = {};
            const { _id, tax_name,bh_calculator, states_id, description, cities_id} = req.body;
            const updateOthercharges = { tax_name,bh_calculator, states_id ,cities_id};
            if (description) updateOthercharges.description = description;


            const query = {
                deletestatus: false,
                tax_name,
                  states_id: { $in: states_id } , // agar koi bhi state match kare to aa jayega
                _id: { $ne: _id }
            };
            
            const existing = await OtherchargesDbHandler.getOtherchargesDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This Tax Name  already exists for the selected State for inactive record.";
                return responseHelper.error(res, responseData);
            }
            const OtherchargesActiveDeleteFiltered = existing.filter(isValidOtherchargesActiveDelete);

            if (OtherchargesActiveDeleteFiltered.length > 0) {
                responseData.msg = "This Tax Name already exists for the selected State.";
                return responseHelper.error(res, responseData);
            }

            const OtherchargesDeleteFiltered = existing.filter(isValidOtherchargesOnlyDelete);
            if (OtherchargesDeleteFiltered.length > 0) {
                responseData.msg = "This Tax Name already exists for the selected State for inactive reference record.";
                return responseHelper.error(res, responseData);
            }

            const updated = await OtherchargesDbHandler.updateOtherchargesDetailsById(_id, updateOthercharges);
            if (!updated) {
                return responseHelper.error(res, { msg: "Othercharges not found" });
            }

            log.info('Othercharges updated:', updated);
            return responseHelper.success(res, { msg: "Othercharges updated successfully." });
        } catch (error) {
            log.error('Failed to update Othercharges with error:', error);
            return responseHelper.error(res, { msg: 'Failed to update Othercharges.' });
        }
    },

    get_admin_single_Othercharges: async (req, res) => {
        try {
            const _id = req.params._id;
            const Othercharges = await OtherchargesDbHandler.getOtherchargesDetailsById(_id);


            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: Othercharges
            });
        } catch (error) {
            log.error('Failed to fetch Othercharges data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch Othercharges data' });
        }
    },

    delete_Othercharges_Account: async (req, res) => {
        try {
            const id = req.params._id;
            const existing = await OtherchargesDbHandler.getOtherchargesDetailsById(id);

            if (!existing) {
                return responseHelper.error(res, { msg: "Account does not exist." });
            }

            const deleted = await OtherchargesDbHandler.updateOtherchargesDetailsById(id, { deletestatus: true });
            if (!deleted) {
                return responseHelper.error(res, { msg: "Error while deleting the Othercharges." });
            }

            return responseHelper.success(res, { msg: "Othercharges deleted successfully." });
        } catch (error) {
            log.error('Failed to delete Othercharges with error::', error);
            return responseHelper.error(res, { msg: 'Failed to delete Othercharges.' });
        }
    },
 multiple_delete_admin_Othercharges: async (req, res) => {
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
  
      const multipledelete = await OtherchargesDbHandler.updateOtherchargesByQuery(deleteQuery, updateObj);
  
      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }
  
      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete Othercharges data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },

    update_admin_active_inactive_Othercharges: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const result = await OtherchargesDbHandler.updateOtherchargesDetailsById(_id, update);
            if (!result) {
                return responseHelper.error(res, { msg: "Othercharges not found" });
            }

            log.info('Othercharges status updated:', result);
            return responseHelper.success(res, { msg: "Othercharges status updated successfully." });
        } catch (error) {
            log.error('Failed to update Othercharges with error::', error);
            return responseHelper.error(res, { msg: 'Failed to update Othercharges' });
        }
    }
};
