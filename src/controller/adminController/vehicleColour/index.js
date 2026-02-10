'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleColourController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleColourDbHandler = dbService.VehicleColour;
const { ObjectId } = require("mongodb");

const isValidVehicleColourActiveDelete = (item) => {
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

  const isValidVehicle = (vehicle) => {
    if (vehicle === null || vehicle === undefined) return true;
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle.brand_id)) return false;
    if (!isValidRef(vehicle.body_type_id)) return false;
    if (!isValidModelArray(vehicle.similar_model)) return false;
    if (!isValidModelArray(vehicle.compair_model)) return false;
    return true;
  };

  const vehicle = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidVehicle(vehicle)) return false;
  if (!isValidRef(brand)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVehicleColourOnlyDelete = (item) => {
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

  const isValidVehicle = (vehicle) => {
    if (vehicle === null || vehicle === undefined) return true;
    if (!isValidRef(vehicle)) return false;
    if (!isValidRef(vehicle.brand_id)) return false;
    if (!isValidRef(vehicle.body_type_id)) return false;
    if (!isValidModelArray(vehicle.similar_model)) return false;
    if (!isValidModelArray(vehicle.compair_model)) return false;
    return true;
  };

  const vehicle = item?.vehicle_id ?? null;
  const brand = item?.brand_id ?? null;

  if (!isValidVehicle(vehicle)) return false;
  if (!isValidRef(brand)) return false;

  return true;
};

module.exports = {
  add_admin_vehicleColour: async (req, res) => {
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
      const existing = await vehicleColourDbHandler.getvehicleColourDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Colour Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const colourActiveDeleteFiltered = existing.filter(isValidVehicleColourActiveDelete);

      if (colourActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Colour Name already exists";
        return responseHelper.error(res, responseData);
      }

      const colourDeleteFiltered = existing.filter(isValidVehicleColourOnlyDelete);
      if (colourDeleteFiltered.length > 0) {
        responseData.msg = "This  Colour Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const data = await vehicleColourDbHandler.createvehicleColour({
        colour_name,
        colour_type,
        colour_code,
        vehicle_id,
        brand_id
      });

      if (!data) return responseHelper.error(res, { msg: 'Failed to create vehicleColour.' });

      log.info('vehicleColour created', data);
      return responseHelper.success(res, { msg: 'Vehicle colour created successfully.' });
    } catch (error) {
      log.error('Add vehicleColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to create vehicleColour' });
    }
  },

  update_admin_vehicleColour: async (req, res) => {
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
      const existing = await vehicleColourDbHandler.getvehicleColourDetailsByQuery(query);
      const MyInactiveiltered = existing.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Colour Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const colourActiveDeleteFiltered = existing.filter(isValidVehicleColourActiveDelete);

      if (colourActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Colour Name already exists";
        return responseHelper.error(res, responseData);
      }

      const colourDeleteFiltered = existing.filter(isValidVehicleColourOnlyDelete);
      if (colourDeleteFiltered.length > 0) {
        responseData.msg = "This  Colour Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }
      const updated = await vehicleColourDbHandler.updatevehicleColourDetailsById(_id, {
        colour_name,
        colour_type,
        colour_code,
        vehicle_id,
        brand_id
      });

      if (!updated) return responseHelper.error(res, { msg: 'Vehicle colour does not exist.' });

      log.info('vehicleColour updated', updated);
      return responseHelper.success(res, { msg: 'Vehicle colour updated successfully.' });
    } catch (error) {
      log.error('Update vehicleColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicleColour' });
    }
  },

  get_admin_allvehicleColour: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false };
      const { vehicle_id, brand_id } = req.query;
      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const results = await vehicleColourDbHandler.getvehicleColourDetailsByQuery(query);
      const valid = results.filter(isValidVehicleColourActiveDelete);

      if (valid.length === 0) return responseHelper.error(res, { msg: 'No such vehicle assign colour exists.' });

      return responseHelper.success(res, { msg: 'Data Fetched Successfully.', data: valid });
    } catch (error) {
      log.error('Get all vehicleColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleColour data' });
    }
  },

  get_admin_all_active_vehicleColour: async (req, res) => {
    try {
      const query = { deletestatus: false, activestatus: true };
      const { vehicle_id, brand_id } = req.query;
      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (brand_id) query.brand_id = brand_id;

      const results = await vehicleColourDbHandler.getvehicleColourDetailsByQuery(query);
      const valid = results.filter(isValidVehicleColourActiveDelete);

      if (valid.length === 0) return responseHelper.error(res, { msg: 'No such vehicle assign colour exists.' });

      return responseHelper.success(res, { msg: 'Data Fetched Successfully.', data: valid });
    } catch (error) {
      log.error('Get active vehicleColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleColour data' });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      const { _id, activestatus } = req.body;
      const updated = await vehicleColourDbHandler.updatevehicleColourDetailsById(_id, { activestatus });
      if (!updated) return responseHelper.error(res, { msg: 'vehicleColour not Exist' });
      return responseHelper.success(res, { msg: 'vehicleColour updated Successfully.' });
    } catch (error) {
      log.error('Toggle active vehicleColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to update vehicleColour' });
    }
  },

  delete_admin_vehicleColour: async (req, res) => {
    try {
      const { _id } = req.params;
      const deleted = await vehicleColourDbHandler.updatevehicleColourDetailsById(_id, { deletestatus: true });
      if (!deleted) return responseHelper.error(res, { msg: 'No Such vehicleColour exists' });
      return responseHelper.success(res, { msg: 'Data Deleted Successfully.' });
    } catch (error) {
      log.error('Delete vehicleColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to Delete vehicleColour data' });
    }
  },

  get_admin_single_vehicleColour: async (req, res) => {
    try {
      const _id = req.params._id;
      const data = await vehicleColourDbHandler.getvehicleColourDetailsById(_id);
      if (!data) return responseHelper.error(res, { msg: 'No Such vehicleColour exists' });
      return responseHelper.success(res, { msg: 'Data Fetched Successfully.', data });
    } catch (error) {
      log.error('Get single vehicleColour error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleColour data' });
    }
  }
  ,

  get_admin_allvehicleColour_withbrandvehiclename: async (req, res) => {
    try {
      let responseData = {};
      const query = { deletestatus: false, activestatus: true };
      console.log(req.query);

      const dataid = req.query;
      if (dataid.vehicle_id) query.vehicle_id = dataid.vehicle_id;
      if (dataid.brand_id) query.brand_id = dataid.brand_id;

      const vehicleColourRow = await vehicleColourDbHandler.getvehicleColourDetailsByQuery(query);
      const validVehicleColours = vehicleColourRow.filter(isValidVehicleColourActiveDelete);

      if (validVehicleColours.length === 0) {
        responseData.msg = "No such vehicle assign colour exists.";
        return responseHelper.error(res, responseData);
      }

      // Format colour_name with brand and vehicle
      const formattedVehicleColour = validVehicleColours.map((item) => {
        const brandName = item.brand_id?.brand_name || '';
        const vehicleName = item.vehicle_id?.vehicle_name || '';
        const colourName = item.colour_name || '';
        item.colour_name = `${colourName} (${brandName}, ${vehicleName})`;
        return item;
      });

      responseData.msg = "Data Fetched Successfully.";
      responseData.data = formattedVehicleColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch vehicleColour data with error::', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicleColour data' });
    }
  }


};
