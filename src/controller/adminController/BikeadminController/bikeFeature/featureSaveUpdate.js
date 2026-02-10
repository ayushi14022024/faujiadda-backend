
'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminfeatureMasterController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const featureMasterDbHandler = dbService.BikeFeatureMaster;
const BikeMasterModel = require('../../../../services/db/models/bike/bike.master');
const BikefeaturesModel = require('../../../../services/db/models/bike/bike.feature');

const processFeatureData = async (vehicle_id, variant_id, features ,brand_id) => {
  try {
    // Ensure null is saved when values are missing
    vehicle_id = vehicle_id || null;
    variant_id = variant_id || null;
     
    const query = {
      vehicle_id,
      variant_id,
      deletestatus: false,
    
    };

    let BikeFeature = await BikefeaturesModel.findOne(query);
  

    if (BikeFeature) {
      // Update existing record
      BikeFeature.features = features;
      await BikeFeature.save();
      return {
        success: true,
        message: 'Features updated successfully',
        data: BikeFeature,
      };
    } else {
      // Create new record
      const newBikeFeature = new BikefeaturesModel({
        vehicle_id,
        variant_id,
        features,
        brand_id
      });

      await newBikeFeature.save();

      return {
        success: true,
        message: 'Features created successfully',
        data: newBikeFeature,
      };
    }
  } catch (error) {
    console.error('Error in processFeatureData:', error);
    return { success: false, message: 'Internal Server Error' };
  }
};

module.exports = {
  processFeatureData,
};