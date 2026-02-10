'use strict';
const bhCalculatorModel = require('../models/bhcalcutalor');
let instance;

class bhCalculator {
    constructor() {
        if (instance) {
            return instance;
        }
        this.instance = this;
        this._bhCalculatorController = bhCalculatorModel;
    }

    createbhCalculator(bhCalculatorObj) {
        let model = new this._bhCalculatorController(bhCalculatorObj);
        return model.save(bhCalculatorObj);
    }

 getbhCalculatorDetailsByQuery(query, projection = {}) {
  return this._bhCalculatorController.find(query, projection)
    .populate("fuel_type_id")
    .populate({
      path: "other_charges.tax_id",
      populate: [
        {
          path: "states_id"
        },
        {
          path: "cities_id",
          populate: {
            path: "state_id"
          }
        }
      ]
    });
}


    getbhCalculatorDetailsById(bhCalculatorId, projection) {
        if (projection) {
            return this._bhCalculatorController.findOne({ _id: bhCalculatorId }, projection)
             
                .populate('fuel_type_id')
                .populate({
      path: "other_charges.tax_id",
      populate: [
        {
          path: "states_id"
        },
        {
          path: "cities_id",
          populate: {
            path: "state_id"
          }
        }
      ]
    });
        }
        return this._bhCalculatorController.findOne({ _id: bhCalculatorId })
         
            .populate('fuel_type_id')
            .populate({
      path: "other_charges.tax_id",
      populate: [
        {
          path: "states_id"
        },
        {
          path: "cities_id",
          populate: {
            path: "state_id"
          }
        }
      ]
    });
    }

    updatebhCalculatorDetailsById(bhCalculatorId, updatedObj) {
        return this._bhCalculatorController.findByIdAndUpdate(bhCalculatorId, { $set: updatedObj });
    }

    updatebhCalculatorByQuery(query, updatedObj, option) {
        return this._bhCalculatorController.updateMany(query, { $set: updatedObj }, option);
    }

    deletebhCalculatorById(bhCalculatorId) {
        return this._bhCalculatorController.findByIdAndRemove(bhCalculatorId);
    }
}

module.exports = new bhCalculator();
