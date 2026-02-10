'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SubVehicleSchema = new Schema({

  sub_vehicle_name: {
        type: String,
        trim: true,
        default: ''
    },
     engine_cc: {
        type: String,
        trim: true,
        default: ''
    },
        brand_id: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Brands'
        },
  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Vehiclemasters'
  },
  fuel_type_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'FuelType'
  },
  transmission_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'transmission'
  },
  activestatus: {
        type: Boolean,
        default: true
    },
 
 deletestatus: {
        type: Boolean,
        default: false
    }

}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('subvehicle', SubVehicleSchema);
