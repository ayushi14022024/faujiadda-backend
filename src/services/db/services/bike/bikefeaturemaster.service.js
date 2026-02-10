'use strict';
const featureMasterModel = require('../../models/bike/bikefeature.master');
let instance;
/*********************************************
 * METHODS FOR HANDLING featureMaster MODEL QUERIES
 *********************************************/
class featureMaster {
	constructor() {
		//if featureMaster instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._featureMasterController = featureMasterModel;
	}
	createfeatureMaster(featureMasterObj) {
		let model = new this._featureMasterController(featureMasterObj);
		return model.save(featureMasterObj);
	}
	getfeatureMasterDetailsByQuery(query,projection = {}){
		return this._featureMasterController.find(query, projection).populate('feature_category_id').populate('input_type_id');
	} 

	getfeatureMasterDetailsById(featureMasterId, projection) {
		if (projection) {
			return this._featureMasterController.findOne({ _id: featureMasterId }, projection).populate('feature_category_id').populate('input_type_id');
		}
		return this._featureMasterController.findOne({ _id: featureMasterId }).populate('feature_category_id').populate('input_type_id');
	}
	updatefeatureMasterDetailsById(featureMasterId, updatedObj) {
		return this._featureMasterController.findByIdAndUpdate(featureMasterId, { $set : updatedObj });
	}
	updatefeatureMasterByQuery(query, updatedObj, option) {
		return this._featureMasterController.updateMany(query, { $set: updatedObj }, option);
	}
	deletefeatureMasterById(featureMasterId) {
		return this._featureMasterController.findByIdAndRemove(featureMasterId);
	}
}
module.exports = new featureMaster();
