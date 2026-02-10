'use strict';
const vehicleGalleryModel = require('../models/vehicle.gallery');
let instance;

const deepVehiclePopulation = [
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
 * METHODS FOR HANDLING vehicleGallery MODEL QUERIES
 *********************************************/
class vehicleGallery {
	constructor() {
		//if vehicleGallery instance already exists then return
		if(instance) {
			return instance;
		}
		this.instance = this;
		this._vehicleGalleryController = vehicleGalleryModel;
	}
	createvehicleGallery(vehicleGalleryObj) {
		let model = new this._vehicleGalleryController(vehicleGalleryObj);
		return model.save(vehicleGalleryObj);
	}
	getvehicleGalleryDetailsByQuery(query,projection = {}){
		return this._vehicleGalleryController.find(query, projection)
	   .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate('brand_id')
    .populate('image_type_id');
	} 

	getvehicleGalleryDetailsById(vehicleGalleryId, projection) {
		if (projection) {
			return this._vehicleGalleryController.findOne({ _id: vehicleGalleryId }, projection)
     .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
 .populate('brand_id')
 .populate('image_type_id');
		}
		return this._vehicleGalleryController.findOne({ _id: vehicleGalleryId })
     .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
 .populate('brand_id')
 .populate('image_type_id');
	}
	updatevehicleGalleryDetailsById(vehicleGalleryId, updatedObj) {
		return this._vehicleGalleryController.findByIdAndUpdate(vehicleGalleryId, { $set : updatedObj });
	}
	updatevehicleGalleryByQuery(query, updatedObj, option) {
		return this._vehicleGalleryController.updateMany(query, { $set: updatedObj }, option);
	}
	deletevehicleGalleryById(vehicleGalleryId) {
		return this._vehicleGalleryController.findByIdAndRemove(vehicleGalleryId);
	}
}
module.exports = new vehicleGallery();
