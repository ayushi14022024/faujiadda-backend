'use strict';
const entitlementModel = require('../models/entitlement');
let instance;
/*********************************************
 * METHODS FOR HANDLING entitlement MODEL QUERIES
 *********************************************/
class entitlement {
	constructor() {
		//if entitlement instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._entitlementController = entitlementModel;
	}
	createentitlement(entitlementObj) {
		let model = new this._entitlementController(entitlementObj);
		return model.save(entitlementObj);
	}
	getentitlementDetailsByQuery(query,projection = {}){
		return this._entitlementController.find(query, projection).populate('user_category_id');
	} 

	getentitlementDetailsById(entitlementId, projection) {
		if (projection) {
			return this._entitlementController.findOne({ _id: entitlementId }, projection).populate('user_category_id');
		}
		return this._entitlementController.findOne({ _id: entitlementId }).populate('user_category_id');
	}
	updateentitlementDetailsById(entitlementId, updatedObj) {
		return this._entitlementController.findByIdAndUpdate(entitlementId, { $set : updatedObj });
	}
	updateentitlementByQuery(query, updatedObj, option) {
		return this._entitlementController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteentitlementById(entitlementId) {
		return this._entitlementController.findByIdAndRemove(entitlementId);
	}
}
module.exports = new entitlement();
