'use strict';
const stateModel = require('../models/state');
let instance;
/*********************************************
 * METHODS FOR HANDLING state MODEL QUERIES
 *********************************************/
class state {
	constructor() {
		//if state instance already exists then return
		if (instance) {
			return instance;
		}
		this.instance = this;
		this._stateController = stateModel;
	}
	createstate(stateObj) {
		let model = new this._stateController(stateObj);
		return model.save(stateObj);
	}
	getstateDetailsByQuery(query, projection = {}) {
		return this._stateController.find(query, projection).sort({ state_name: 1 });
	}


	getstateDetailsById(stateId, projection) {
		if (projection) {
			return this._stateController.findOne({ _id: stateId }, projection);
		}
		return this._stateController.findOne({ _id: stateId });
	}
	updatestateDetailsById(stateId, updatedObj) {
		return this._stateController.findByIdAndUpdate(stateId, { $set: updatedObj });
	}
	updatestateByQuery(query, updatedObj, option) {
		return this._stateController.updateMany(query, { $set: updatedObj }, option);
	}
	deletestateById(stateId) {
		return this._stateController.findByIdAndRemove(stateId);
	}
}
module.exports = new state();
