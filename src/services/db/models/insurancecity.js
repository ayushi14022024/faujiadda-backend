'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const insurancecitychema = new Schema({

    city_group_name: {
        type: String,
        trim: true,
        default: ''
    },
     cities_id:[
           {
               type: mongoose.Schema.Types.ObjectId,
               required: true,
               ref: 'Citys'
           }
         ],
      activestatus: {
        type: Boolean,
        default: true
    },
 deletestatus: {
        type: Boolean,
        default: false
    }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('insurancecity', insurancecitychema);
