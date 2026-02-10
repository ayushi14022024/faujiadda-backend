
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminfeatureMasterController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const featureMasterDbHandler = dbService.FeatureMaster;
const vehicleMasterModel = require('../../../services/db/models/vehicle.master');
const vehiclefeaturesModel = require('../../../services/db/models/vehicle.feature');

const processFeatureData = async (vehicle_id, sub_vehicle_id, variant_id, features ,brand_id) => {
  try {
    // Ensure null is saved when values are missing
    vehicle_id = vehicle_id || null;
    sub_vehicle_id = sub_vehicle_id || null;
    variant_id = variant_id || null;
     
    const query = {
      vehicle_id,
      sub_vehicle_id,
      variant_id,
      deletestatus: false,
    
    };

    let vehicleFeature = await vehiclefeaturesModel.findOne(query);
  

    if (vehicleFeature) {
      // Update existing record
      vehicleFeature.features = features;
      await vehicleFeature.save();
      return {
        success: true,
        message: 'Features updated successfully',
        data: vehicleFeature,
      };
    } else {
      // Create new record
      const newVehicleFeature = new vehiclefeaturesModel({
        vehicle_id,
        sub_vehicle_id,
        variant_id,
        features,
        brand_id
      });

      await newVehicleFeature.save();

      return {
        success: true,
        message: 'Features created successfully',
        data: newVehicleFeature,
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