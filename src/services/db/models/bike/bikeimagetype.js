'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const imagetypeschema = new Schema({
    
    image_type_name: {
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

module.exports = mongoose.model('Bikeimagetypes', imagetypeschema);
