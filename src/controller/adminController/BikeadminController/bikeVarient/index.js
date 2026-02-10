
'use strict';

const logger = require('../../../../services/logger');
const log = new logger('adminBikeVarientController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');

const BikeVarientDbHandler = dbService.BikeVarient;
const { ObjectId } = require("mongodb");

const isValidVariantActiveDelete = (item) => {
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

  const brand = item.brand_id;
  if (!isValidRef(brand)) return false;

  const Bike = item.vehicle_id;
  if (Bike === null || Bike === undefined) return true;
  if (!isValidRef(Bike)) return false;
  if (!isValidRef(Bike.brand_id)) return false;
  if (!isValidRef(Bike.body_type_id)) return false;
  if (!isValidModelArray(Bike.similar_model)) return false;
  if (!isValidModelArray(Bike.compair_model)) return false;

  
  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidVariantOnlyDelete = (item) => {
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

  const brand = item.brand_id;
  if (!isValidRef(brand)) return false;

  const Bike = item.vehicle_id;
  if (Bike === null || Bike === undefined) return true;
  if (!isValidRef(Bike)) return false;
  if (!isValidRef(Bike.brand_id)) return false;
  if (!isValidRef(Bike.body_type_id)) return false;
  if (!isValidModelArray(Bike.similar_model)) return false;
  if (!isValidModelArray(Bike.compair_model)) return false;

 
  return true;
};


module.exports = {
  add_admin_BikeVarient: async (req, res) => {
    try {
          let responseData = {};
      const { brand_id, vehicle_id, variant_name, index_number, CSD_toggle } = req.body;
      let icon = req.file ? `https://new.foujiadda.in/uploads/${req.file.filename}` : '';

      if (!vehicle_id || !variant_name || !index_number ||  !brand_id) {
        return responseHelper.error(res, { msg: "Brand Name, Model Name, Variant Name and Index Number are required." });
      }

      const namequery = {
        variant_name,
        vehicle_id,
        deletestatus: false
      }
      const indexquery = {
        index_number: { $regex: `^${index_number}$`, $options: "i" },
        deletestatus: false
      }
      const nameexisting = await BikeVarientDbHandler.getBikeVarientDetailsByQuery(namequery);
      const indexexisting = await BikeVarientDbHandler.getBikeVarientDetailsByQuery(indexquery);

      const MyInactiveiltered = nameexisting.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Variant Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const variantActiveDeleteFiltered = nameexisting.filter(isValidVariantActiveDelete);

      if (variantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists";
        return responseHelper.error(res, responseData);
      }

      const variantDeleteFiltered = nameexisting.filter(isValidVariantOnlyDelete);
      if (variantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const MyInactiveindexfiltered = indexexisting.filter(isValidMyInactive);
      if (MyInactiveindexfiltered.length > 0) {
        responseData.msg = "This Variant Index already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const indexvariantActiveDeleteFiltered = indexexisting.filter(isValidVariantActiveDelete);

      if (indexvariantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists";
        return responseHelper.error(res, responseData);
      }

      const indexvariantDeleteFiltered = indexexisting.filter(isValidVariantOnlyDelete);
      if (indexvariantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const newVariant = { vehicle_id, variant_name, index_number, CSD_toggle, brand_id, icon };
    
      const created = await BikeVarientDbHandler.createBikeVarient(newVariant);
      if (!created) return responseHelper.error(res, { msg: "Failed to create Bike variant." });

      return responseHelper.success(res, { msg: "Bike variant created successfully." });
    } catch (error) {
      log.error('Failed to create Bike variant:', error);
      return responseHelper.error(res, { msg: 'Failed to create Bike variant' });
    }
  },

  update_admin_BikeVarient: async (req, res) => {
    try {
          let responseData = {};
      const { _id, brand_id, vehicle_id, variant_name,  index_number, CSD_toggle } = req.body;
      let icon = req.file ? `https://new.foujiadda.in/uploads/${req.file.filename}` : '';

      if (!_id || !vehicle_id || !variant_name || !index_number || !brand_id) {
        return responseHelper.error(res, { msg: "ID, Brand Name, Model Name, Variant Name and Index Number are required." });
      }


      const namequery = {
        variant_name,
        vehicle_id,
        deletestatus: false,
        _id: { $ne: _id }
      }
      const indexquery = {
        index_number: { $regex: `^${index_number}$`, $options: "i" },
        deletestatus: false,
        _id: { $ne: _id }
      }
      const nameexisting = await BikeVarientDbHandler.getBikeVarientDetailsByQuery(namequery);
      const indexexisting = await BikeVarientDbHandler.getBikeVarientDetailsByQuery(indexquery);

      const MyInactiveiltered = nameexisting.filter(isValidMyInactive);
      if (MyInactiveiltered.length > 0) {
        responseData.msg = "This Variant Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const variantActiveDeleteFiltered = nameexisting.filter(isValidVariantActiveDelete);

      if (variantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists";
        return responseHelper.error(res, responseData);
      }

      const variantDeleteFiltered = nameexisting.filter(isValidVariantOnlyDelete);
      if (variantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const MyInactiveindexfiltered = indexexisting.filter(isValidMyInactive);
      if (MyInactiveindexfiltered.length > 0) {
        responseData.msg = "This Variant Index already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const indexvariantActiveDeleteFiltered = indexexisting.filter(isValidVariantActiveDelete);

      if (indexvariantActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists";
        return responseHelper.error(res, responseData);
      }

      const indexvariantDeleteFiltered = indexexisting.filter(isValidVariantOnlyDelete);
      if (indexvariantDeleteFiltered.length > 0) {
        responseData.msg = "This Variant Index already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const updatedData = { vehicle_id, variant_name, index_number, CSD_toggle, brand_id };
      if (icon) updatedData.icon = icon;

      const updated = await BikeVarientDbHandler.updateBikeVarientDetailsById(_id, updatedData);
      if (!updated) return responseHelper.error(res, { msg: "Bike Variant does not exist." });

      return responseHelper.success(res, { msg: "Bike Variant updated successfully." });
    } catch (error) {
      log.error('Failed to update BikeVariant:', error);
      return responseHelper.error(res, { msg: 'Failed to update BikeVariant' });
    }
  },

  get_admin_allBikeVarient_by_BikeId: async (req, res) => {
    try {
      const query = { deletestatus: false };
      if (req.query.vehicle_id) query.vehicle_id = req.query.vehicle_id;

      const raw = await BikeVarientDbHandler.getBikeVarientDetailsByQuery(query);
      const filtered = raw.filter(isValidVariantActiveDelete).map((item) => {
        if (item.variant_name && item.index_number !== undefined) {
          item.variant_name = `${item.variant_name}, ${item.index_number}`;
        }
        return item;
      });

      if (!filtered.length) return responseHelper.error(res, { msg: "No such BikeVarient exists" });
      return responseHelper.success(res, { msg: "Data fetched successfully.", data: filtered });
    } catch (error) {
      log.error('Failed to fetch BikeVarient data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeVarient data' });
    }
  },

  get_admin_all_active_BikeVarient_by_BikeId: async (req, res) => {
    try {
      const query = { deletestatus: false, activestatus: true };
      if (req.query.vehicle_id) query.vehicle_id = req.query.vehicle_id;

      const raw = await BikeVarientDbHandler.getBikeVarientDetailsByQuery(query);
      const filtered = raw.filter(isValidVariantActiveDelete).map((item) => {
        if (item.variant_name && item.index_number !== undefined) {
          item.variant_name = `${item.variant_name}, ${item.index_number}`;
        }
        return item;
      });

      if (!filtered.length) return responseHelper.error(res, { msg: "No such BikeVarient exists" });
      return responseHelper.success(res, { msg: "Data fetched successfully.", data: filtered });
    } catch (error) {
      log.error('Failed to fetch BikeVarient data:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeVarient data' });
    }
  }
  ,
  get_admin_single_BikeVarient: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeVarient = await BikeVarientDbHandler.getBikeVarientDetailsById(_id);

      if (!BikeVarient || BikeVarient.deletestatus === true) {
        responseData.msg = 'No Such BikeVarient exists';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data Fetched Successfully.';
      responseData.data = BikeVarient;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to fetch BikeVarient with error:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch BikeVarient data' });
    }
  },

  delete_admin_BikeVarient: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.params._id;
      const BikeVarient = await BikeVarientDbHandler.updateBikeVarientDetailsById(_id, { deletestatus: true });

      if (!BikeVarient) {
        responseData.msg = 'No Such BikeVarient exists';
        return responseHelper.error(res, responseData);
      }

      responseData.msg = 'Data Deleted Successfully.';
      responseData.data = BikeVarient;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to delete BikeVarient with error:', error);
      return responseHelper.error(res, { msg: 'Failed to delete BikeVarient data' });
    }
  },
  multiple_delete_admin_Bikevariant: async (req, res) => {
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

      const multipledelete = await BikeVarientDbHandler.updateBikeVarientByQuery(deleteQuery, updateObj);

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
  update_admin_active_inactive: async (req, res) => {
    try {
      let responseData = {};
      const _id = req.body._id;
      const update = { activestatus: req.body.activestatus };

      const updated = await BikeVarientDbHandler.updateBikeVarientDetailsById(_id, update);

      if (!updated) {
        responseData.msg = 'BikeVarient not Exist';
        return responseHelper.error(res, responseData);
      }

      log.info('BikeVarient updated status in DB', updated);
      responseData.msg = 'BikeVarient updated Successfully.';
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error('Failed to update BikeVarient status with error:', error);
      return responseHelper.error(res, { msg: 'Failed to update BikeVarient' });
    }
  },

};
