
'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeAssignColourController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeAssignColourDbHandler = dbService.BikeAssignColour;
const { ObjectId } = require("mongodb");

const isValidBikeAssignColourActiveDelete = (item) => {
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

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };

  const isValidColour = (colour) => {
    if (colour === null || colour === undefined) return true;
    if (!isValidRef(colour)) return false;
    if (!isValidRef(colour.brand_id)) return false;
    if (!isValidBike(colour.vehicle_id)) return false;
    return true;
  };

  const brand = item?.brand_id;
  const Bike = item?.vehicle_id;
  const colour = item?.colour_id;

  if (!isValidRef(brand)) return false;
  if (!isValidBike(Bike)) return false;
  if (!isValidColour(colour)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidBikeAssignColourOnlyDelete = (item) => {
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

  const isValidBike = (Bike) => {
    if (Bike === null || Bike === undefined) return true;
    if (!isValidRef(Bike)) return false;
    if (!isValidRef(Bike.brand_id)) return false;
    if (!isValidRef(Bike.body_type_id)) return false;
    if (!isValidModelArray(Bike.similar_model)) return false;
    if (!isValidModelArray(Bike.compair_model)) return false;
    return true;
  };

  const isValidColour = (colour) => {
    if (colour === null || colour === undefined) return true;
    if (!isValidRef(colour)) return false;
    if (!isValidRef(colour.brand_id)) return false;
    if (!isValidBike(colour.vehicle_id)) return false;
    return true;
  };

  const brand = item?.brand_id;
  const Bike = item?.vehicle_id;
  const colour = item?.colour_id;

  if (!isValidRef(brand)) return false;
  if (!isValidBike(Bike)) return false;
  if (!isValidColour(colour)) return false;

  return true;
};
module.exports = {

  add_admin_BikeAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const { vehicle_id, brand_id, colour_id, image_alt_text, image_prefix, image_size, remark } = req.body;

      let vehicle_colour_image = '';
      let image_path = '';
      if (req.file) {
        vehicle_colour_image = `https://new.foujiadda.in/uploads/${req.file.filename}`;

        image_path = vehicle_colour_image;
      }

      const newBikeAssignColour = {
        vehicle_id: vehicle_id,
        brand_id: brand_id,
        colour_id: colour_id,
        remark: remark

      }
      if (vehicle_colour_image) {
        newBikeAssignColour.vehicle_colour_image = vehicle_colour_image;
      }

      if (image_size) {
        newBikeAssignColour.image_size = image_size;
      }
      if (image_path) {
        newBikeAssignColour.image_path = image_path;
      }
      if (image_alt_text) {
        newBikeAssignColour.image_alt_text = image_alt_text;
      }
      if (image_prefix) {
        newBikeAssignColour.image_prefix = image_prefix;
      }
      const data = await BikeAssignColourDbHandler.createBikeAssignColour(newBikeAssignColour)
      if (!data) {
        responseData.msg = "Some error"
        return responseHelper.error(res, responseData);

      }
      log.info('BikeAssignColour created in the database collection', data);
      responseData.msg = "BikeAssignColour created Successfully.";
      return responseHelper.success(res, responseData);





    } catch (error) {
      log.error('failed to create BikeAssignColour with error::', error);
      responseData.msg = 'failed to create BikeAssignColour';
      return responseHelper.error(res, responseData);
    }
  },


  get_admin_allBikeAssignColour: async (req, res) => {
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

      const BikeAssignColourRaw = await BikeAssignColourDbHandler.getBikeAssignColourDetailsByQuery(query);

      const BikeAssignColour = BikeAssignColourRaw.filter(isValidBikeAssignColourActiveDelete);
      if (BikeAssignColour.length === 0) {
        responseData.msg = "No such Bike assign colour exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeAssignColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch Bike assign colour data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch Bike assign colour data.' });
    }
  }
  ,
  get_admin_all_active_BikeAssignColour: async (req, res) => {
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

      const BikeAssignColourRaw = await BikeAssignColourDbHandler.getBikeAssignColourDetailsByQuery(query);
      const BikeAssignColour = BikeAssignColourRaw.filter(isValidBikeAssignColourActiveDelete);

      if (BikeAssignColour.length === 0) {
        responseData.msg = "No such Bike assign colour exists.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "Data fetched successfully.";
      responseData.data = BikeAssignColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch Bike assign colour data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch Bike assign colour data.' });
    }
  }
  ,
  get_admin_single_BikeAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeAssignColour = await BikeAssignColourDbHandler.getBikeAssignColourDetailsById(_id);
      if (!BikeAssignColour) {
        responseData.msg = "No Such BikeAssignColour exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Fetched Successfully.";
      responseData.data = BikeAssignColour;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to fetch  BikeAssignColour data with error::', error);
      responseData.msg = 'failed to fetch BikeAssignColour data'
      return responseHelper.error(res, responseData);
    }
  },

  delete_admin_BikeAssignColour: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeAssignColour = await BikeAssignColourDbHandler.updateBikeAssignColourDetailsById(_id, { deletestatus: true });
      if (!BikeAssignColour) {
        responseData.msg = "No Such BikeAssignColour exists"
        return responseHelper.error(res, responseData);
      }
      responseData.msg = "Data Deleted Successfully.";
      responseData.data = BikeAssignColour;
      return responseHelper.success(res, responseData);



    } catch (error) {
      log.error('failed to Deleted  BikeAssignColour data with error::', error);
      responseData.msg = 'failed to Delete BikeAssignColour data'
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

      const multipledelete = await BikeAssignColourDbHandler.updateBikeAssignColourByQuery(deleteQuery, updateObj);

      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }

      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete Bike pricing data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },
  update_admin_BikeAssignColour: async (req, res) => {
    try {
      log.info('Recieved request for add BikeAssignColour:', req.body);
      let responseData = {};
      const _id = req.body._id
      const { vehicle_id, brand_id, colour_id, image_alt_text, image_prefix, image_size, remark } = req.body;
      let vehicle_colour_image = '';

      let image_path = '';
      if (req.file) {
        vehicle_colour_image = `https://new.foujiadda.in/uploads/${req.file.filename}`;

        image_path = vehicle_colour_image;
      }

      const updateBikeAssignColour = {
        vehicle_id: vehicle_id,
        brand_id: brand_id,
        colour_id: colour_id,
        remark: remark,
        image_alt_text: image_alt_text,
        image_prefix: image_prefix
      }

      if (vehicle_colour_image) {
        updateBikeAssignColour.vehicle_colour_image = vehicle_colour_image;
      }
      if (image_size) {
        updateBikeAssignColour.image_size = image_size;
      }
      if (image_path) {
        updateBikeAssignColour.image_path = image_path;
      }
      // if (image_alt_text) {
      //   updateBikeAssignColour.image_alt_text = image_alt_text;
      // }
      // if (image_prefix) {
      //   updateBikeAssignColour.image_prefix = image_prefix;
      // }

      const data = await BikeAssignColourDbHandler.updateBikeAssignColourDetailsById(_id, updateBikeAssignColour);

      if (!data) {
        responseData.msg = "BikeAssignColour not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('BikeAssignColour updated in the database collection', data);
      responseData.msg = "BikeAssignColour updated Successfully.";
      return responseHelper.success(res, responseData);




    } catch (error) {
      log.error('failed to update BikeAssignColour with error::', error);
      responseData.msg = 'failed to update BikeAssignColour';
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

      const data = await BikeAssignColourDbHandler.updateBikeAssignColourDetailsById(_id, updateactive);
      if (!data) {
        responseData.msg = "BikeAssignColour not Exist"
        return responseHelper.error(res, responseData);
      }
      log.info('BikeAssignColour updated in the database collection', data);
      responseData.msg = "BikeAssignColour updated Successfully.";
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('failed to update BikeAssignColour with error::', error);
      responseData.msg = 'failed to update BikeAssignColour';
      return responseHelper.error(res, responseData);
    }
  }
};