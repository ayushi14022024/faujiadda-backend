'use strict';
const OtherchargesModel = require('../models/othercharges');
let instance;
/*********************************************
 * METHODS FOR HANDLING Othercharges MODEL QUERIES
 *********************************************/
class Othercharges {
    constructor() {
        //if Othercharges instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._OtherchargesController = OtherchargesModel;
    }
    createOthercharges(OtherchargesObj) {
        let model = new this._OtherchargesController(OtherchargesObj);
        return model.save(OtherchargesObj);
    }
    getOtherchargesDetailsByQuery(query,projection = {}){
        return this._OtherchargesController.find(query, projection)
        .populate('states_id')
        .populate({
            path: 'cities_id',
            populate: {
                path: 'state_id'
            }
        });
;
    } 

    getOtherchargesDetailsById(OtherchargesId, projection) {
        if (projection) {
            return this._OtherchargesController.findOne({ _id: OtherchargesId }, projection)
            .populate('states_id')
            .populate({
            path: 'cities_id',
            populate: {
                path: 'state_id'
            }
        });
;
        }
        return this._OtherchargesController.findOne({ _id: OtherchargesId })
        .populate('states_id')
        .populate({
            path: 'cities_id',
            populate: {
                path: 'state_id'
            }
        });
;
    }
    updateOtherchargesDetailsById(OtherchargesId, updatedObj) {
        return this._OtherchargesController.findByIdAndUpdate(OtherchargesId, { $set : updatedObj });
    }
    updateOtherchargesByQuery(query, updatedObj, option) {
        return this._OtherchargesController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteOtherchargesById(OtherchargesId) {
        return this._OtherchargesController.findByIdAndRemove(OtherchargesId);
    }
}
module.exports = new Othercharges();
