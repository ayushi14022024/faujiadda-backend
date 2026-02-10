'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const Brandschema = new Schema({
    
   
    brand_name: {
        type: String,
        trim: true,
        default: ''
    },
    brand_logo: {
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
  
     order: {
       type: Number,
        default: 0
    },
  activestatus: {
        type: Boolean,
        default: true
    },
 deletestatus: {
        type: Boolean,
        default: false
    }
    
},{ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }});

module.exports = mongoose.model('BikeBrands', Brandschema);
