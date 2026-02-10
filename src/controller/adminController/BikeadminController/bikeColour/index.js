'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeColourController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeColourDbHandler = dbService.BikeColour;
const { ObjectId } = require("mongodb");

const isValidBikeColourActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m.brand_id)) return false;
      if (!isValidRef(m.body_type_id)) return false;
    }
    return true;
  };

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };

  const Bike = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidBike(Bike)) return false;
  if (!isValidRef(brand)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidBikeColourOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m.brand_id)) return false;
      if (!isValidRef(m.body_type_id)) return false;
    }
    return true;
  };

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };

  const Bike = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidBike(Bike)) return false;
  if (!isValidRef(brand)) return false;

  return true;
};

module.exports = {
  add_admin_BikeColour: async (req, res) => {
    try {
      let responseData = {};
      let { colour_name, colour_type, colour_code, vehicle_id, brand_id } = req.body;

      if (typeof colour_code === 'string') {
        try {
          colour_code = JSON.parse(colour_code);
        } catch {
          return responseHelper.error(res, { msg: 'colour_code must be a valid JSON array.' });
        }
      }

      if (!['Single Tone', 'Dual Tone'].includes(colour_type)) {
        return responseHelper.error(res, { msg: "Invalid colour_type. Must be 'Single Tone' or 'Dual Tone'." });
      }

      if (!Array.isArray(colour_code)) {
        return responseHelper.error(res, { msg: 'colour_code must be an array.' });
      }

      if ((colour_type === 'Single Tone' && colour_code.length !== 1) ||
        (colour_type === 'Dual Tone' && colour_code.length !== 2)) {
        return responseHelper.error(res, { msg: `Invalid number of colour codes for ${colour_type}.` });
      }

      const query = {
        deletestatus: false,
        colour_name
      };
      const existing = await BikeColourDbHandler.getBikeColourDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Colour Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const colourActiveDeleteFiltered = existing.filter(isValidBikeColourActiveDelete);

      if (colourActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Colour Name already exists";
        return responseHelper.error(res, responseData);
      }

      const colourDeleteFiltered = existing.filter(isValidBikeColourOnlyDelete);
      if (colourDeleteFiltered.length > 0) {
        responseData.msg = "This  Colour Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const data = await BikeColourDbHandler.createBikeColour({
        colour_name,
        colour_type,
        colour_code,
        vehicle_id,
        brand_id
      });

      if (!data) return responseHelper.error(res, { msg: 'Failed to create BikeColour.' });

      log.info('BikeColour created', data);
      return responseHelper.success(res, { msg: 'Bike colour created successfully.' });
    } catch (error) {
      log.error('Add BikeColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to create BikeColour' });
    }
  },

  update_admin_BikeColour: async (req, res) => {
    try {
      let responseData = {};
      const { _id, colour_name, colour_type, colour_code: rawCode, vehicle_id, brand_id } = req.body;

      let colour_code = rawCode;
      if (typeof rawCode === 'string') {
        try {
          colour_code = JSON.parse(rawCode);
        } catch {
          return responseHelper.error(res, { msg: 'Invalid JSON in colour_code.' });
        }
      }

      if (!['Single Tone', 'Dual Tone'].includes(colour_type)) {
        return responseHelper.error(res, { msg: "Invalid colour_type. Must be 'Single Tone' or 'Dual Tone'." });
      }

      if (!Array.isArray(colour_code)) {
        return responseHelper.error(res, { msg: 'colour_code must be an array.' });
      }

      if ((colour_type === 'Single Tone' && colour_code.length !== 1) ||
        (colour_type === 'Dual Tone' && colour_code.length !== 2)) {
        return responseHelper.error(res, { msg: `Invalid number of colour codes for ${colour_type}.` });
      }



      const query = {
        deletestatus: false,
        colour_name,
        _id: { $ne: _id }
      };
      const existing = await BikeColourDbHandler.getBikeColourDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Colour Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const colourActiveDeleteFiltered = existing.filter(isValidBikeColourActiveDelete);

      if (colourActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Colour Name already exists";
        return responseHelper.error(res, responseData);
      }

      const colourDeleteFiltered = existing.filter(isValidBikeColourOnlyDelete);
      if (colourDeleteFiltered.length > 0) {
        responseData.msg = "This  Colour Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }
      const updated = await BikeColourDbHandler.updateBikeColourDetailsById(_id, {
        colour_name,
        colour_type,
        colour_code,
        vehicle_id,
        brand_id
      });

      if (!updated) return responseHelper.error(res, { msg: 'Bike colour does not exist.' });

      log.info('BikeColour updated', updated);
      return responseHelper.success(res, { msg: 'Bike colour updated successfully.' });
    } catch (error) {
      log.error('Update BikeColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to update BikeColour' });
    }
  },

  get_admin_allBikeColour: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false };
      const { vehicle_id, brand_id } = req.query;
      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const results = await BikeColourDbHandler.getBikeColourDetailsByQuery(query);
      const valid = results.filter(isValidBikeColourActiveDelete);

      if (valid.length === 0) return responseHelper.error(res, { msg: 'No such Bike assign colour exists.' });

      return responseHelper.success(res, { msg: 'Data Fetched Successfully.', data: valid });
    } catch (error) {
      log.error('Get all BikeColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeColour data' });
    }
  },

  get_admin_all_active_BikeColour: async (req, res) => {
    try {
      const query = { deletestatus: false, activestatus: true };
      const { vehicle_id, brand_id } = req.query;
      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const results = await BikeColourDbHandler.getBikeColourDetailsByQuery(query);
      const valid = results.filter(isValidBikeColourActiveDelete);

      if (valid.length === 0) return responseHelper.error(res, { msg: 'No such Bike assign colour exists.' });

      return responseHelper.success(res, { msg: 'Data Fetched Successfully.', data: valid });
    } catch (error) {
      log.error('Get active BikeColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeColour data' });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      const { _id, activestatus } = req.body;
      const updated = await BikeColourDbHandler.updateBikeColourDetailsById(_id, { activestatus });
      if (!updated) return responseHelper.error(res, { msg: 'BikeColour not Exist' });
      return responseHelper.success(res, { msg: 'BikeColour updated Successfully.' });
    } catch (error) {
      log.error('Toggle active BikeColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to update BikeColour' });
    }
  },

  delete_admin_BikeColour: async (req, res) => {
    try {
      const { _id } = req.params;
      const deleted = await BikeColourDbHandler.updateBikeColourDetailsById(_id, { deletestatus: true });
      if (!deleted) return responseHelper.error(res, { msg: 'No Such BikeColour exists' });
      return responseHelper.success(res, { msg: 'Data Deleted Successfully.' });
    } catch (error) {
      log.error('Delete BikeColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to Delete BikeColour data' });
    }
  },

  get_admin_single_BikeColour: async (req, res) => {
    try {
      const _id = req.params._id;
      const data = await BikeColourDbHandler.getBikeColourDetailsById(_id);
      if (!data) return responseHelper.error(res, { msg: 'No Such BikeColour exists' });
      return responseHelper.success(res, { msg: 'Data Fetched Successfully.', data });
    } catch (error) {
      log.error('Get single BikeColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeColour data' });
    }
  }
  ,

  get_admin_allBikeColour_withbrandBikename: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false, activestatus: true };
      console.log(req.query);

      const dataid = req.query;
      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.brand_id) query.brand_id = dataid.brand_id;

      const BikeColourRow = await BikeColourDbHandler.getBikeColourDetailsByQuery(query);
      const validBikeColours = BikeColourRow.filter(isValidBikeColourActiveDelete);

      if (validBikeColours.length === 0) {
        responseData.msg = "No such Bike assign colour exists.";
        return responseHelper.error(res, responseData);
      }

      // Format colour_name with brand and Bike
      const formattedBikeColour = validBikeColours.map((item) => {
        const brandName = item.brand_id?.brand_name || '';
        const BikeName = item.vehicle_id?.vehicle_name || '';
        const colourName = item.colour_name || '';
        item.colour_name = `${colourName} (${brandName}, ${BikeName})`;
        return item;
      });

      responseData.msg = "Data Fetched Successfully.";
      responseData.data = formattedBikeColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch BikeColour data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeColour data' });
    }
  }


};
