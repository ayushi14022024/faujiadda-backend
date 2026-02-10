'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const stateRTOschema = new Schema({

  
    state_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'States'
    },
       fuel_type_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'FuelType'
    },
      rto_tax_calculated_on: {
        type: String,
        default: '',
        enum: ["Price", "Weight", "Engine CC"]
    },
    price_type: {
        type: String,
        default: '',
        // enum: ["exshowroom_civil_price", "csd_base_price", "CSD_ex_showroom_price"]
    },
    calculation_type: {
        type: String,
        default: '',
        // enum: ["Fixed Amount", "Percentage"]
    },
  
    extra_surcharge: {
        type: String,
        default: '',
        enum: ["Yes", "No"]
    },
    extra_surcharge_type: {
        type: String,
        default: '',
        // enum: ["Fixed Amount", "Percentage"]
    },
    extra_surcharge_amount: {
        type: String,
        default: ''
    },
 
    rebate: {
        type: String,
        default: '',
        enum: ["Yes", "No"]
    },
    rebate_type: {
        type: String,
        default: '',
        // enum: ["Fixed Amount", "Percentage"]
    },
    rebate_amount: {
        type: String,
        default: ''
    },
 
other_charges : [{
   tax_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'othercharges'
    },
     tax_amount: {
        type: String, 
        default: ''
    },
    
}],
 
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

module.exports = mongoose.model('stateRTO', stateRTOschema);
