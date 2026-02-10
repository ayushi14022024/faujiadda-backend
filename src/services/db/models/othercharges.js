'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const otherchargesschema = new Schema({

    tax_name: {
        type: String,
        trim: true,
        default: ''
    },
    states_id: [{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'States'
    }],
    cities_id:[
        {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Citys'
        }
      ],
      description: {
        type: String,
        trim: true,
        default: ''
    },

     bh_calculator: {
        type: String,
        default: '',
        enum: ["Yes", "No"]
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

module.exports = mongoose.model('othercharges', otherchargesschema);
