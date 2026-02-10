'use strict';
const BikeBodytypeMasterModel = require('../../models/bike/bike.bodytype');
let instance;
/*********************************************
 * METHODS FOR HANDLING BikeBodytypeMaster MODEL QUERIES
 *********************************************/
class BikeBodytypeMaster {
    constructor() {
        //if BikeBodytypeMaster instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._BikeBodytypeMasterController = BikeBodytypeMasterModel;
    }
    createBikeBodytypeMaster(BikeBodytypeMasterObj) {
        let model = new this._BikeBodytypeMasterController(BikeBodytypeMasterObj);
        return model.save(BikeBodytypeMasterObj);
    }
    getBikeBodytypeMasterDetailsByQuery(query,projection = {}){
        return this._BikeBodytypeMasterController.find(query, projection);
    } 

    getBikeBodytypeMasterDetailsById(BikeBodytypeMasterId, projection) {
        if (projection) {
            return this._BikeBodytypeMasterController.findOne({ _id: BikeBodytypeMasterId }, projection);
        }
        return this._BikeBodytypeMasterController.findOne({ _id: BikeBodytypeMasterId });
    }
    updateBikeBodytypeMasterDetailsById(BikeBodytypeMasterId, updatedObj) {
        return this._BikeBodytypeMasterController.findByIdAndUpdate(BikeBodytypeMasterId, { $set : updatedObj });
    }
    updateBikeBodytypeMasterByQuery(query, updatedObj, option) {
        return this._BikeBodytypeMasterController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteBikeBodytypeMasterById(BikeBodytypeMasterId) {
        return this._BikeBodytypeMasterController.findByIdAndRemove(BikeBodytypeMasterId);
    }
}
module.exports = new BikeBodytypeMaster();
