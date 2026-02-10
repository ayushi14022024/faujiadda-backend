'use strict';
const PopularCompareCarModel = require('../models/popularcomparecar');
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


function getVariantPopulation() {
  return [
    {
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    },
    { path: 'sitting_id' },
       { path: 'brand_id' },
    {
      path: 'sub_vehicle_id',
      populate: [
        {
          path: 'vehicle_id',
          populate: deepVehiclePopulation
        },
        { path: 'transmission_id' },
        { path: 'fuel_type_id' },
        { path: 'brand_id' }
      ]
    }
  ];
}


class PopularCompareCar {
  constructor() {
    if (instance) return instance;
    this._PopularCompareCarController = PopularCompareCarModel;
    instance = this;
  }

  createPopularCompareCar(PopularCompareCarObj) {
    const model = new this._PopularCompareCarController(PopularCompareCarObj);
    return model.save();
  }

 getPopulateConfig() {
  return [
    {
      path: 'car1_details.vehicle_id',
      populate: deepVehiclePopulation
    },
    { path: 'car1_details.brand_id' },
    {
      path: 'car1_details.variant_id',
      populate: getVariantPopulation()
    },
    {
      path: 'car2_details.vehicle_id',
      populate: deepVehiclePopulation
    },
    { path: 'car2_details.brand_id' },
    {
      path: 'car2_details.variant_id',
      populate: getVariantPopulation()
    }
  ];
}

  getPopularCompareCarDetailsByQuery(query, projection = {}) {
    return this._PopularCompareCarController.find(query, projection).populate(this.getPopulateConfig())
    .lean();
  }

  getPopularCompareCarDetailsById(PopularCompareCarId, projection = {}) {
    return this._PopularCompareCarController
      .findOne({ _id: PopularCompareCarId }, projection)
      .populate(this.getPopulateConfig())
      .lean();
  }

  updatePopularCompareCarDetailsById(PopularCompareCarId, updatedObj) {
    return this._PopularCompareCarController.findByIdAndUpdate(PopularCompareCarId, { $set: updatedObj });
  }

  updatePopularCompareCarByQuery(query, updatedObj, option) {
    return this._PopularCompareCarController.updateMany(query, { $set: updatedObj }, option);
  }

  deletePopularCompareCarById(PopularCompareCarId) {
    return this._PopularCompareCarController.findByIdAndRemove(PopularCompareCarId);
  }

  
 getPopularCompairDetailsLimitPageByQuery(query, projection = {}, limit = 10, skip = 0) {
    return this._PopularCompareCarController
        .find(query, projection)
        .populate(this.getPopulateConfig())
        .limit(limit)
        .skip(skip)
        .sort({ order: 1 })
        .lean();
	}

	// Count total records (for pagination)
	countpopularcompaircarLimitPageByQuery(query) {
		return this._PopularCompareCarController.countDocuments(query);
	}
}

module.exports = new PopularCompareCar();
