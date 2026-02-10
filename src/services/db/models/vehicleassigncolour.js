'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VehicleassigncolourSchema = new Schema({


  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Vehiclemasters'
  },
  brand_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Brands'
  },
  colour_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Vehiclecolours'
  },
 
  vehicle_colour_image: {
    type: String,
    trim: true,
    default: ''
  },
  image_alt_text: {
        type: String,
        trim: true,
        default: ''
    },
      image_prefix: {
        type: String,
        trim: true,
        default: ''
    },
      image_size: {
        type: String,
        trim: true,
        default: ''
    },
       image_path: {
        type: String,
        trim: true,
        default: ''
    },
     remark: {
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

module.exports = mongoose.model('Vehicleassigncolours', VehicleassigncolourSchema);
