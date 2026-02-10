'use strict';
const firstpartypremiumModel = require('../models/firstpartypremium');
let instance;

/*********************************************
 * METHODS FOR HANDLING firstpartypremium MODEL QUERIES
 *********************************************/
class firstpartypremium {
    constructor() {
        //if firstpartypremium instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._firstpartypremiumController = firstpartypremiumModel;
    }
    createfirstpartypremium(firstpartypremiumObj) {
        let model = new this._firstpartypremiumController(firstpartypremiumObj);
        return model.save(firstpartypremiumObj);
    }
    getfirstpartypremiumDetailsByQuery(query,projection = {}){
        return this._firstpartypremiumController.find(query, projection).populate('insurancecity_id')
     
    } 

    getfirstpartypremiumDetailsById(firstpartypremiumId, projection) {
        if (projection) {
            return this._firstpartypremiumController.findOne({ _id: firstpartypremiumId }, projection).populate('insurancecity_id')
     
        }
        return this._firstpartypremiumController.findOne({ _id: firstpartypremiumId }).populate('insurancecity_id')
      
    }
    updatefirstpartypremiumDetailsById(firstpartypremiumId, updatedObj) {
        return this._firstpartypremiumController.findByIdAndUpdate(firstpartypremiumId, { $set : updatedObj });
    }
    updatefirstpartypremiumByQuery(query, updatedObj, option) {
        return this._firstpartypremiumController.updateMany(query, { $set: updatedObj }, option);
    }
    deletefirstpartypremiumById(firstpartypremiumId) {
        return this._firstpartypremiumController.findByIdAndRemove(firstpartypremiumId);
    }

    getfirstpartypremiumDetailsLimitPageByQuery(query, limit, skip){
    return  this._firstpartypremiumController.find(query).skip(skip).limit(limit).populate('insurancecity_id')
   
}

// Get total count of vehicle FAQ
countfirstpartypremiumDetailsByQuery(query){
    return  this._firstpartypremiumController.countDocuments(query);
}
}
module.exports = new firstpartypremium();
