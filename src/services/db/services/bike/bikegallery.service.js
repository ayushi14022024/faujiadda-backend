'use strict';
const BikeGalleryModel = require('../../models/bike/bike.gallery');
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
 * METHODS FOR HANDLING BikeGallery MODEL QUERIES
 *********************************************/
class BikeGallery {
	constructor() {
		//if BikeGallery instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._BikeGalleryController = BikeGalleryModel;
	}
	createBikeGallery(BikeGalleryObj) {
		let model = new this._BikeGalleryController(BikeGalleryObj);
		return model.save(BikeGalleryObj);
	}
	getBikeGalleryDetailsByQuery(query,projection = {}){
		return this._BikeGalleryController.find(query, projection)
	   .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
    .populate('brand_id')
    .populate('image_type_id');
	} 

	getBikeGalleryDetailsById(BikeGalleryId, projection) {
		if (projection) {
			return this._BikeGalleryController.findOne({ _id: BikeGalleryId }, projection)
     .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
 .populate('brand_id')
 .populate('image_type_id');
		}
		return this._BikeGalleryController.findOne({ _id: BikeGalleryId })
     .populate({
      path: 'vehicle_id',
      populate: deepBikePopulation
    })
 .populate('brand_id')
 .populate('image_type_id');
	}
	updateBikeGalleryDetailsById(BikeGalleryId, updatedObj) {
		return this._BikeGalleryController.findByIdAndUpdate(BikeGalleryId, { $set : updatedObj });
	}
	updateBikeGalleryByQuery(query, updatedObj, option) {
		return this._BikeGalleryController.updateMany(query, { $set: updatedObj }, option);
	}
	deleteBikeGalleryById(BikeGalleryId) {
		return this._BikeGalleryController.findByIdAndRemove(BikeGalleryId);
	}
}
module.exports = new BikeGallery();
