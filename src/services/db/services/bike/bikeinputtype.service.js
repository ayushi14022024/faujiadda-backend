'use strict';
const inputtypeModel = require('../../models/bike/bikeinputtype');
let instance;
/*********************************************
 * METHODS FOR HANDLING inputtype MODEL QUERIES
 *********************************************/
class inputtype {
    constructor() {
        //if inputtype instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._inputtypeController = inputtypeModel;
    }
    createinputtype(inputtypeObj) {
        let model = new this._inputtypeController(inputtypeObj);
        return model.save(inputtypeObj);
    }
    getinputtypeDetailsByQuery(query,projection = {}){
        return this._inputtypeController.find(query, projection);
    } 

    getinputtypeDetailsById(inputtypeId, projection) {
        if (projection) {
            return this._inputtypeController.findOne({ _id: inputtypeId }, projection);
        }
        return this._inputtypeController.findOne({ _id: inputtypeId });
    }
    updateinputtypeDetailsById(inputtypeId, updatedObj) {
        return this._inputtypeController.findByIdAndUpdate(inputtypeId, { $set : updatedObj });
    }
    updateinputtypeByQuery(query, updatedObj, option) {
        return this._inputtypeController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteinputtypeById(inputtypeId) {
        return this._inputtypeController.findByIdAndRemove(inputtypeId);
    }
}
module.exports = new inputtype();
