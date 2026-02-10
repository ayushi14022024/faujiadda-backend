'use strict';

const BikeFeatureModel = require('../../models/bike/bike.feature');
let instance;
// Recursive helper to deeply populate similar_model and compair_model
const deepBikePopulation = [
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
      populate: deepBikePopulation
    },
    { path: 'brand_id' },
   
  ];
}

// Sub Bike population structure
function getSubBikePopulation() {
  return [
    {
      path: 'vehicle_id',
      populate: deepBikePopulation
    },
    { path: 'transmission_id' },
    { path: 'fuel_type_id' },
    { path: 'brand_id' }
  ];
}

/*********************************************
 * METHODS FOR HANDLING BikeFeature MODEL QUERIES
 *********************************************/
class BikeFeature {
  constructor() {
    // Return existing instance if already created
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._BikeFeatureController = BikeFeatureModel;
  }

  // Create a new Bike feature entry
  createBikeFeature(BikeFeatureObj) {
    let model = new this._BikeFeatureController(BikeFeatureObj);
    return model.save(BikeFeatureObj);
  }

  // Get multiple Bike features with query and optional projection
getBikeFeatureDetailsByQuery(query, projection = {}) {
  return this._BikeFeatureController
    .find(query, projection)
    .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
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


  // Get a single Bike feature by ID with optional projection
  getBikeFeatureDetailsById(BikeFeatureId, projection) {
    if (projection) {
      return this._BikeFeatureController
        .findOne({ _id: BikeFeatureId }, projection)
         .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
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
    return this._BikeFeatureController
      .findOne({ _id: BikeFeatureId })
     .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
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

  // Update Bike feature by ID
  updateBikeFeatureDetailsById(BikeFeatureId, updatedObj) {
    return this._BikeFeatureController.findByIdAndUpdate(BikeFeatureId, { $set: updatedObj });
  }

  // Update Bike features by a query
  updateBikeFeatureByQuery(query, updatedObj, option) {
    return this._BikeFeatureController.updateMany(query, { $set: updatedObj }, option);
  }

  // Delete Bike feature by ID
  deleteBikeFeatureById(BikeFeatureId) {
    return this._BikeFeatureController.findByIdAndRemove(BikeFeatureId);
  }
}

module.exports = new BikeFeature();
