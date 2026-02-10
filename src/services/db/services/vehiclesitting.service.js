'use strict';
const vehicleSitterModel = require('../models/vehiclesitter');
let instance;
/*********************************************
 * METHODS FOR HANDLING vehicleSitter MODEL QUERIES
 *********************************************/
class vehicleSitter {
    constructor() {
        //if vehicleSitter instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._vehicleSitterController = vehicleSitterModel;
    }
    createvehicleSitter(vehicleSitterObj) {
        let model = new this._vehicleSitterController(vehicleSitterObj);
        return model.save(vehicleSitterObj);
    }
    getvehicleSitterDetailsByQuery(query,projection = {}){
        return this._vehicleSitterController.find(query, projection);
    } 

    getvehicleSitterDetailsById(vehicleSitterId, projection) {
        if (projection) {
            return this._vehicleSitterController.findOne({ _id: vehicleSitterId }, projection);
        }
        return this._vehicleSitterController.findOne({ _id: vehicleSitterId });
    }
    updatevehicleSitterDetailsById(vehicleSitterId, updatedObj) {
        return this._vehicleSitterController.findByIdAndUpdate(vehicleSitterId, { $set : updatedObj });
    }
    updatevehicleSitterByQuery(query, updatedObj, option) {
        return this._vehicleSitterController.updateMany(query, { $set: updatedObj }, option);
    }
    deletevehicleSitterById(vehicleSitterId) {
        return this._vehicleSitterController.findByIdAndRemove(vehicleSitterId);
    }
}
module.exports = new vehicleSitter();
