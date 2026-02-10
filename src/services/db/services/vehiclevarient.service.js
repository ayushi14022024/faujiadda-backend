'use strict';
const vehicleVarientModel = require('../models/vehicle.variant');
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
 * METHODS FOR HANDLING vehicleVarient MODEL QUERIES
 *********************************************/
class vehicleVarient {
  constructor() {
    //if vehicleVarient instance already exists then return
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._vehicleVarientController = vehicleVarientModel;
  }
  createvehicleVarient(vehicleVarientObj) {
    let model = new this._vehicleVarientController(vehicleVarientObj);
    return model.save(vehicleVarientObj);
  }
  getvehicleVarientDetailsByQuery(query, projection = {}) {
    return this._vehicleVarientController
      .find(query, projection)
      .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
  .populate({
  path: 'sub_vehicle_id',
  populate: [
    {
          path: 'vehicle_id',
          populate: deepVehiclePopulation  // <--- Reused here too
        },
    { path: 'transmission_id' },
    { path: 'fuel_type_id' },
    { path: 'brand_id' },
  ]
})
      .populate('sitting_id')
 .populate('brand_id')
  }


  getvehicleVarientDetailsById(vehicleVarientId, projection) {
    if (projection) {
      return this._vehicleVarientController.findOne({ _id: vehicleVarientId }, projection)
    .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
  .populate({
  path: 'sub_vehicle_id',
  populate: [
    {
          path: 'vehicle_id',
          populate: deepVehiclePopulation  // <--- Reused here too
        },
    { path: 'transmission_id' },
    { path: 'fuel_type_id' },
    { path: 'brand_id' },
  ]
})
      .populate('sitting_id')
 .populate('brand_id')
    }
    return this._vehicleVarientController.findOne({ _id: vehicleVarientId })
     .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
  .populate({
  path: 'sub_vehicle_id',
  populate: [
    {
          path: 'vehicle_id',
          populate: deepVehiclePopulation  // <--- Reused here too
        },
    { path: 'transmission_id' },
    { path: 'fuel_type_id' },
    { path: 'brand_id' },
  ]
})
      .populate('sitting_id')
 .populate('brand_id')
  }
  updatevehicleVarientDetailsById(vehicleVarientId, updatedObj) {
    return this._vehicleVarientController.findByIdAndUpdate(vehicleVarientId, { $set: updatedObj });
  }
  updatevehicleVarientByQuery(query, updatedObj, option) {
    return this._vehicleVarientController.updateMany(query, { $set: updatedObj }, option);
  }
  deletevehicleVarientById(vehicleVarientId) {
    return this._vehicleVarientController.findByIdAndRemove(vehicleVarientId);
  }
}
module.exports = new vehicleVarient();
