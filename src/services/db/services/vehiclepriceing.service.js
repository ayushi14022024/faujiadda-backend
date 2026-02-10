'use strict';
const vehiclePriceingModel = require('../models/vehicle.priceing');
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

class vehiclePriceing {
	constructor() {
		if (instance) return instance;
		this.instance = this;
		this._vehiclePriceingController = vehiclePriceingModel;
	}

	// Create: now expects an object with a `states` array
	createvehiclePriceing(vehiclePriceingObj) {
		let model = new this._vehiclePriceingController(vehiclePriceingObj);
		return model.save();
	}

	// Get All with populated nested structure
getvehiclePriceingDetailsByQuery(query, projection = {}, sort = {}) {
  return this._vehiclePriceingController
    .find(query, projection)
    .sort(sort)
    .populate('brand_id')
    .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate('states.state_id');
}

	// Get One by ID with the same structure
	getvehiclePriceingDetailsById(vehiclePriceingId, projection = {}) {
		return this._vehiclePriceingController
			.findOne({ _id: vehiclePriceingId }, projection)
		 .populate('brand_id')
    .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate('states.state_id');
	}

	// Update a single document
	updatevehiclePriceingDetailsById(vehiclePriceingId, updatedObj) {
		return this._vehiclePriceingController.findByIdAndUpdate(
			vehiclePriceingId,
			{ $set: updatedObj },
			{ new: true }
		);
	}

	// Bulk update
	updatevehiclePriceingByQuery(query, updatedObj, option = {}) {
		return this._vehiclePriceingController.updateMany(query, { $set: updatedObj }, option);
	}

	// Delete a document
	deletevehiclePriceingById(vehiclePriceingId) {
		return this._vehiclePriceingController.findByIdAndRemove(vehiclePriceingId);
	}
}

module.exports = new vehiclePriceing();
