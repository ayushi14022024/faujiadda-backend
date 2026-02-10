'use strict';
const roleModel = require('../models/role');
let instance;
/*********************************************
 * METHODS FOR HANDLING role MODEL QUERIES
 *********************************************/
class role {
	constructor() {
		//if role instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._roleController = roleModel;
	}
	createrole(roleObj) {
		let model = new this._roleController(roleObj);
		return model.save(roleObj);
	}
	getroleDetailsByQuery(query,projection = {}){
		return this._roleController.find(query, projection);
	} 

	getroleDetailsById(roleId, projection) {
		if (projection) {
			return this._roleController.findOne({ _id: roleId }, projection);
		}
		return this._roleController.findOne({ _id: roleId });
	}
	updateroleDetailsById(roleId, updatedObj) {
		return this._roleController.findByIdAndUpdate(roleId, { $set : updatedObj });
	}
	updateroleByQuery(query, updatedObj, option) {
		return this._roleController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteroleById(roleId) {
		return this._roleController.findByIdAndRemove(roleId);
	}
}
module.exports = new role();
