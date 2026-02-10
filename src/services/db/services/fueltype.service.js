'use strict';
const fuelTypeMasterModel = require('../models/fuel.type');
let instance;
/*********************************************
 * METHODS FOR HANDLING fuelTypeMaster MODEL QUERIES
 *********************************************/
class fuelTypeMaster {
    constructor() {
        //if fuelTypeMaster instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._fuelTypeMasterController = fuelTypeMasterModel;
    }
    createfuelTypeMaster(fuelTypeMasterObj) {
        let model = new this._fuelTypeMasterController(fuelTypeMasterObj);
        return model.save(fuelTypeMasterObj);
    }
    getfuelTypeMasterDetailsByQuery(query,projection = {}){
        return this._fuelTypeMasterController.find(query, projection);
    } 

    getfuelTypeMasterDetailsById(fuelTypeMasterId, projection) {
        if (projection) {
            return this._fuelTypeMasterController.findOne({ _id: fuelTypeMasterId }, projection);
        }
        return this._fuelTypeMasterController.findOne({ _id: fuelTypeMasterId });
    }
    updatefuelTypeMasterDetailsById(fuelTypeMasterId, updatedObj) {
        return this._fuelTypeMasterController.findByIdAndUpdate(fuelTypeMasterId, { $set : updatedObj });
    }
    updatefuelTypeMasterByQuery(query, updatedObj, option) {
        return this._fuelTypeMasterController.updateMany(query, { $set: updatedObj }, option);
    }
    deletefuelTypeMasterById(fuelTypeMasterId) {
        return this._fuelTypeMasterController.findByIdAndRemove(fuelTypeMasterId);
    }
}
module.exports = new fuelTypeMaster();
