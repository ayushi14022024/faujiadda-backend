'use strict';
const BikeFaqModel = require('../../models/bike/bike.faq');
let instance;

const deepBikePopulation = [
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
 * METHODS FOR HANDLING BikeFaq MODEL QUERIES
 *********************************************/
class BikeFaq {
	constructor() {
		//if BikeFaq instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._BikeFaqController = BikeFaqModel;
	}
	createBikeFaq(BikeFaqObj) {
		let model = new this._BikeFaqController(BikeFaqObj);
		return model.save(BikeFaqObj);
	}
	getBikeFaqDetailsByQuery(query,projection = {}){
		return this._BikeFaqController.find(query, projection)
    .populate('brand_id')
	  .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
	} 

	getBikeFaqDetailsById(BikeFaqId, projection) {
		if (projection) {
			return this._BikeFaqController.findOne({ _id: BikeFaqId }, projection)
      .populate('brand_id')
      .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
		}
		return this._BikeFaqController.findOne({ _id: BikeFaqId })
    .populate('brand_id')
     .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
	}
	updateBikeFaqDetailsById(BikeFaqId, updatedObj) {
		return this._BikeFaqController.findByIdAndUpdate(BikeFaqId, { $set : updatedObj });
	}
	updateBikeFaqByQuery(query, updatedObj, option) {
		return this._BikeFaqController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteBikeFaqById(BikeFaqId) {
		return this._BikeFaqController.findByIdAndRemove(BikeFaqId);
	}

	getBikeFaqDetailsLimitPageByQuery(query, limit, skip){
    return  this._BikeFaqController.find(query).skip(skip).limit(limit)
    .populate('brand_id')
 .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
}

// Get total count of Bike FAQ
countBikeFaqDetailsByQuery(query){
    return  this._BikeFaqController.countDocuments(query);
}
}
module.exports = new BikeFaq();
