'use strict';
const BikeMasterModel = require('../../models/bike/bike.master');
let instance;

// Common deep population config

// const deepBikePopulation = [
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


class BikeMaster {
  constructor() {
    if (instance) return instance;
    instance = this;
    this._BikeMasterController = BikeMasterModel;
  }

  createBikeMaster(data) {
    return new this._BikeMasterController(data).save();
  }

  getBikeMasterDetailsByQuery(query, projection = {}) {
    return this._BikeMasterController.find(query, projection).lean()		
   .populate(deepBikePopulation);
  }

  getBikeMasterDetailsById(id, projection) {
    return this._BikeMasterController
      .findOne({ _id: id }, projection)
      .lean()	
      .populate(deepBikePopulation);
  }

  updateBikeMasterDetailsById(id, updatedObj) {
    return this._BikeMasterController.findByIdAndUpdate(id, { $set: updatedObj });
  }

  updateBikeMasterByQuery(query, updatedObj, option) {
    return this._BikeMasterController.updateMany(query, { $set: updatedObj }, option);
  }

  deleteBikeMasterById(id) {
    return this._BikeMasterController.findByIdAndRemove(id);
  }

  getBikeMasterDetailsLimitPageByQuery(query, projection = {}, limit, skip) {
    return this._BikeMasterController.find(query, projection)
      .skip(skip)
      .limit(limit)
      .populate(deepBikePopulation);
  }

  countBikeMasterLimitPageByQuery(query) {
    return this._BikeMasterController.countDocuments(query);
  }
}

module.exports = new BikeMaster();
