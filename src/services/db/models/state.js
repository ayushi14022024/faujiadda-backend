'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const Stateschema = new Schema({
    
    state_name: {
        type: String,
        trim: true,
        default: ''
    },
    name: {
        type: String,
        trim: true,
        default: ''
    },
    state_code: {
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
    
},{ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }});

module.exports = mongoose.model('States', Stateschema);
