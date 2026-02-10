'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminsubVehicleMasterController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const subVehicleMasterDbHandler = dbService.SubVehicleTag;
const { processFeatureData } = require('../vehicleFeature/featureSaveUpdate');
const { ObjectId } = require("mongodb");

const isValidSubVehicleActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m?.brand_id)) return false;
      if (!isValidRef(m?.body_type_id)) return false;
    }
    return true;
  };

  const vehicle = item?.vehicle_id ?? null;

  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle?.brand_id)) return false;
  if (!isValidRef(vehicle?.body_type_id)) return false;
  if (!isValidModelArray(vehicle?.similar_model)) return false;
  if (!isValidModelArray(vehicle?.compair_model)) return false;

  if (!isValidRef(item?.brand_id)) return false;
  if (!isValidRef(item?.fuel_type_id)) return false;
  if (!isValidRef(item?.transmission_id)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isValidSubVehicleOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    return ref.deletestatus === false ;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m?.brand_id)) return false;
      if (!isValidRef(m?.body_type_id)) return false;
    }
    return true;
  };

  const vehicle = item?.vehicle_id ?? null;

  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle?.brand_id)) return false;
  if (!isValidRef(vehicle?.body_type_id)) return false;
  if (!isValidModelArray(vehicle?.similar_model)) return false;
  if (!isValidModelArray(vehicle?.compair_model)) return false;

  if (!isValidRef(item?.brand_id)) return false;
  if (!isValidRef(item?.fuel_type_id)) return false;
  if (!isValidRef(item?.transmission_id)) return false;

  return true;
};

module.exports = {
  add_admin_subVehicleMaster: async (req, res) => {
    let responseData = {};
    try {
      const { sub_vehicle_name,engine_cc, vehicle_id, transmission_id, brand_id, fuel_type_id, features: rawFeatures } = req.body;
    const query = {
                          deletestatus: false ,
                     sub_vehicle_name
                      };
      const existing = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery(query);
          const MyInactiveiltered = existing.filter(isValidMyInactive);
                                  if(MyInactiveiltered.length>0){
                                            responseData.msg = "This Model Name  already exists for inactive record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                             const subvehicleActiveDeleteFiltered = existing.filter(isValidSubVehicleActiveDelete);
                                        
                                            if (subvehicleActiveDeleteFiltered.length > 0) {
                                              responseData.msg = "This Model Name already exists";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
                                          const submodelDeleteFiltered = existing.filter(isValidSubVehicleOnlyDelete);
                                          if (submodelDeleteFiltered.length > 0) {
                                              responseData.msg = "This Model Name already exists  for inactive reference record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
      const created = await subVehicleMasterDbHandler.createsubVehicleMaster({
        sub_vehicle_name,
        vehicle_id,
        transmission_id,
        brand_id,
        fuel_type_id,
        engine_cc
      });

      if (!created) {
        return responseHelper.error(res, { msg: 'Error saving sub model' });
      }

      const features = Array.isArray(rawFeatures)
        ? rawFeatures.map((f) => (typeof f === 'string' ? JSON.parse(f) : f)).filter(Boolean)
        : [];

      if (!features.length) return responseHelper.error(res, { msg: 'Features array is required.' });

      const featureIds = new Set();
      for (const f of features) {
        if (featureIds.has(f.feature_id)) return responseHelper.error(res, { msg: 'Duplicate feature_id is not allowed.' });
        featureIds.add(f.feature_id);
      }

      const featureResult = await processFeatureData(vehicle_id, created._id, null, features, null);
      if (!featureResult) return responseHelper.error(res, { msg: 'Failed to save features.' });

      log.info('Sub model created', created);
      return responseHelper.success(res, { msg: 'Sub Model created successfully' });
    } catch (err) {
      log.error('Add failed', err);
      return responseHelper.error(res, { msg: 'Failed to create sub model' });
    }
  },

  update_admin_subVehicleMaster: async (req, res) => {
    let responseData = {};
    try {
      const { _id, sub_vehicle_name,engine_cc, vehicle_id, transmission_id, brand_id, fuel_type_id, features: rawFeatures } = req.body;

  
     const query = {
                          deletestatus: false ,
                     sub_vehicle_name,
                        _id: { $ne: _id },
                      };
      const existing = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery(query);
          const MyInactiveiltered = existing.filter(isValidMyInactive);
                                  if(MyInactiveiltered.length>0){
                                            responseData.msg = "This Model Name  already exists for inactive record.";
                                              return responseHelper.error(res, responseData);
                                            }
                                             const subvehicleActiveDeleteFiltered = existing.filter(isValidSubVehicleActiveDelete);
                                        
                                            if (subvehicleActiveDeleteFiltered.length > 0) {
                                              responseData.msg = "This Model Name already exists";
                                              return responseHelper.error(res, responseData);
                                            }
                                        
                                          const submodelDeleteFiltered = existing.filter(isValidSubVehicleOnlyDelete);
                                          if (submodelDeleteFiltered.length > 0) {
                                              responseData.msg = "This Model Name already exists  for inactive reference record.";
                                              return responseHelper.error(res, responseData);
                                            }
      const updated = await subVehicleMasterDbHandler.updatesubVehicleMasterDetailsById(_id, {
        sub_vehicle_name,
        vehicle_id,
        transmission_id,
        brand_id,
        fuel_type_id,
        engine_cc
      });
      if (!updated) return responseHelper.error(res, { msg: 'Sub Model not found or update failed' });

      const features = Array.isArray(rawFeatures)
        ? rawFeatures.map((f) => (typeof f === 'string' ? JSON.parse(f) : f)).filter(Boolean)
        : [];

      if (!features.length) return responseHelper.error(res, { msg: 'Features array is required.' });

      const featureIds = new Set();
      for (const f of features) {
        if (featureIds.has(f.feature_id)) return responseHelper.error(res, { msg: 'Duplicate feature_id is not allowed.' });
        featureIds.add(f.feature_id);
      }

      const featureResult = await processFeatureData(vehicle_id, _id, null, features, null);
      if (!featureResult) return responseHelper.error(res, { msg: 'Failed to update features.' });

      log.info('Sub model updated', updated);
      return responseHelper.success(res, { msg: 'Sub Model updated successfully' });
    } catch (err) {
      log.error('Update failed', err);
      return responseHelper.error(res, { msg: 'Failed to update sub model' });
    }
  },

  get_admin_allsubVehicleMaster: async (req, res) => {
    try {
      let query = { deletestatus: false };
      const { vehicle_id, fuel_type_id, transmission_id, brand_id } = req.query;
      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (fuel_type_id) query.fuel_type_id = fuel_type_id;
      if (transmission_id) query.transmission_id = transmission_id;
      if (brand_id) query.brand_id = brand_id;

      const raw = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery(query);
      const filtered = raw.filter(isValidSubVehicleActiveDelete);
      if (!filtered.length) return responseHelper.error(res, { msg: 'No such Sub Model exists.' });
      return responseHelper.success(res, { msg: 'Data fetched successfully.', data: filtered });
    } catch (err) {
      log.error('Get all failed', err);
      return responseHelper.error(res, { msg: 'Failed to fetch Sub Models' });
    }
  },

  get_admin_all_active_subVehicleMaster: async (req, res) => {
    try {
      let query = { deletestatus: false, activestatus: true };
      const { vehicle_id, fuel_type_id, transmission_id, brand_id } = req.query;
      if (vehicle_id) query.vehicle_id = vehicle_id;
      if (fuel_type_id) query.fuel_type_id = fuel_type_id;
      if (transmission_id) query.transmission_id = transmission_id;
      if (brand_id) query.brand_id = brand_id;

      const raw = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsByQuery(query);
      const filtered = raw.filter(isValidSubVehicleActiveDelete);
      if (!filtered.length) return responseHelper.error(res, { msg: 'No such Sub Model exists.' });
      return responseHelper.success(res, { msg: 'Data fetched successfully.', data: filtered });
    } catch (err) {
      log.error('Get all active failed', err);
      return responseHelper.error(res, { msg: 'Failed to fetch Sub Models' });
    }
  },

  get_admin_single_subVehicleMaster: async (req, res) => {
    try {
      const _id = req.params._id;
      const doc = await subVehicleMasterDbHandler.getsubVehicleMasterDetailsById(_id);
      if (!doc) return responseHelper.error(res, { msg: 'No such Sub Model exists.' });
      return responseHelper.success(res, { msg: 'Data fetched successfully.', data: doc });
    } catch (err) {
      log.error('Get single failed', err);
      return responseHelper.error(res, { msg: 'Failed to fetch Sub Model' });
    }
  },

  delete_admin_subVehicleMaster: async (req, res) => {
    try {
      const _id = req.params._id;
      const deleted = await subVehicleMasterDbHandler.updatesubVehicleMasterDetailsById(_id, { deletestatus: true });
      if (!deleted) return responseHelper.error(res, { msg: 'No such Sub Model exists.' });
      return responseHelper.success(res, { msg: 'Data deleted successfully.', data: deleted });
    } catch (err) {
      log.error('Delete failed', err);
      return responseHelper.error(res, { msg: 'Failed to delete Sub Model' });
    }
  },

  multiple_delete_admin_subvehicle: async (req, res) => {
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
  
      const multipledelete = await subVehicleMasterDbHandler.updatesubVehicleMasterByQuery(deleteQuery, updateObj);
  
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
 
  update_admin_active_inactive: async (req, res) => {
    try {
      const { _id, activestatus } = req.body;
      const updated = await subVehicleMasterDbHandler.updatesubVehicleMasterDetailsById(_id, { activestatus });
      if (!updated) return responseHelper.error(res, { msg: 'Sub Model not exists' });
      return responseHelper.success(res, { msg: 'Sub Model updated successfully.', data: updated });
    } catch (err) {
      log.error('Activate/deactivate failed', err);
      return responseHelper.error(res, { msg: 'Failed to update Sub Model' });
    }
  },
};