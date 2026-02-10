'use strict';
const BikeAssignColourModel = require('../../models/bike/bikeassigncolour');
let instance;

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

/*********************************************
 * METHODS FOR HANDLING BikeAssignColour MODEL QUERIES
 *********************************************/
class BikeAssignColour {
  constructor() {
    //if BikeAssignColour instance already exists then return
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._BikeAssignColourController = BikeAssignColourModel;
  }
  createBikeAssignColour(BikeAssignColourObj) {
    let model = new this._BikeAssignColourController(BikeAssignColourObj);
    return model.save(BikeAssignColourObj);
  }
  getBikeAssignColourDetailsByQuery(query, projection = {}) {
    return this._BikeAssignColourController.find(query, projection)
     .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
      .populate('brand_id')
      .populate('colour_id');
  }

  getBikeAssignColourDetailsById(BikeAssignColourId, projection) {
    if (projection) {
      return this._BikeAssignColourController.findOne({ _id: BikeAssignColourId }, projection)
        .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
        .populate('brand_id')
        .populate('colour_id');
    }
    return this._BikeAssignColourController.findOne({ _id: BikeAssignColourId })
   .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
      .populate('brand_id')
      .populate('colour_id');
  }
  updateBikeAssignColourDetailsById(BikeAssignColourId, updatedObj) {
    return this._BikeAssignColourController.findByIdAndUpdate(BikeAssignColourId, { $set: updatedObj });
  }
  updateBikeAssignColourByQuery(query, updatedObj, option) {
    return this._BikeAssignColourController.updateMany(query, { $set: updatedObj }, option);
  }
  deleteBikeAssignColourById(BikeAssignColourId) {
    return this._BikeAssignColourController.findByIdAndRemove(BikeAssignColourId);
  }
}
module.exports = new BikeAssignColour();
