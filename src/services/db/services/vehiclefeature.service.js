'use strict';

const vehicleFeatureModel = require('../models/vehicle.feature');
let instance;
// Recursive helper to deeply populate similar_model and compair_model
const deepVehiclePopulation = [
  { path: 'brand_id' },
  { path: 'body_type_id' },
  {
    path: 'similar_model',
    populate: [
      { path: 'brand_id' },
      { path: 'body_type_id' },
      {
        path: 'similar_model',
        populate: [
          { path: 'brand_id' },
          { path: 'body_type_id' }
        ]
      },
      {
        path: 'compair_model',
        populate: [
          { path: 'brand_id' },
          { path: 'body_type_id' }
        ]
      }
    ]
  },
  {
    path: 'compair_model',
    populate: [
      { path: 'brand_id' },
      { path: 'body_type_id' },
      {
        path: 'similar_model',
        populate: [
          { path: 'brand_id' },
          { path: 'body_type_id' }
        ]
      },
      {
        path: 'compair_model',
        populate: [
          { path: 'brand_id' },
          { path: 'body_type_id' }
        ]
      }
    ]
  }
];


// Variant population structure
function getVariantPopulation() {
  return [
    {
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    },
    { path: 'sitting_id' },
    { path: 'brand_id' },
    {
      path: 'sub_vehicle_id',
      populate: [
        {
          path: 'vehicle_id',
          populate: deepVehiclePopulation
        },
        { path: 'transmission_id' },
        { path: 'fuel_type_id' },
        { path: 'brand_id' }
      ]
    }
  ];
}

// Sub vehicle population structure
function getSubVehiclePopulation() {
  return [
    {
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    },
    { path: 'transmission_id' },
    { path: 'fuel_type_id' },
    { path: 'brand_id' }
  ];
}

/*********************************************
 * METHODS FOR HANDLING vehicleFeature MODEL QUERIES
 *********************************************/
class vehicleFeature {
  constructor() {
    // Return existing instance if already created
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._vehicleFeatureController = vehicleFeatureModel;
  }

  // Create a new vehicle feature entry
  createvehicleFeature(vehicleFeatureObj) {
    let model = new this._vehicleFeatureController(vehicleFeatureObj);
    return model.save(vehicleFeatureObj);
  }

  // Get multiple vehicle features with query and optional projection
getvehicleFeatureDetailsByQuery(query, projection = {}) {
  return this._vehicleFeatureController
    .find(query, projection)
    .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate({
      path: 'sub_vehicle_id',
      populate: getSubVehiclePopulation()
    })
    .populate({
      path: 'features.feature_id',
      populate: [
        { path: 'feature_category_id' },
        { path: 'input_type_id' }
      ]
    })
    .populate('brand_id');
}


  // Get a single vehicle feature by ID with optional projection
  getvehicleFeatureDetailsById(vehicleFeatureId, projection) {
    if (projection) {
      return this._vehicleFeatureController
        .findOne({ _id: vehicleFeatureId }, projection)
         .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate({
      path: 'sub_vehicle_id',
      populate: getSubVehiclePopulation()
    })
    .populate({
      path: 'features.feature_id',
      populate: [
        { path: 'feature_category_id' },
        { path: 'input_type_id' }
      ]
    })
    .populate('brand_id');
    }
    return this._vehicleFeatureController
      .findOne({ _id: vehicleFeatureId })
     .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate({
      path: 'sub_vehicle_id',
      populate: getSubVehiclePopulation()
    })
    .populate({
      path: 'features.feature_id',
      populate: [
        { path: 'feature_category_id' },
        { path: 'input_type_id' }
      ]
    })
    .populate('brand_id');
  }

  // Update vehicle feature by ID
  updatevehicleFeatureDetailsById(vehicleFeatureId, updatedObj) {
    return this._vehicleFeatureController.findByIdAndUpdate(vehicleFeatureId, { $set: updatedObj });
  }

  // Update vehicle features by a query
  updatevehicleFeatureByQuery(query, updatedObj, option) {
    return this._vehicleFeatureController.updateMany(query, { $set: updatedObj }, option);
  }

  // Delete vehicle feature by ID
  deletevehicleFeatureById(vehicleFeatureId) {
    return this._vehicleFeatureController.findByIdAndRemove(vehicleFeatureId);
  }
}

module.exports = new vehicleFeature();
