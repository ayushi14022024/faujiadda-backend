'use strict';
const idvcalculatorModel = require('../models/idvcalculator');
let instance;
/*********************************************
 * METHODS FOR HANDLING idvcalculator MODEL QUERIES
 *********************************************/
class idvcalculator {
	constructor() {
		//if idvcalculator instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._idvcalculatorController = idvcalculatorModel;
	}
	createidvcalculator(idvcalculatorObj) {
		let model = new this._idvcalculatorController(idvcalculatorObj);
		return model.save(idvcalculatorObj);
	}
	getidvcalculatorDetailsByQuery(query,projection = {}){
		return this._idvcalculatorController.find(query, projection);
	} 

	getidvcalculatorDetailsById(idvcalculatorId, projection) {
		if (projection) {
			return this._idvcalculatorController.findOne({ _id: idvcalculatorId }, projection);
		}
		return this._idvcalculatorController.findOne({ _id: idvcalculatorId });
	}
	updateidvcalculatorDetailsById(idvcalculatorId, updatedObj) {
		return this._idvcalculatorController.findByIdAndUpdate(idvcalculatorId, { $set : updatedObj });
	}
	updateidvcalculatorByQuery(query, updatedObj, option) {
		return this._idvcalculatorController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteidvcalculatorById(idvcalculatorId) {
		return this._idvcalculatorController.findByIdAndRemove(idvcalculatorId);
	}
}
module.exports = new idvcalculator();
