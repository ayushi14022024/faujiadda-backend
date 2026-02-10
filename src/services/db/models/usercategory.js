'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userCategoryschema = new Schema({
    
  user_category_name: {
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

module.exports = mongoose.model('userCategorys', userCategoryschema);
