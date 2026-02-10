'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const entitlementSchema = new Schema({


  price_label: {
    type: String,
    trim: true,
    default: ''
  },
user_category_id:{
   type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'userCategorys'
},
  amount: {
    type: Number,
    default: 0
  },
  sign: {
    type: String,
    enum: [">", "<", "="],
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

module.exports = mongoose.model('Entitlements', entitlementSchema);
