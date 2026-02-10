'use strict';
const vehicleBodytypeMasterModel = require('../models/vehicle.bodytype');
let instance;
/*********************************************
 * METHODS FOR HANDLING vehicleBodytypeMaster MODEL QUERIES
 *********************************************/
class vehicleBodytypeMaster {
    constructor() {
        //if vehicleBodytypeMaster instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._vehicleBodytypeMasterController = vehicleBodytypeMasterModel;
    }
    createvehicleBodytypeMaster(vehicleBodytypeMasterObj) {
        let model = new this._vehicleBodytypeMasterController(vehicleBodytypeMasterObj);
        return model.save(vehicleBodytypeMasterObj);
    }
    getvehicleBodytypeMasterDetailsByQuery(query,projection = {}){
        return this._vehicleBodytypeMasterController.find(query, projection);
    } 

    getvehicleBodytypeMasterDetailsById(vehicleBodytypeMasterId, projection) {
        if (projection) {
            return this._vehicleBodytypeMasterController.findOne({ _id: vehicleBodytypeMasterId }, projection);
        }
        return this._vehicleBodytypeMasterController.findOne({ _id: vehicleBodytypeMasterId });
    }
    updatevehicleBodytypeMasterDetailsById(vehicleBodytypeMasterId, updatedObj) {
        return this._vehicleBodytypeMasterController.findByIdAndUpdate(vehicleBodytypeMasterId, { $set : updatedObj });
    }
    updatevehicleBodytypeMasterByQuery(query, updatedObj, option) {
        return this._vehicleBodytypeMasterController.updateMany(query, { $set: updatedObj }, option);
    }
    deletevehicleBodytypeMasterById(vehicleBodytypeMasterId) {
        return this._vehicleBodytypeMasterController.findByIdAndRemove(vehicleBodytypeMasterId);
    }
}
module.exports = new vehicleBodytypeMaster();
