'use strict';
const vehicleColourModel = require('../models/vehicle.colour');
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
 * METHODS FOR HANDLING vehicleColour MODEL QUERIES
 *********************************************/
class vehicleColour {
	constructor() {
		//if vehicleColour instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._vehicleColourController = vehicleColourModel;
	}
	createvehicleColour(vehicleColourObj) {
		let model = new this._vehicleColourController(vehicleColourObj);
		return model.save(vehicleColourObj);
	}
	getvehicleColourDetailsByQuery(query,projection = {}){
		return this._vehicleColourController.find(query, projection)
	 .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
   .populate('brand_id');
	} 

	getvehicleColourDetailsById(vehicleColourId, projection) {
		if (projection) {
			return this._vehicleColourController.findOne({ _id: vehicleColourId }, projection)
	 .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
   .populate('brand_id');
		}
		return this._vehicleColourController.findOne({ _id: vehicleColourId })
	 .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
   .populate('brand_id')
	}
	updatevehicleColourDetailsById(vehicleColourId, updatedObj) {
		return this._vehicleColourController.findByIdAndUpdate(vehicleColourId, { $set : updatedObj });
	}
	updatevehicleColourByQuery(query, updatedObj, option) {
		return this._vehicleColourController.updateMany(query, { $set: updatedObj }, option);
	}
	deletevehicleColourById(vehicleColourId) {
		return this._vehicleColourController.findByIdAndRemove(vehicleColourId);
	}
}
module.exports = new vehicleColour();
