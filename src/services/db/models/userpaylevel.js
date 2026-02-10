'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userPaylevelschema = new Schema({
    
    user_paylevel_number: {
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

module.exports = mongoose.model('userPaylevels', userPaylevelschema);
