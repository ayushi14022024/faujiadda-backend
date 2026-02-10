
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleAssignColourController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleAssignColourDbHandler = dbService.VehicleAssignColour;
const { ObjectId } = require("mongodb");

const isValidVehicleAssignColourActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true; // Allow missing references
    if (typeof ref === 'string' || ref instanceof ObjectId) return true; // Unpopulated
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

  const isValidColour = (colour) => {
    if (colour === null || colour === undefined) return true;
    if (!isValidRef(colour)) return false;
    if (!isValidRef(colour.brand_id)) return false;
    if (!isValidVehicle(colour.vehicle_id)) return false;
    return true;
  };

  const brand = item?.brand_id;
  const vehicle = item?.vehicle_id;
  const colour = item?.colour_id;

  if (!isValidRef(brand)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidColour(colour)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVehicleAssignColourOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true; // Allow missing references
    if (typeof ref === 'string' || ref instanceof ObjectId) return true; // Unpopulated
    return ref.deletestatus === false ;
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

  const isValidColour = (colour) => {
    if (colour === null || colour === undefined) return true;
    if (!isValidRef(colour)) return false;
    if (!isValidRef(colour.brand_id)) return false;
    if (!isValidVehicle(colour.vehicle_id)) return false;
    return true;
  };

  const brand = item?.brand_id;
  const vehicle = item?.vehicle_id;
  const colour = item?.colour_id;

  if (!isValidRef(brand)) return false;
  if (!isValidVehicle(vehicle)) return false;
  if (!isValidColour(colour)) return false;

  return true;
};
module.exports = {

  add_admin_vehicleAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const { vehicle_id, brand_id, colour_id, image_alt_text, image_prefix, image_size, remark } = req.body;

      let vehicle_colour_image = '';
      let image_path = '';
      if (req.file) {
        vehicle_colour_image = `https://new.foujiadda.in/uploads/${req.file.filename}`;

        image_path = vehicle_colour_image;
      }

      const newvehicleAssignColour = {
        vehicle_id: vehicle_id,
        brand_id: brand_id,
        colour_id: colour_id,
        remark: remark

      }
      if (vehicle_colour_image) {
        newvehicleAssignColour.vehicle_colour_image = vehicle_colour_image;
      }

      if (image_size) {
        newvehicleAssignColour.image_size = image_size;
      }
      if (image_path) {
        newvehicleAssignColour.image_path = image_path;
      }
      if (image_alt_text) {
        newvehicleAssignColour.image_alt_text = image_alt_text;
      }
      if (image_prefix) {
        newvehicleAssignColour.image_prefix = image_prefix;
      }
      const data = await vehicleAssignColourDbHandler.createvehicleAssignColour(newvehicleAssignColour)
      if (!data) {
        responseData.msg = "Some error"
        return responseHelper.error(res, responseData);

      }
      log.info('vehicleAssignColour created in the database collection', data);
      responseData.msg = "vehicleAssignColour created Successfully.";
      return responseHelper.success(res, responseData);





    } catch (error) {
      log.error('failed to create vehicleAssignColour with error::', error);
      responseData.msg = 'failed to create vehicleAssignColour';
      return responseHelper.error(res, responseData);
    }
  },


  get_admin_allvehicleAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;

      const query = { deletestatus: false };

      if (dataid.vehicle_id) {
        query.vehicle_id = dataid.vehicle_id;

      }

      if (dataid.brand_id) {
        query.brand_id = dataid.brand_id;

      }

      const vehicleAssignColourRaw = await vehicleAssignColourDbHandler.getvehicleAssignColourDetailsByQuery(query);

      const vehicleAssignColour = vehicleAssignColourRaw.filter(isValidVehicleAssignColourActiveDelete);
      if (vehicleAssignColour.length === 0) {
        responseData.msg = "No such vehicle assign colour exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleAssignColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch vehicle assign colour data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle assign colour data.' });
    }
  }
  ,
  get_admin_all_active_vehicleAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const dataid = req.query;

      const query = { activestatus: true, deletestatus: false };

      if (dataid.vehicle_id) {
        query.vehicle_id = dataid.vehicle_id;

      }

      if (dataid.brand_id) {
        query.brand_id = dataid.brand_id;

      }

      const vehicleAssignColourRaw = await vehicleAssignColourDbHandler.getvehicleAssignColourDetailsByQuery(query);
      const vehicleAssignColour = vehicleAssignColourRaw.filter(isValidVehicleAssignColourActiveDelete);

      if (vehicleAssignColour.length === 0) {
        responseData.msg = "No such vehicle assign colour exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = vehicleAssignColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch vehicle assign colour data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch vehicle assign colour data.' });
    }
  }
  ,
  get_admin_single_vehicleAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleAssignColour = await vehicleAssignColourDbHandler.getvehicleAssignColourDetailsById(_id);
      if (!vehicleAssignColour) {
        responseData.msg = "No Such vehicleAssignColour exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Fetched Successfully.";
      responseData.data = vehicleAssignColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to fetch  vehicleAssignColour data with error::', error);
      responseData.msg = 'failed to fetch vehicleAssignColour data'
      return responseHelper.error(res, responseData);
    }
  },

  delete_admin_vehicleAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const vehicleAssignColour = await vehicleAssignColourDbHandler.updatevehicleAssignColourDetailsById(_id, { deletestatus: true });
      if (!vehicleAssignColour) {
        responseData.msg = "No Such vehicleAssignColour exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Deleted Successfully.";
      responseData.data = vehicleAssignColour;
      return responseHelper.success(res, responseData);



    } catch (error) {
      log.error('failed to Deleted  vehicleAssignColour data with error::', error);
      responseData.msg = 'failed to Delete vehicleAssignColour data'
      return responseHelper.error(res, responseData);
    }
  },
  multiple_delete_admin_assigncolour: async (req, res) => {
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

      const multipledelete = await vehicleAssignColourDbHandler.updatevehicleAssignColourByQuery(deleteQuery, updateObj);

      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete vehicle pricing data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },
  update_admin_vehicleAssignColour: async (req, res) => {
    try {
      log.info('Recieved request for add vehicleAssignColour:', req.body);
      let responseData = {};
      const _id = req.body._id
      const { vehicle_id, brand_id, colour_id, image_alt_text, image_prefix, image_size, remark } = req.body;
      let vehicle_colour_image = '';

      let image_path = '';
      if (req.file) {
        vehicle_colour_image = `https://new.foujiadda.in/uploads/${req.file.filename}`;

        image_path = vehicle_colour_image;
      }

      const updatevehicleAssignColour = {
        vehicle_id: vehicle_id,
        brand_id: brand_id,
        colour_id: colour_id,
        remark: remark,
        image_alt_text: image_alt_text,
        image_prefix: image_prefix
      }

      if (vehicle_colour_image) {
        updatevehicleAssignColour.vehicle_colour_image = vehicle_colour_image;
      }
      if (image_size) {
        updatevehicleAssignColour.image_size = image_size;
      }
      if (image_path) {
        updatevehicleAssignColour.image_path = image_path;
      }
      // if (image_alt_text) {
      //   updatevehicleAssignColour.image_alt_text = image_alt_text;
      // }
      // if (image_prefix) {
      //   updatevehicleAssignColour.image_prefix = image_prefix;
      // }

      const data = await vehicleAssignColourDbHandler.updatevehicleAssignColourDetailsById(_id, updatevehicleAssignColour);

      if (!data) {
        responseData.msg = "vehicleAssignColour not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('vehicleAssignColour updated in the database collection', data);
      responseData.msg = "vehicleAssignColour updated Successfully.";
      return responseHelper.success(res, responseData);




    } catch (error) {
      log.error('failed to update vehicleAssignColour with error::', error);
      responseData.msg = 'failed to update vehicleAssignColour';
      return responseHelper.error(res, responseData);
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {

      let responseData = {};
      const _id = req.body._id

      const updateactive = {
        activestatus: req.body.activestatus
      }

      const data = await vehicleAssignColourDbHandler.updatevehicleAssignColourDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "vehicleAssignColour not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('vehicleAssignColour updated in the database collection', data);
      responseData.msg = "vehicleAssignColour updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update vehicleAssignColour with error::', error);
      responseData.msg = 'failed to update vehicleAssignColour';
      return responseHelper.error(res, responseData);
    }
  }
};