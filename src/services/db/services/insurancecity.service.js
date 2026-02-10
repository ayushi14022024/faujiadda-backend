'use strict';
const insurancecityModel = require('../models/insurancecity');
let instance;
/*********************************************
 * METHODS FOR HANDLING insurancecity MODEL QUERIES
 *********************************************/
class insurancecity {
    constructor() {
        //if insurancecity instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._insurancecityController = insurancecityModel;
    }
    createinsurancecity(insurancecityObj) {
        let model = new this._insurancecityController(insurancecityObj);
        return model.save(insurancecityObj);
    }
    getinsurancecityDetailsByQuery(query,projection = {}){
        return this._insurancecityController.find(query, projection)
        .populate({
            path: 'cities_id',
            populate: {
                path: 'state_id'
            }
        });
;
    } 

    getinsurancecityDetailsById(insurancecityId, projection) {
        if (projection) {
            return this._insurancecityController.findOne({ _id: insurancecityId }, projection)
            .populate({
            path: 'cities_id',
            populate: {
                path: 'state_id'
            }
        });
;
        }
        return this._insurancecityController.findOne({ _id: insurancecityId })
        .populate({
            path: 'cities_id',
            populate: {
                path: 'state_id'
            }
        });
;
    }
    updateinsurancecityDetailsById(insurancecityId, updatedObj) {
        return this._insurancecityController.findByIdAndUpdate(insurancecityId, { $set : updatedObj });
    }
    updateinsurancecityByQuery(query, updatedObj, option) {
        return this._insurancecityController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteinsurancecityById(insurancecityId) {
        return this._insurancecityController.findByIdAndRemove(insurancecityId);
    }
}
module.exports = new insurancecity();
