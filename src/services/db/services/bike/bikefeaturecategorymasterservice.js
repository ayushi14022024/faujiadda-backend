'use strict';
const featureCategoryMasterModel = require('../../models/bike/bikefeaturecategory');
let instance;
/*********************************************
 * METHODS FOR HANDLING featureCategoryMaster MODEL QUERIES
 *********************************************/
class featureCategoryMaster {
    constructor() {
        //if featureCategoryMaster instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._featureCategoryMasterController = featureCategoryMasterModel;
    }
    createfeatureCategoryMaster(featureCategoryMasterObj) {
        let model = new this._featureCategoryMasterController(featureCategoryMasterObj);
        return model.save(featureCategoryMasterObj);
    }
    getfeatureCategoryMasterDetailsByQuery(query,projection = {}){
        return this._featureCategoryMasterController.find(query, projection);
    } 

    getfeatureCategoryMasterDetailsById(featureCategoryMasterId, projection) {
        if (projection) {
            return this._featureCategoryMasterController.findOne({ _id: featureCategoryMasterId }, projection);
        }
        return this._featureCategoryMasterController.findOne({ _id: featureCategoryMasterId });
    }
    updatefeatureCategoryMasterDetailsById(featureCategoryMasterId, updatedObj) {
        return this._featureCategoryMasterController.findByIdAndUpdate(featureCategoryMasterId, { $set : updatedObj });
    }
    updatefeatureCategoryMasterByQuery(query, updatedObj, option) {
        return this._featureCategoryMasterController.updateMany(query, { $set: updatedObj }, option);
    }
    deletefeatureCategoryMasterById(featureCategoryMasterId) {
        return this._featureCategoryMasterController.findByIdAndRemove(featureCategoryMasterId);
    }
}
module.exports = new featureCategoryMaster();
