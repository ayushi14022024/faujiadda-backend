'use strict';
const PopularCompareBikeModel = require('../../models/bike/popularcomparebike');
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


function getVariantPopulation() {
  return [
    {
      path: 'vehicle_id',
      populate: deepBikePopulation
    },
       { path: 'brand_id' },
   
  ];
}


class PopularCompareBike {
  constructor() {
    if (instance) return instance;
    this._PopularCompareBikeController = PopularCompareBikeModel;
    instance = this;
  }

  createPopularCompareBike(PopularCompareBikeObj) {
    const model = new this._PopularCompareBikeController(PopularCompareBikeObj);
    return model.save();
  }

 getPopulateConfig() {
  return [
    {
      path: 'Bike1_details.vehicle_id',
      populate: deepBikePopulation
    },
    { path: 'Bike1_details.brand_id' },
    {
      path: 'Bike1_details.variant_id',
      populate: getVariantPopulation()
    },
    {
      path: 'Bike2_details.vehicle_id',
      populate: deepBikePopulation
    },
    { path: 'Bike2_details.brand_id' },
    {
      path: 'Bike2_details.variant_id',
      populate: getVariantPopulation()
    }
  ];
}

  getPopularCompareBikeDetailsByQuery(query, projection = {}) {
    return this._PopularCompareBikeController.find(query, projection).populate(this.getPopulateConfig())
    .lean();
  }

  getPopularCompareBikeDetailsById(PopularCompareBikeId, projection = {}) {
    return this._PopularCompareBikeController
      .findOne({ _id: PopularCompareBikeId }, projection)
      .populate(this.getPopulateConfig())
      .lean();
  }

  updatePopularCompareBikeDetailsById(PopularCompareBikeId, updatedObj) {
    return this._PopularCompareBikeController.findByIdAndUpdate(PopularCompareBikeId, { $set: updatedObj });
  }

  updatePopularCompareBikeByQuery(query, updatedObj, option) {
    return this._PopularCompareBikeController.updateMany(query, { $set: updatedObj }, option);
  }

  deletePopularCompareBikeById(PopularCompareBikeId) {
    return this._PopularCompareBikeController.findByIdAndRemove(PopularCompareBikeId);
  }

  
 getPopularCompairDetailsLimitPageByQuery(query, projection = {}, limit = 10, skip = 0) {
    return this._PopularCompareBikeController
        .find(query, projection)
        .populate(this.getPopulateConfig())
        .limit(limit)
        .skip(skip)
        .sort({ order: 1 })
        .lean();
	}

	// Count total records (for pagination)
	countpopularcompairBikeLimitPageByQuery(query) {
		return this._PopularCompareBikeController.countDocuments(query);
	}
}

module.exports = new PopularCompareBike();
