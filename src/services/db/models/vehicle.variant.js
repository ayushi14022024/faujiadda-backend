'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VariantSchema = new Schema({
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
    variant_name: {
        type: String,
        trim: true,
        default: ''
    },
    sub_vehicle_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'subvehicle'
    },
    sitting_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'VehicleSitters'
    },
       index_number: {
         type: String,
        default: '',
    },
        CSD_toggle: {
        type: String,
        default: '',
        enum: ["Yes","No"]
    },
    icon: {
        type: String,
        trim: true,
        default: ''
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

module.exports = mongoose.model('Variants', VariantSchema);
