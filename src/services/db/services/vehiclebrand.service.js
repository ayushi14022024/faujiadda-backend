'use strict';
const vehicleBrandModel = require('../models/vehicle.brand');
let instance;
/*********************************************
 * METHODS FOR HANDLING vehicleBrand MODEL QUERIES
 *********************************************/
class vehicleBrand {
	constructor() {
		//if vehicleBrand instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._vehicleBrandController = vehicleBrandModel;
	}
	createvehicleBrand(vehicleBrandObj) {
		let model = new this._vehicleBrandController(vehicleBrandObj);
		return model.save(vehicleBrandObj);
	}
	getvehicleBrandDetailsByQuery(query,projection = {}){
		return this._vehicleBrandController.find(query, projection);
	} 

	getvehicleBrandDetailsById(vehicleBrandId, projection) {
		if (projection) {
			return this._vehicleBrandController.findOne({ _id: vehicleBrandId }, projection);
		}
		return this._vehicleBrandController.findOne({ _id: vehicleBrandId });
	}
	updatevehicleBrandDetailsById(vehicleBrandId, updatedObj) {
		return this._vehicleBrandController.findByIdAndUpdate(vehicleBrandId, { $set : updatedObj });
	}
	updatevehicleBrandByQuery(query, updatedObj, option) {
		return this._vehicleBrandController.updateMany(query, { $set: updatedObj }, option);
	}
	deletevehicleBrandById(vehicleBrandId) {
		return this._vehicleBrandController.findByIdAndRemove(vehicleBrandId);
	}

 getvehicleBrandDetailsLimitPageByQuery(query, projection = {}, limit = 10, skip = 0) {
    return this._vehicleBrandController
        .find(query, projection)
        .limit(limit)
        .skip(skip)
        .sort({ order: 1 });
	}

	// Count total records (for pagination)
	countVehicleBrandLimitPageByQuery(query) {
		return this._vehicleBrandController.countDocuments(query);
	}
	
}
module.exports = new vehicleBrand();
