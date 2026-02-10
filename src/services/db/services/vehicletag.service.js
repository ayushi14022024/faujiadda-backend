'use strict';
const vehicleTagModel = require('../models/vehicletag');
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

class vehicleTag {
  constructor() {
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._vehicleTagController = vehicleTagModel;
  }

  createvehicleTag(vehicleTagObj) {
    let model = new this._vehicleTagController(vehicleTagObj);
    return model.save(vehicleTagObj);
  }

  getvehicleTagDetailsByQuery(query, projection = {}) {
    return this._vehicleTagController
      .find(query, projection)
       .populate({
      path: 'brandmodels.brand_id'
    })
    .populate({
      path: 'brandmodels.models',
      populate: deepVehiclePopulation
    });
  }

  getvehicleTagDetailsById(vehicleTagId, projection) {
    const query = this._vehicleTagController.findOne({ _id: vehicleTagId });

    if (projection) {
      query.select(projection);
    }

    return query
     .populate({
      path: 'brandmodels.brand_id'
    })
    .populate({
      path: 'brandmodels.models',
      populate: deepVehiclePopulation
    });
  }

  updatevehicleTagDetailsById(vehicleTagId, updatedObj) {
    return this._vehicleTagController.findByIdAndUpdate(vehicleTagId, { $set: updatedObj });
  }

  updatevehicleTagByQuery(query, updatedObj, option) {
    return this._vehicleTagController.updateMany(query, { $set: updatedObj }, option);
  }

  deletevehicleTagById(vehicleTagId) {
    return this._vehicleTagController.findByIdAndRemove(vehicleTagId);
  }

  getvehicleTagDetailsLimitPageByQuery(query, projection = {}, limit, skip) {
    return this._vehicleTagController
      .find(query, projection)
      .limit(limit)
      .skip(skip)
       .populate({
      path: 'brandmodels.brand_id'
    })
    .populate({
      path: 'brandmodels.models',
      populate: deepVehiclePopulation
    });
  }

  countVehicleTagLimitPageByQuery(query) {
    return this._vehicleTagController.countDocuments(query);
  }
}

module.exports = new vehicleTag();
