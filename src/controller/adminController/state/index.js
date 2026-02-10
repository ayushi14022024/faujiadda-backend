'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminstateController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const stateDbHandler = dbService.State;

const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

  add_admin_state: async (req, res) => {
    try {
      let responseData = {};
      const { state_name, state_code } = req.body;
        const query = { deletestatus:false,state_name };
                  const getdata = await stateDbHandler.getstateDetailsByQuery(query);
                    const conflicts = getdata.filter(isConflict);
                  const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                 if (conflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "State name already exists." });
                             }
                             if (Inactiveconflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "State name already exists for inactive recore." });
                             }
const name = state_name;
      const newState = {
        name,
        state_name,
        state_code,
        activestatus: true,
        deletestatus: false,
      };

      const created = await stateDbHandler.createstate(newState);
      if (!created) {
        responseData.msg = "Failed to create state.";
        return responseHelper.error(res, responseData);
      }

      log.info('State created:', created);
      responseData.msg = "State created successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error creating state:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  update_admin_state: async (req, res) => {
    try {
      let responseData = {};
      const { _id, state_name, state_code } = req.body;

      const query = { deletestatus:false,state_name, _id: { $ne: _id } };
                  const getdata = await stateDbHandler.getstateDetailsByQuery(query);
                    const conflicts = getdata.filter(isConflict);
                  const Inactiveconflicts = getdata.filter(isValidMyInactive); 
                 if (conflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "State name already exists." });
                             }
                             if (Inactiveconflicts.length > 0) {
                                 return responseHelper.error(res, { msg: "State name already exists for inactive recore." });
                             }
          const name = state_name;                   
      const updated = await stateDbHandler.updatestateDetailsById(_id, {
        name,
        state_name,
        state_code
      });

      if (!updated) {
        responseData.msg = "State not found.";
        return responseHelper.error(res, responseData);
      }

      log.info('State updated:', updated);
      responseData.msg = "State updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error updating state:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_allstate: async (req, res) => {
    try {
      let responseData = {};
      const rawStates = await stateDbHandler.getstateDetailsByQuery({ deletestatus: false });

      responseData.msg = "Data fetched successfully.";
      responseData.data = rawStates;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching states:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_all_active_state: async (req, res) => {
    try {
      let responseData = {};
      const rawStates = await stateDbHandler.getstateDetailsByQuery({
        deletestatus: false,
        activestatus: true
      });

     
      responseData.msg = "Data fetched successfully.";
      responseData.data = rawStates;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching active states:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  get_admin_single_state: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const state = await stateDbHandler.getstateDetailsById(_id);

      if (!state || state.deletestatus) {
        responseData.msg = "No such state exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = state;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error fetching single state:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  delete_admin_state: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;

      const deleted = await stateDbHandler.updatestateDetailsById(_id, {
        deletestatus: true,
        activestatus: false
      });

      if (!deleted) {
        responseData.msg = "No such state exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "State deleted successfully.";
      responseData.data = deleted;
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error deleting state:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      let responseData = {};
      const { _id, activestatus } = req.body;

      const updated = await stateDbHandler.updatestateDetailsById(_id, { activestatus });

      if (!updated) {
        responseData.msg = "State not found.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "State updated successfully.";
      return responseHelper.success(res, responseData);

    } catch (error) {
      log.error('Error updating state status:', error);
      return responseHelper.error(res, { msg: 'Internal server error' });
    }
  }

};
