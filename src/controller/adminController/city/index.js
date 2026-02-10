'use strict';
const logger = require('../../../services/logger');
const log = new logger('admincityController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const { query } = require('express');
const { Query } = require('mongoose');
const cityDbHandler = dbService.City;
const { ObjectId } = require("mongodb");


const isValidCityActiveDelete = (item) => {
    const isValidRef = (ref) => {
        if (ref === null || ref === undefined) return true;
        if (typeof ref === 'string' || ref instanceof ObjectId) return true;
        return ref.deletestatus === false && ref.activestatus === true;
    };

    const state = item?.state_id ?? null;

    if (!isValidRef(state)) {
        return false;
    }

    return true;
};
const isValidMyInactive = (item) => {
    if (item.deletestatus === false && item.activestatus === false) return true;
    return false
};

const isValidCityOnlyDelete = (item) => {
    const isValidRef = (ref) => {
        if (ref === null || ref === undefined) return true;
        if (typeof ref === 'string' || ref instanceof ObjectId) return true;
        return ref.deletestatus === false;
    };

    const state = item?.state_id ?? null;

    if (!isValidRef(state)) {
        return false;
    }

    return true;
};
module.exports = {
    get_all_admin_city: async (req, res) => {
        try {
            const rawList = await cityDbHandler.getcityDetailsByQuery({ deletestatus: false });
            const cityList = rawList.filter(isValidCityActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: cityList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    get_all_admin_active_city: async (req, res) => {
        try {
            const stateId = req.body.state_id;

            const query = {
                deletestatus: false,
                activestatus: true
            }
            if (stateId) { query.state_id = stateId };
            const rawList = await cityDbHandler.getcityDetailsByQuery(query);
            const cityList = rawList.filter(isValidCityActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: cityList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },


get_admin_allcity_stateId : async (req, res) => {
  try {
    let responseData = {};
    const query = {
      deletestatus: false,
      activestatus: true,
      state_id: req.params._id,
    };
  const cityraw = await cityDbHandler.getcityDetailsByQuery(query);
const cityFiltered = cityraw.filter(isValidCityActiveDelete);

    if (!cityFiltered.length) {
      responseData.msg = "No valid city data available for this state.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data Fetched Successfully.";
    responseData.data = cityFiltered;
    return responseHelper.success(res, responseData);

  } catch (error) {
    log.error('Failed to fetch City data with error:', error);
    return responseHelper.error(res, { msg: 'Failed to fetch City data' });
  }
},

    get_all_admin_Popular_city: async (req, res) => {
        try {
            const rawList = await cityDbHandler.getcityDetailsByQuery(
                { is_popular: true, deletestatus: false },
                { admin_password: 0 }
            );
            const cityList = rawList.filter(isValidCityActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: cityList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },
    
    get_all_user_app_Popular_city: async (req, res) => {
        try {
            const stateId = req.body.state_id;
            const query = {
                is_popular: true,
                deletestatus: false,
                activestatus: true
            }
            if (stateId) { query.state_id = stateId };
            const rawList = await cityDbHandler.getcityDetailsByQuery(query);
            const cityList = rawList.filter(isValidCityActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: cityList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    add_admin_city: async (req, res) => {
        try {
              let responseData = {};
            const { city_name, state_id, is_popular } = req.body;
            const name = city_name;
            const newCity = { city_name, name , state_id };
            if (is_popular) newCity.is_popular = is_popular;
            const query = {
                deletestatus: false,
                city_name,
                state_id,
            };
            const existing = await cityDbHandler.getcityDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This City Name  already exists for the selected State for inactive record.";
                return responseHelper.error(res, responseData);
            }
            const cityActiveDeleteFiltered = existing.filter(isValidCityActiveDelete);

            if (cityActiveDeleteFiltered.length > 0) {
                responseData.msg = "This City Name already exists for the selected State.";
                return responseHelper.error(res, responseData);
            }

            const cityDeleteFiltered = existing.filter(isValidCityOnlyDelete);
            if (cityDeleteFiltered.length > 0) {
                responseData.msg = "This  City Name already exists for the selected State for inactive reference record.";
                return responseHelper.error(res, responseData);
            }


            const createdCity = await cityDbHandler.createcity(newCity);
            if (!createdCity) {
                return responseHelper.error(res, { msg: "Failed to create city." });
            }

            log.info('City created:', createdCity);
            return responseHelper.success(res, { msg: "City created successfully." });
        } catch (error) {
            log.error('Failed to create city with error:', error);
            return responseHelper.error(res, { msg: 'Failed to create city.' });
        }
    },

    update_admin_city: async (req, res) => {
        try {
              let responseData = {};
            const { _id, city_name, state_id, is_popular } = req.body;
              const name = city_name;
            const updateCity = { city_name, state_id ,name};
            if (is_popular !== undefined) updateCity.is_popular = is_popular;


            const query = {
                deletestatus: false,
                city_name,
                state_id,
                _id: { $ne: _id }
            };
            const existing = await cityDbHandler.getcityDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This City Name  already exists for the selected State for inactive record.";
                return responseHelper.error(res, responseData);
            }
            const cityActiveDeleteFiltered = existing.filter(isValidCityActiveDelete);

            if (cityActiveDeleteFiltered.length > 0) {
                responseData.msg = "This City Name already exists for the selected State.";
                return responseHelper.error(res, responseData);
            }

            const cityDeleteFiltered = existing.filter(isValidCityOnlyDelete);
            if (cityDeleteFiltered.length > 0) {
                responseData.msg = "This  City Name already exists for the selected State for inactive reference record.";
                return responseHelper.error(res, responseData);
            }

            const updated = await cityDbHandler.updatecityDetailsById(_id, updateCity);
            if (!updated) {
                return responseHelper.error(res, { msg: "City not found" });
            }

            log.info('City updated:', updated);
            return responseHelper.success(res, { msg: "City updated successfully." });
        } catch (error) {
            log.error('Failed to update city with error:', error);
            return responseHelper.error(res, { msg: 'Failed to update city.' });
        }
    },

    get_admin_single_city: async (req, res) => {
        try {
            const _id = req.params._id;
            const city = await cityDbHandler.getcityDetailsById(_id);


            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: city
            });
        } catch (error) {
            log.error('Failed to fetch city data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch city data' });
        }
    },

    delete_city_Account: async (req, res) => {
        try {
            const id = req.params._id;
            const existing = await cityDbHandler.getcityDetailsById(id);

            if (!existing) {
                return responseHelper.error(res, { msg: "Account does not exist." });
            }

            const deleted = await cityDbHandler.updatecityDetailsById(id, { deletestatus: true });
            if (!deleted) {
                return responseHelper.error(res, { msg: "Error while deleting the city." });
            }

            return responseHelper.success(res, { msg: "City deleted successfully." });
        } catch (error) {
            log.error('Failed to delete city with error::', error);
            return responseHelper.error(res, { msg: 'Failed to delete city.' });
        }
    },

    update_admin_active_inactive_city: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const result = await cityDbHandler.updatecityDetailsById(_id, update);
            if (!result) {
                return responseHelper.error(res, { msg: "City not found" });
            }

            log.info('City status updated:', result);
            return responseHelper.success(res, { msg: "City status updated successfully." });
        } catch (error) {
            log.error('Failed to update city with error::', error);
            return responseHelper.error(res, { msg: 'Failed to update city' });
        }
    }
};
