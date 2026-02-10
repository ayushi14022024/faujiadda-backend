'use strict';
const brandFaqModel = require('../../models/bike/bikebrandfaq');
let instance;

/*********************************************
 * METHODS FOR HANDLING brandFaq MODEL QUERIES
 *********************************************/
class brandFaq {
    constructor() {
        //if brandFaq instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._brandFaqController = brandFaqModel;
    }
    createbrandFaq(brandFaqObj) {
        let model = new this._brandFaqController(brandFaqObj);
        return model.save(brandFaqObj);
    }
    getbrandFaqDetailsByQuery(query,projection = {}){
        return this._brandFaqController.find(query, projection).populate('brand_id')
     
    } 

    getbrandFaqDetailsById(brandFaqId, projection) {
        if (projection) {
            return this._brandFaqController.findOne({ _id: brandFaqId }, projection).populate('brand_id')
     
        }
        return this._brandFaqController.findOne({ _id: brandFaqId }).populate('brand_id')
      
    }
    updatebrandFaqDetailsById(brandFaqId, updatedObj) {
        return this._brandFaqController.findByIdAndUpdate(brandFaqId, { $set : updatedObj });
    }
    updatebrandFaqByQuery(query, updatedObj, option) {
        return this._brandFaqController.updateMany(query, { $set: updatedObj }, option);
    }
    deletebrandFaqById(brandFaqId) {
        return this._brandFaqController.findByIdAndRemove(brandFaqId);
    }

    getbrandFaqDetailsLimitPageByQuery(query, limit, skip){
    return  this._brandFaqController.find(query).skip(skip).limit(limit).populate('brand_id')
   
}

// Get total count of Bike FAQ
countbrandFaqDetailsByQuery(query){
    return  this._brandFaqController.countDocuments(query);
}
}
module.exports = new brandFaq();
