'use strict';
const userServiceModel = require('../models/userservice');
let instance;
/*********************************************
 * METHODS FOR HANDLING userService MODEL QUERIES
 *********************************************/
class userService {
    constructor() {
        //if userService instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._userServiceController = userServiceModel;
    }
    createuserService(userServiceObj) {
        let model = new this._userServiceController(userServiceObj);
        return model.save(userServiceObj);
    }
    getuserServiceDetailsByQuery(query,projection = {}){
        return this._userServiceController.find(query, projection);
    } 

    getuserServiceDetailsById(userServiceId, projection) {
        if (projection) {
            return this._userServiceController.findOne({ _id: userServiceId }, projection);
        }
        return this._userServiceController.findOne({ _id: userServiceId });
    }
    updateuserServiceDetailsById(userServiceId, updatedObj) {
        return this._userServiceController.findByIdAndUpdate(userServiceId, { $set : updatedObj });
    }
    updateuserServiceByQuery(query, updatedObj, option) {
        return this._userServiceController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteuserServiceById(userServiceId) {
        return this._userServiceController.findByIdAndRemove(userServiceId);
    }
}
module.exports = new userService();
