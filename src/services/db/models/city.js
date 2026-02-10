'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const Cityschema = new Schema({

    city_name: {
        type: String,
        trim: true,
        default: ''
    },
    name: {
        type: String,
        trim: true,
        default: ''
    },
    state_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'States'
    },
   is_popular: {
        type: Boolean,
        default: false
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

module.exports = mongoose.model('Citys', Cityschema);
