'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BikeTagSchema = new Schema({
  tag_name: {
    type: String,
    trim: true,
    default: ''
  },
  slug: {
    type: String,
    trim: true,
    default: ''
  },
  short_code: {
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
  },

  // 🔻 New field: brandmodels (array of objects)
  brandmodels: [
    {
      brand_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BikeBrands',
        required: true
      },
      models: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Bikemasters',
          required: true
        }
      ]
    }
  ]

}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('BikeTags', BikeTagSchema);
