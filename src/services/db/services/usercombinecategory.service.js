'use strict';
const userCombineCategoryModel = require('../models/userCombineCategory');
let instance;
/*********************************************
 * METHODS FOR HANDLING userCombineCategory MODEL QUERIES
 *********************************************/
class userCombineCategory {
    constructor() {
        //if userCombineCategory instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._userCombineCategoryController = userCombineCategoryModel;
    }
    createuserCombineCategory(userCombineCategoryObj) {
        let model = new this._userCombineCategoryController(userCombineCategoryObj);
        return model.save(userCombineCategoryObj);
    }
    getuserCombineCategoryDetailsByQuery(query,projection = {}){
        return this._userCombineCategoryController.find(query, projection)
        .populate('user_category_id')
        .populate('user_service_id')
        .populate('user_paylevel_id')
         .populate('from_user_paylevel_id');
    } 

    getuserCombineCategoryDetailsById(userCombineCategoryId, projection) {
        if (projection) {
            return this._userCombineCategoryController.findOne({ _id: userCombineCategoryId }, projection)
             .populate('user_category_id')
        .populate('user_service_id')
        .populate('user_paylevel_id')
          .populate('from_user_paylevel_id');
        }
        return this._userCombineCategoryController.findOne({ _id: userCombineCategoryId })
         .populate('user_category_id')
        .populate('user_service_id')
        .populate('user_paylevel_id')
          .populate('from_user_paylevel_id');
    }
    updateuserCombineCategoryDetailsById(userCombineCategoryId, updatedObj) {
        return this._userCombineCategoryController.findByIdAndUpdate(userCombineCategoryId, { $set : updatedObj });
    }
    updateuserCombineCategoryByQuery(query, updatedObj, option) {
        return this._userCombineCategoryController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteuserCombineCategoryById(userCombineCategoryId) {
        return this._userCombineCategoryController.findByIdAndRemove(userCombineCategoryId);
    }
}
module.exports = new userCombineCategory();
