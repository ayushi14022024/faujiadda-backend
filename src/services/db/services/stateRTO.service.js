'use strict';
const StateRTOModel = require('../models/stateRTO');
let instance;

class StateRTO {
    constructor() {
        if (instance) {
            return instance;
        }
        this.instance = this;
        this._StateRTOController = StateRTOModel;
    }

    createStateRTO(StateRTOObj) {
        let model = new this._StateRTOController(StateRTOObj);
        return model.save(StateRTOObj);
    }

 getStateRTODetailsByQuery(query, projection = {}) {
  return this._StateRTOController.find(query, projection)
    .populate("state_id")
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


    getStateRTODetailsById(StateRTOId, projection) {
        if (projection) {
            return this._StateRTOController.findOne({ _id: StateRTOId }, projection)
                .populate('state_id')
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
        return this._StateRTOController.findOne({ _id: StateRTOId })
            .populate('state_id')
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

    updateStateRTODetailsById(StateRTOId, updatedObj) {
        return this._StateRTOController.findByIdAndUpdate(StateRTOId, { $set: updatedObj });
    }

    updateStateRTOByQuery(query, updatedObj, option) {
        return this._StateRTOController.updateMany(query, { $set: updatedObj }, option);
    }

    deleteStateRTOById(StateRTOId) {
        return this._StateRTOController.findByIdAndRemove(StateRTOId);
    }
}

module.exports = new StateRTO();
