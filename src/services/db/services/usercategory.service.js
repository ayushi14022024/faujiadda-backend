'use strict';
const userCategoryModel = require('../models/usercategory');
let instance;
/*********************************************
 * METHODS FOR HANDLING userCategory MODEL QUERIES
 *********************************************/
class userCategory {
    constructor() {
        //if userCategory instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._userCategoryController = userCategoryModel;
    }
    createuserCategory(userCategoryObj) {
        let model = new this._userCategoryController(userCategoryObj);
        return model.save(userCategoryObj);
    }
    getuserCategoryDetailsByQuery(query,projection = {}){
        return this._userCategoryController.find(query, projection);
    } 

    getuserCategoryDetailsById(userCategoryId, projection) {
        if (projection) {
            return this._userCategoryController.findOne({ _id: userCategoryId }, projection);
        }
        return this._userCategoryController.findOne({ _id: userCategoryId });
    }
    updateuserCategoryDetailsById(userCategoryId, updatedObj) {
        return this._userCategoryController.findByIdAndUpdate(userCategoryId, { $set : updatedObj });
    }
    updateuserCategoryByQuery(query, updatedObj, option) {
        return this._userCategoryController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteuserCategoryById(userCategoryId) {
        return this._userCategoryController.findByIdAndRemove(userCategoryId);
    }
}
module.exports = new userCategory();
