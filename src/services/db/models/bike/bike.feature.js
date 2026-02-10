'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BikeFeatureSchema = new Schema({
    brand_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'BikeBrands'
      },
  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
       default:null,
    ref: 'Bikemasters'
  },

  variant_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BikeVariants',
    default:null
  },
  features: [
    {
      feature_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'BikeFeaturemasters'
      },
      feature_value: {
        type: String,
        default: ""
      }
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

module.exports = mongoose.model('Bikefeatures', BikeFeatureSchema);
