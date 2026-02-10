'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VehicleFeatureSchema = new Schema({
    brand_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Brands'
      },
  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
       default:null,
    ref: 'Vehiclemasters'
  },

  sub_vehicle_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'subvehicle',
          default:null
      },

  variant_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Variants',
    default:null
  },
  features: [
    {
      feature_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Featuremasters'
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

module.exports = mongoose.model('Vehiclefeatures', VehicleFeatureSchema);
