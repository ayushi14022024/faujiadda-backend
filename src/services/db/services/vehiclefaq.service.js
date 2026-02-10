'use strict';
const vehicleFaqModel = require('../models/vehicle.faq');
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
 * METHODS FOR HANDLING vehicleFaq MODEL QUERIES
 *********************************************/
class vehicleFaq {
	constructor() {
		//if vehicleFaq instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._vehicleFaqController = vehicleFaqModel;
	}
	createvehicleFaq(vehicleFaqObj) {
		let model = new this._vehicleFaqController(vehicleFaqObj);
		return model.save(vehicleFaqObj);
	}
	getvehicleFaqDetailsByQuery(query,projection = {}){
		return this._vehicleFaqController.find(query, projection)
    .populate('brand_id')
	  .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
	} 

	getvehicleFaqDetailsById(vehicleFaqId, projection) {
		if (projection) {
			return this._vehicleFaqController.findOne({ _id: vehicleFaqId }, projection)
      .populate('brand_id')
      .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
		}
		return this._vehicleFaqController.findOne({ _id: vehicleFaqId })
    .populate('brand_id')
     .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
	}
	updatevehicleFaqDetailsById(vehicleFaqId, updatedObj) {
		return this._vehicleFaqController.findByIdAndUpdate(vehicleFaqId, { $set : updatedObj });
	}
	updatevehicleFaqByQuery(query, updatedObj, option) {
		return this._vehicleFaqController.updateMany(query, { $set: updatedObj }, option);
	}
	deletevehicleFaqById(vehicleFaqId) {
		return this._vehicleFaqController.findByIdAndRemove(vehicleFaqId);
	}

	getvehicleFaqDetailsLimitPageByQuery(query, limit, skip){
    return  this._vehicleFaqController.find(query).skip(skip).limit(limit)
    .populate('brand_id')
 .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
}

// Get total count of vehicle FAQ
countvehicleFaqDetailsByQuery(query){
    return  this._vehicleFaqController.countDocuments(query);
}
}
module.exports = new vehicleFaq();
