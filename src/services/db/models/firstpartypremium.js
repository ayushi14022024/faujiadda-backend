'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const firstpartypremiumschema = new Schema({

   insurancecity_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'insurancecity'
    },
      first_party_calculated_on: {
        type: String,
        default: '',
        enum: ["Engine CC","Price"]
    },
     price_type: {
        type: String,
        default: 'exshowroom_civil_price',
        // enum: ["exshowroom_civil_price", "csd_base_price", "CSD_ex_showroom_price"]
    },
    calculation_type: {
        type: String,
        default: '',
        // enum: ["Fixed Amount", "Percentage"]
    },
  compulsory_pai_amount: {
        type: String,
        default: ''
    },
  amountGroups:[{
          sign1 :{
        type: String,
        default: '',
        enum: [">", "<","="]
    },
      amount1: {
        type: String,
        default: ''
    },
     sign2 :{
        type: String,
        default: '',
        // enum: [">", "<","="]
    },
      amount2: {
        type: String,
        default: ''
    },
amount: {
        type: String, 
        default: ''
    },
    }],
    activestatus: {
        type: Boolean,
        default: true
    },
    deletestatus: {
        type: Boolean,
        default: false
    }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('firstpartypremium', firstpartypremiumschema);
