'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const vehicleBodytypeSchema = new Schema({


    bodytype_name: {
        type: String,
        trim: true,
        default: ''
    },
    activestatus: {
        type: Boolean,
        default: true
    },
      icon: {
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
 deletestatus: {
        type: Boolean,
        default: false
    }

}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('vehicleBodytype', vehicleBodytypeSchema);
