'use strict';
const BikeBrandModel = require('../../models/bike/bike.brand');
let instance;
/*********************************************
 * METHODS FOR HANDLING BikeBrand MODEL QUERIES
 *********************************************/
class BikeBrand {
	constructor() {
		//if BikeBrand instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._BikeBrandController = BikeBrandModel;
	}
	createBikeBrand(BikeBrandObj) {
		let model = new this._BikeBrandController(BikeBrandObj);
		return model.save(BikeBrandObj);
	}
	getBikeBrandDetailsByQuery(query,projection = {}){
		return this._BikeBrandController.find(query, projection);
	} 

	getBikeBrandDetailsById(BikeBrandId, projection) {
		if (projection) {
			return this._BikeBrandController.findOne({ _id: BikeBrandId }, projection);
		}
		return this._BikeBrandController.findOne({ _id: BikeBrandId });
	}
	updateBikeBrandDetailsById(BikeBrandId, updatedObj) {
		return this._BikeBrandController.findByIdAndUpdate(BikeBrandId, { $set : updatedObj });
	}
	updateBikeBrandByQuery(query, updatedObj, option) {
		return this._BikeBrandController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteBikeBrandById(BikeBrandId) {
		return this._BikeBrandController.findByIdAndRemove(BikeBrandId);
	}

 getBikeBrandDetailsLimitPageByQuery(query, projection = {}, limit = 10, skip = 0) {
    return this._BikeBrandController
        .find(query, projection)
        .limit(limit)
        .skip(skip)
        .sort({ order: 1 });
	}

	// Count total records (for pagination)
	countBikeBrandLimitPageByQuery(query) {
		return this._BikeBrandController.countDocuments(query);
	}
	
}
module.exports = new BikeBrand();
