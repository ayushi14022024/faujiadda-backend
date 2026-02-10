'use strict';
const cityModel = require('../models/city');
let instance;
/*********************************************
 * METHODS FOR HANDLING city MODEL QUERIES
 *********************************************/
class city {
	constructor() {
		//if city instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._cityController = cityModel;
	}
	createcity(cityObj) {
		let model = new this._cityController(cityObj);
		return model.save(cityObj);
	}
	getcityDetailsByQuery(query,projection = {}){
		return this._cityController.find(query, projection).sort({ city_name: 1 }).populate('state_id');
	} 

	getcityDetailsById(cityId, projection) {
		if (projection) {
			return this._cityController.findOne({ _id: cityId }, projection).populate('state_id');
		}
		return this._cityController.findOne({ _id: cityId }).populate('state_id');
	}
	updatecityDetailsById(cityId, updatedObj) {
		return this._cityController.findByIdAndUpdate(cityId, { $set : updatedObj });
	}
	updatecityByQuery(query, updatedObj, option) {
		return this._cityController.updateMany(query, { $set: updatedObj }, option);
	}
	deletecityById(cityId) {
		return this._cityController.findByIdAndRemove(cityId);
	}
}
module.exports = new city();
