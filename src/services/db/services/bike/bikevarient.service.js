'use strict';
const BikeVarientModel = require('../../models/bike/bike.variant');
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
 * METHODS FOR HANDLING BikeVarient MODEL QUERIES
 *********************************************/
class BikeVarient {
  constructor() {
    //if BikeVarient instance already exists then return
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._BikeVarientController = BikeVarientModel;
  }
  createBikeVarient(BikeVarientObj) {
    let model = new this._BikeVarientController(BikeVarientObj);
    return model.save(BikeVarientObj);
  }
  getBikeVarientDetailsByQuery(query, projection = {}) {
    return this._BikeVarientController
      .find(query, projection)
      .populate({
        path: 'vehicle_id',
        populate: deepBikePopulation
      })
      .populate('brand_id')
  }


  getBikeVarientDetailsById(BikeVarientId, projection) {
    if (projection) {
      return this._BikeVarientController.findOne({ _id: BikeVarientId }, projection)
        .populate({
          path: 'vehicle_id',
          populate: deepBikePopulation
        })
        .populate('brand_id')
    }
    return this._BikeVarientController.findOne({ _id: BikeVarientId })
      .populate({
        path: 'vehicle_id',
        populate: deepBikePopulation
      })
      .populate('brand_id')
  }
  updateBikeVarientDetailsById(BikeVarientId, updatedObj) {
    return this._BikeVarientController.findByIdAndUpdate(BikeVarientId, { $set: updatedObj });
  }
  updateBikeVarientByQuery(query, updatedObj, option) {
    return this._BikeVarientController.updateMany(query, { $set: updatedObj }, option);
  }
  deleteBikeVarientById(BikeVarientId) {
    return this._BikeVarientController.findByIdAndRemove(BikeVarientId);
  }
}
module.exports = new BikeVarient();
