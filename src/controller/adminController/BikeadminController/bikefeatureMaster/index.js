'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikefeatureMasterController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const featureMasterDbHandler = dbService.BikeFeatureMaster;
const { ObjectId } = require("mongodb");

const isValidFeatureMasterActiveDelete = (item) => {
  const featurecategory = item?.feature_category_id ?? null;
  const inputType = item?.input_type_id ?? null;

  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false && ref.activestatus === true;
  };

  if (!isValidRef(featurecategory)) return false;
  if (!isValidRef(inputType)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
  return false
};
const isValidFeatureMasterOnlyDelete = (item) => {
  const featurecategory = item?.feature_category_id ?? null;
  const inputType = item?.input_type_id ?? null;

  const isValidRef = (ref) => {
    if (ref === null || ref === undefined) return true;
    if (typeof ref === 'string' || ref instanceof ObjectId) return true;
    return ref.deletestatus === false ;
  };

  if (!isValidRef(featurecategory)) return false;
  if (!isValidRef(inputType)) return false;

  return true;
};
module.exports = {
  add_admin_featureMaster: async (req, res) => {
    try {
      let responseData = {};
      const {
        feature_category_id,
        input_type_id,
        feature_name,
        feature_description,
        assign_to,
        unit_type,
        unit_text,
        add_to_comparision,
        order,
        add_to_specs,
        image_alt_text, image_prefix, image_size,
      } = req.body;
      let icon = '';
      let image_path = '';
      if (req.file) {
        icon = `https://new.foujiadda.in/uploads/${req.file.filename}`;
        image_path = icon;
   }




      const namequery = { deletestatus: false, feature_name };
      const orderquery = { deletestatus: false, order ,feature_category_id};
      const namegetdata = await featureMasterDbHandler.getfeatureMasterDetailsByQuery(namequery);
      const ordergetdata = await featureMasterDbHandler.getfeatureMasterDetailsByQuery(orderquery);

      const MyInactivenamefiltered = namegetdata.filter(isValidMyInactive);
      if (MyInactivenamefiltered.length > 0) {
        responseData.msg = "This Feature Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const featurenameActiveDeleteFiltered = namegetdata.filter(isValidFeatureMasterActiveDelete);

      if (featurenameActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Name already exists";
        return responseHelper.error(res, responseData);
      }

      const featurenameDeleteFiltered = namegetdata.filter(isValidFeatureMasterOnlyDelete);
      if (featurenameDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const MyInactiveorderfiltered = ordergetdata.filter(isValidMyInactive);
      if (MyInactiveorderfiltered.length > 0) {
        responseData.msg = "This Feature Order already exists for selected Feature Category for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const featureorderctiveDeleteFiltered = ordergetdata.filter(isValidFeatureMasterActiveDelete);

      if (featureorderctiveDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Order already exists for selected Feature Category.";
        return responseHelper.error(res, responseData);
      }

      const featurorderDeleteFiltered = ordergetdata.filter(isValidFeatureMasterOnlyDelete);
      if (featurorderDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Order already exists for selected Feature Category for inactive reference record.";
        return responseHelper.error(res, responseData);
      }


      const newFeatureMaster = {
        feature_category_id,
        input_type_id,
        feature_name,
        feature_description,
        assign_to,
        unit_type,
        unit_text,
        add_to_comparision,
        order,
        add_to_specs
      };

      if (icon) {
        newFeatureMaster.icon = icon;
      }

      if (image_size) {
        newFeatureMaster.image_size = image_size;
      }
      if (image_path) {
        newFeatureMaster.image_path = image_path;
      }
      if (image_alt_text) {
        newFeatureMaster.image_alt_text = image_alt_text;
      }
      if (image_prefix) {
        newFeatureMaster.image_prefix = image_prefix;
      }



      const created = await featureMasterDbHandler.createfeatureMaster(newFeatureMaster);
      if (!created) return responseHelper.error(res, { msg: "Failed to create feature." });

      log.info('FeatureMaster created:', created);
      return responseHelper.success(res, { msg: "Feature created successfully." });
    } catch (error) {
      log.error('Error creating featureMaster:', error);
      return responseHelper.error(res, { msg: 'Failed to create featureMaster' });
    }
  },

  update_admin_featureMaster: async (req, res) => {
    try {
      let responseData = {};
      const {
        _id,
        feature_category_id,
        input_type_id,
        feature_name,
        feature_description,
        assign_to,
        add_to_comparision,
        unit_text,
        unit_type,
        order,
        add_to_specs,
        image_alt_text, image_prefix, image_size,
      } = req.body;


      let icon = '';

      let image_path = '';
      console.log(req.file);

      if (req.file) {
        icon = `https://new.foujiadda.in/uploads/${req.file.filename}`;

        image_path = icon;
      }


      const namequery = { deletestatus: false, feature_name, _id: { $ne: _id } };
      const orderquery = { deletestatus: false, order,feature_category_id, _id: { $ne: _id } };
      const namegetdata = await featureMasterDbHandler.getfeatureMasterDetailsByQuery(namequery);
      const ordergetdata = await featureMasterDbHandler.getfeatureMasterDetailsByQuery(orderquery);

      const MyInactivenamefiltered = namegetdata.filter(isValidMyInactive);
      if (MyInactivenamefiltered.length > 0) {
        responseData.msg = "This Feature Name  already exists for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const featurenameActiveDeleteFiltered = namegetdata.filter(isValidFeatureMasterActiveDelete);

      if (featurenameActiveDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Name already exists";
        return responseHelper.error(res, responseData);
      }

      const featurenameDeleteFiltered = namegetdata.filter(isValidFeatureMasterOnlyDelete);
      if (featurenameDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Name already exists  for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const MyInactiveorderfiltered = ordergetdata.filter(isValidMyInactive);
      if (MyInactiveorderfiltered.length > 0) {
        responseData.msg = "This Feature Order already exists for selected Feature Category for inactive record.";
        return responseHelper.error(res, responseData);
      }
      const featureorderctiveDeleteFiltered = ordergetdata.filter(isValidFeatureMasterActiveDelete);

      if (featureorderctiveDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Order already exists for selected Feature Category.";
        return responseHelper.error(res, responseData);
      }

      const featurorderDeleteFiltered = ordergetdata.filter(isValidFeatureMasterOnlyDelete);
      if (featurorderDeleteFiltered.length > 0) {
        responseData.msg = "This Feature Order already exists for selected Feature Category for inactive reference record.";
        return responseHelper.error(res, responseData);
      }

      const update = {
        feature_category_id,
        input_type_id,
        feature_name,
        feature_description,
        assign_to,
        unit_text,
        unit_type,
        add_to_comparision,
        order,
        add_to_specs,
        image_alt_text,
        image_prefix
      };
      
      if (icon) {
        update.icon = icon;
      }
      if (image_size) {
        update.image_size = image_size;
      }
      if (image_path) {
        update.image_path = image_path;
      }

      console.log(update, "update..............");

      const updated = await featureMasterDbHandler.updatefeatureMasterDetailsById(_id, update);
      if (!updated) return responseHelper.error(res, { msg: "Feature not found." });

      log.info('FeatureMaster updated:', updated);
      return responseHelper.success(res, { msg: "Feature updated successfully." });
    } catch (error) {
      log.error('Error updating featureMaster:', error);
      return responseHelper.error(res, { msg: 'Failed to update featureMaster' });
    }
  },

  get_admin_allfeatureMaster: async (req, res) => {
    try {

      const dataid = req.query;
      const query = { deletestatus: false };

      if (dataid.feature_category_id) query.feature_category_id = dataid.feature_category_id;
      const raw = await featureMasterDbHandler.getfeatureMasterDetailsByQuery(query);
      const filtered = raw.filter(isValidFeatureMasterActiveDelete);

      if (!filtered || filtered.length === 0) {
        return responseHelper.error(res, { msg: "No feature found." });
      }

      return responseHelper.success(res, { msg: "Data fetched successfully.", data: filtered });
    } catch (error) {
      log.error('Error fetching featureMaster:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch featureMaster' });
    }
  },

  get_admin_all_active_featureMaster: async (req, res) => {
    try {
      const raw = await featureMasterDbHandler.getfeatureMasterDetailsByQuery({ activestatus: true, deletestatus: false });
      const filtered = raw.filter(isValidFeatureMasterActiveDelete);

      if (!filtered || filtered.length === 0) {
        return responseHelper.error(res, { msg: "No active feature found." });
      }

      return responseHelper.success(res, { msg: "Data fetched successfully.", data: filtered });
    } catch (error) {
      log.error('Error fetching active featureMaster:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch active featureMaster' });
    }
  },

  get_admin_allfeatureMaster_by_assignto: async (req, res) => {
    try {


      const assign_to = req.params.assign;
      console.log(assign_to);
      const raw = await featureMasterDbHandler.getfeatureMasterDetailsByQuery({ deletestatus: false, activestatus: true, assign_to });


      const filtered = raw.filter(isValidFeatureMasterActiveDelete);

      if (!filtered || filtered.length === 0) {
        return responseHelper.error(res, { msg: "No feature found for given assign_to." });
      }

      return responseHelper.success(res, { msg: "Data fetched successfully.", data: filtered });
    } catch (error) {
      log.error('Error fetching feature by assign_to:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch featureMaster' });
    }
  },

  get_admin_single_featureMaster: async (req, res) => {
    try {
      const _id = req.params._id;
      const item = await featureMasterDbHandler.getfeatureMasterDetailsById(_id);


      return responseHelper.success(res, { msg: "Data fetched successfully.", data: item });
    } catch (error) {
      log.error('Error fetching single featureMaster:', error);
      return responseHelper.error(res, { msg: 'Failed to fetch featureMaster' });
    }
  },

  delete_admin_featureMaster: async (req, res) => {
    try {
      const _id = req.params._id;
      const deleted = await featureMasterDbHandler.updatefeatureMasterDetailsById(_id, { deletestatus: true });

      if (!deleted) {
        return responseHelper.error(res, { msg: "Feature not found." });
      }

      return responseHelper.success(res, { msg: "Feature deleted successfully.", data: deleted });
    } catch (error) {
      log.error('Error deleting featureMaster:', error);
      return responseHelper.error(res, { msg: 'Failed to delete featureMaster' });
    }
  },

  update_admin_active_inactive: async (req, res) => {
    try {
      const _id = req.body._id;
      const update = { activestatus: req.body.activestatus };

      const updated = await featureMasterDbHandler.updatefeatureMasterDetailsById(_id, update);
      if (!updated) return responseHelper.error(res, { msg: "Feature not found." });

      return responseHelper.success(res, { msg: "Feature status updated successfully." });
    } catch (error) {
      log.error('Error updating feature status:', error);
      return responseHelper.error(res, { msg: 'Failed to update featureMaster status' });
    }
  }
};
