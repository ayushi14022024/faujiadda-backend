'use strict';
const BikeColourModel = require('../../models/bike/bike.colour');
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
 * METHODS FOR HANDLING BikeColour MODEL QUERIES
 *********************************************/
class BikeColour {
	constructor() {
		//if BikeColour instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._BikeColourController = BikeColourModel;
	}
	createBikeColour(BikeColourObj) {
		let model = new this._BikeColourController(BikeColourObj);
		return model.save(BikeColourObj);
	}
	getBikeColourDetailsByQuery(query,projection = {}){
		return this._BikeColourController.find(query, projection)
	 .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
   .populate('brand_id');
	} 

	getBikeColourDetailsById(BikeColourId, projection) {
		if (projection) {
			return this._BikeColourController.findOne({ _id: BikeColourId }, projection)
	 .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
   .populate('brand_id');
		}
		return this._BikeColourController.findOne({ _id: BikeColourId })
	 .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
   .populate('brand_id')
	}
	updateBikeColourDetailsById(BikeColourId, updatedObj) {
		return this._BikeColourController.findByIdAndUpdate(BikeColourId, { $set : updatedObj });
	}
	updateBikeColourByQuery(query, updatedObj, option) {
		return this._BikeColourController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteBikeColourById(BikeColourId) {
		return this._BikeColourController.findByIdAndRemove(BikeColourId);
	}
}
module.exports = new BikeColour();
