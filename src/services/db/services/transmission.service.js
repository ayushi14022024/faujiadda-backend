'use strict';
const transmissionMasterModel = require('../models/transmission');
let instance;
/*********************************************
 * METHODS FOR HANDLING transmissionMaster MODEL QUERIES
 *********************************************/
class transmissionMaster {
    constructor() {
        //if transmissionMaster instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._transmissionMasterController = transmissionMasterModel;
    }
    createtransmissionMaster(transmissionMasterObj) {
        let model = new this._transmissionMasterController(transmissionMasterObj);
        return model.save(transmissionMasterObj);
    }
    gettransmissionMasterDetailsByQuery(query,projection = {}){
        return this._transmissionMasterController.find(query, projection);
    } 

    gettransmissionMasterDetailsById(transmissionMasterId, projection) {
        if (projection) {
            return this._transmissionMasterController.findOne({ _id: transmissionMasterId }, projection);
        }
        return this._transmissionMasterController.findOne({ _id: transmissionMasterId });
    }
    updatetransmissionMasterDetailsById(transmissionMasterId, updatedObj) {
        return this._transmissionMasterController.findByIdAndUpdate(transmissionMasterId, { $set : updatedObj });
    }
    updatetransmissionMasterByQuery(query, updatedObj, option) {
        return this._transmissionMasterController.updateMany(query, { $set: updatedObj }, option);
    }
    deletetransmissionMasterById(transmissionMasterId) {
        return this._transmissionMasterController.findByIdAndRemove(transmissionMasterId);
    }
}
module.exports = new transmissionMaster();
