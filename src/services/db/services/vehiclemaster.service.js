'use strict';
const vehicleMasterModel = require('../models/vehicle.master');
let instance;

// Common deep population config

// const deepVehiclePopulation = [
//   { path: 'brand_id' },
//   { path: 'body_type_id' },
//   populateNested('similar_model', 2),
//   populateNested('compair_model', 2)
// ];

// // Helper function to generate nested population
// function populateNested(path, depth) {
//   if (depth === 0) return { path: path };

//   return {
//     path: path,
//     populate: [
//       { path: 'brand_id' },
//       { path: 'body_type_id' },
//       populateNested('similar_model', depth - 1),
//       populateNested('compair_model', depth - 1)
//     ]
//   };
// }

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


class vehicleMaster {
  constructor() {
    if (instance) return instance;
    instance = this;
    this._vehicleMasterController = vehicleMasterModel;
  }

  createvehicleMaster(data) {
    return new this._vehicleMasterController(data).save();
  }

  getvehicleMasterDetailsByQuery(query, projection = {}) {
    return this._vehicleMasterController.find(query, projection).lean()	
   .populate(deepVehiclePopulation);
  }

  getvehicleMasterDetailsById(id, projection) {
    return this._vehicleMasterController
      .findOne({ _id: id }, projection)
      .lean()
      .populate(deepVehiclePopulation);
  }

  updatevehicleMasterDetailsById(id, updatedObj) {
    return this._vehicleMasterController.findByIdAndUpdate(id, { $set: updatedObj });
  }

  updatevehicleMasterByQuery(query, updatedObj, option) {
    return this._vehicleMasterController.updateMany(query, { $set: updatedObj }, option);
  }

  deletevehicleMasterById(id) {
    return this._vehicleMasterController.findByIdAndRemove(id);
  }

  getvehicleMasterDetailsLimitPageByQuery(query, projection = {}, limit, skip) {
    return this._vehicleMasterController.find(query, projection)
      .skip(skip)
      .limit(limit)
      .populate(deepVehiclePopulation);
  }

  countVehicleMasterLimitPageByQuery(query) {
    return this._vehicleMasterController.countDocuments(query);
  }
}

module.exports = new vehicleMaster();
