'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
/**
 * Creating Role Schema Model
 */
const idvcalculatorchema = new Schema({
    
     
    premium_calculated_on: {
        type: String,
        trim: true,
        default: ''
    },
    depreciation: {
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

module.exports = mongoose.model('idvcalculator', idvcalculatorchema);
