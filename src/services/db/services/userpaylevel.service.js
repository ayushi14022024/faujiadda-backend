'use strict';
const userPaylevelModel = require('../models/userpaylevel');
let instance;
/*********************************************
 * METHODS FOR HANDLING userPaylevel MODEL QUERIES
 *********************************************/
class userPaylevel {
    constructor() {
        //if userPaylevel instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._userPaylevelController = userPaylevelModel;
    }
    createuserPaylevel(userPaylevelObj) {
        let model = new this._userPaylevelController(userPaylevelObj);
        return model.save(userPaylevelObj);
    }
    getuserPaylevelDetailsByQuery(query,projection = {}){
        return this._userPaylevelController.find(query, projection);
    } 

    getuserPaylevelDetailsById(userPaylevelId, projection) {
        if (projection) {
            return this._userPaylevelController.findOne({ _id: userPaylevelId }, projection);
        }
        return this._userPaylevelController.findOne({ _id: userPaylevelId });
    }
    updateuserPaylevelDetailsById(userPaylevelId, updatedObj) {
        return this._userPaylevelController.findByIdAndUpdate(userPaylevelId, { $set : updatedObj });
    }
    updateuserPaylevelByQuery(query, updatedObj, option) {
        return this._userPaylevelController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteuserPaylevelById(userPaylevelId) {
        return this._userPaylevelController.findByIdAndRemove(userPaylevelId);
    }
}
module.exports = new userPaylevel();
