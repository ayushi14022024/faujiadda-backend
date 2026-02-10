'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BikeFaqsSchema = new Schema({
	
    vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Bikemasters'
  },
  brand_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'BikeBrands'
  },
    
    question: {
        type: String,
        trim: true,
        default: ''
    },
    answer: {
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

module.exports = mongoose.model('BikeFaqs', BikeFaqsSchema);
