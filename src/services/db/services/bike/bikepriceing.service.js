'use strict';
const BikePriceingModel = require('../../models/bike/bike.priceing');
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

class BikePriceing {
	constructor() {
		if (instance) return instance;
		this.instance = this;
		this._BikePriceingController = BikePriceingModel;
	}

	// Create: now expects an object with a `states` array
	createBikePriceing(BikePriceingObj) {
		let model = new this._BikePriceingController(BikePriceingObj);
		return model.save();
	}

	// Get All with populated nested structure
getBikePriceingDetailsByQuery(query, projection = {}, sort = {}) {
  return this._BikePriceingController
    .find(query, projection)
    .sort(sort)
    .populate('brand_id')
    .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate('states.state_id');
}

	// Get One by ID with the same structure
	getBikePriceingDetailsById(BikePriceingId, projection = {}) {
		return this._BikePriceingController
			.findOne({ _id: BikePriceingId }, projection)
		 .populate('brand_id')
    .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate('states.state_id');
	}

	// Update a single document
	updateBikePriceingDetailsById(BikePriceingId, updatedObj) {
		return this._BikePriceingController.findByIdAndUpdate(
			BikePriceingId,
			{ $set: updatedObj },
			{ new: true }
		);
	}

	// Bulk update
	updateBikePriceingByQuery(query, updatedObj, option = {}) {
		return this._BikePriceingController.updateMany(query, { $set: updatedObj }, option);
	}

	// Delete a document
	deleteBikePriceingById(BikePriceingId) {
		return this._BikePriceingController.findByIdAndRemove(BikePriceingId);
	}
}

module.exports = new BikePriceing();
