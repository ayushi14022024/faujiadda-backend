'use strict';
const subVehicleMasterModel = require('../models/sub.vehicle');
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
 * METHODS FOR HANDLING subVehicleMaster MODEL QUERIES
 *********************************************/
class subVehicleMaster {
    constructor() {
        //if subVehicleMaster instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._subVehicleMasterController = subVehicleMasterModel;
    }
    createsubVehicleMaster(subVehicleMasterObj) {
        let model = new this._subVehicleMasterController(subVehicleMasterObj);
        return model.save(subVehicleMasterObj);
    }
    getsubVehicleMasterDetailsByQuery(query,projection = {}){
        return this._subVehicleMasterController.find(query, projection)
     .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
     .populate('fuel_type_id')
     .populate('transmission_id')
    .populate('brand_id');
    } 

    getsubVehicleMasterDetailsById(subVehicleMasterId, projection) {
        if (projection) {
            return this._subVehicleMasterController.findOne({ _id: subVehicleMasterId }, projection)
      .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
     .populate('fuel_type_id')
     .populate('transmission_id')
       .populate('brand_id');
        }
        return this._subVehicleMasterController.findOne({ _id: subVehicleMasterId })
      .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
     .populate('fuel_type_id')
     .populate('transmission_id')
       .populate('brand_id');
    }
    updatesubVehicleMasterDetailsById(subVehicleMasterId, updatedObj) {
        return this._subVehicleMasterController.findByIdAndUpdate(subVehicleMasterId, { $set : updatedObj });
    }
    updatesubVehicleMasterByQuery(query, updatedObj, option) {
        return this._subVehicleMasterController.updateMany(query, { $set: updatedObj }, option);
    }
    deletesubVehicleMasterById(subVehicleMasterId) {
        return this._subVehicleMasterController.findByIdAndRemove(subVehicleMasterId);
    }
}
module.exports = new subVehicleMaster();
