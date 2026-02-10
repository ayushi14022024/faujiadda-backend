'use strict';
const thirdpartypremiumModel = require('../models/3rdpartypremium');
let instance;
/*********************************************
 * METHODS FOR HANDLING thirdpartypremium MODEL QUERIES
 *********************************************/
class thirdpartypremium {
    constructor() {
        //if thirdpartypremium instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._thirdpartypremiumController = thirdpartypremiumModel;
    }
    createthirdpartypremium(thirdpartypremiumObj) {
        let model = new this._thirdpartypremiumController(thirdpartypremiumObj);
        return model.save(thirdpartypremiumObj);
    }
    getthirdpartypremiumDetailsByQuery(query,projection = {}){
        return this._thirdpartypremiumController.find(query, projection);
    } 

    getthirdpartypremiumDetailsById(thirdpartypremiumId, projection) {
        if (projection) {
            return this._thirdpartypremiumController.findOne({ _id: thirdpartypremiumId }, projection);
        }
        return this._thirdpartypremiumController.findOne({ _id: thirdpartypremiumId });
    }
    updatethirdpartypremiumDetailsById(thirdpartypremiumId, updatedObj) {
        return this._thirdpartypremiumController.findByIdAndUpdate(thirdpartypremiumId, { $set : updatedObj });
    }
    updatethirdpartypremiumByQuery(query, updatedObj, option) {
        return this._thirdpartypremiumController.updateMany(query, { $set: updatedObj }, option);
    }
    deletethirdpartypremiumById(thirdpartypremiumId) {
        return this._thirdpartypremiumController.findByIdAndRemove(thirdpartypremiumId);
    }
}
module.exports = new thirdpartypremium();
