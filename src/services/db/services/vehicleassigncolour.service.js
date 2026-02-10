'use strict';
const vehicleAssignColourModel = require('../models/vehicleassigncolour');
let instance;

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

/*********************************************
 * METHODS FOR HANDLING vehicleAssignColour MODEL QUERIES
 *********************************************/
class vehicleAssignColour {
  constructor() {
    //if vehicleAssignColour instance already exists then return
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._vehicleAssignColourController = vehicleAssignColourModel;
  }
  createvehicleAssignColour(vehicleAssignColourObj) {
    let model = new this._vehicleAssignColourController(vehicleAssignColourObj);
    return model.save(vehicleAssignColourObj);
  }
  getvehicleAssignColourDetailsByQuery(query, projection = {}) {
    return this._vehicleAssignColourController.find(query, projection)
     .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
      .populate('brand_id')
      .populate('colour_id');
  }

  getvehicleAssignColourDetailsById(vehicleAssignColourId, projection) {
    if (projection) {
      return this._vehicleAssignColourController.findOne({ _id: vehicleAssignColourId }, projection)
        .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
        .populate('brand_id')
        .populate('colour_id');
    }
    return this._vehicleAssignColourController.findOne({ _id: vehicleAssignColourId })
   .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
      .populate('brand_id')
      .populate('colour_id');
  }
  updatevehicleAssignColourDetailsById(vehicleAssignColourId, updatedObj) {
    return this._vehicleAssignColourController.findByIdAndUpdate(vehicleAssignColourId, { $set: updatedObj });
  }
  updatevehicleAssignColourByQuery(query, updatedObj, option) {
    return this._vehicleAssignColourController.updateMany(query, { $set: updatedObj }, option);
  }
  deletevehicleAssignColourById(vehicleAssignColourId) {
    return this._vehicleAssignColourController.findByIdAndRemove(vehicleAssignColourId);
  }
}
module.exports = new vehicleAssignColour();
