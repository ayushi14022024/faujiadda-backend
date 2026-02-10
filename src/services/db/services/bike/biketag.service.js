'use strict';
const BikeTagModel = require('../../models/bike/biketag');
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

class BikeTag {
  constructor() {
    if (instance) {
      return instance;
    }
    this.instance = this;
    this._BikeTagController = BikeTagModel;
  }

  createBikeTag(BikeTagObj) {
    let model = new this._BikeTagController(BikeTagObj);
    return model.save(BikeTagObj);
  }

  getBikeTagDetailsByQuery(query, projection = {}) {
    return this._BikeTagController
      .find(query, projection)
       .populate({
      path: 'brandmodels.brand_id'
    })
    .populate({
      path: 'brandmodels.models',
      populate: deepBikePopulation
    });
  }

  getBikeTagDetailsById(BikeTagId, projection) {
    const query = this._BikeTagController.findOne({ _id: BikeTagId });

    if (projection) {
      query.select(projection);
    }

    return query
     .populate({
      path: 'brandmodels.brand_id'
    })
    .populate({
      path: 'brandmodels.models',
      populate: deepBikePopulation
    });
  }

  updateBikeTagDetailsById(BikeTagId, updatedObj) {
    return this._BikeTagController.findByIdAndUpdate(BikeTagId, { $set: updatedObj });
  }

  updateBikeTagByQuery(query, updatedObj, option) {
    return this._BikeTagController.updateMany(query, { $set: updatedObj }, option);
  }

  deleteBikeTagById(BikeTagId) {
    return this._BikeTagController.findByIdAndRemove(BikeTagId);
  }

  getBikeTagDetailsLimitPageByQuery(query, projection = {}, limit, skip) {
    return this._BikeTagController
      .find(query, projection)
      .limit(limit)
      .skip(skip)
       .populate({
      path: 'brandmodels.brand_id'
    })
    .populate({
      path: 'brandmodels.models',
      populate: deepBikePopulation
    });
  }

  countBikeTagLimitPageByQuery(query) {
    return this._BikeTagController.countDocuments(query);
  }
}

module.exports = new BikeTag();
