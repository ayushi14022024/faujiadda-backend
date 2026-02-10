'use strict';
const imagetypeModel = require('../../models/bike/bikeimagetype');
let instance;
/*********************************************
 * METHODS FOR HANDLING imagetype MODEL QUERIES
 *********************************************/
class imagetype {
    constructor() {
        //if imagetype instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._imagetypeController = imagetypeModel;
    }
    createimagetype(imagetypeObj) {
        let model = new this._imagetypeController(imagetypeObj);
        return model.save(imagetypeObj);
    }
    getimagetypeDetailsByQuery(query,projection = {}){
        return this._imagetypeController.find(query, projection);
    } 

    getimagetypeDetailsById(imagetypeId, projection) {
        if (projection) {
            return this._imagetypeController.findOne({ _id: imagetypeId }, projection);
        }
        return this._imagetypeController.findOne({ _id: imagetypeId });
    }
    updateimagetypeDetailsById(imagetypeId, updatedObj) {
        return this._imagetypeController.findByIdAndUpdate(imagetypeId, { $set : updatedObj });
    }
    updateimagetypeByQuery(query, updatedObj, option) {
        return this._imagetypeController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteimagetypeById(imagetypeId) {
        return this._imagetypeController.findByIdAndRemove(imagetypeId);
    }
}
module.exports = new imagetype();
