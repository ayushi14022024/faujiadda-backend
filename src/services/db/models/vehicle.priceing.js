'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const StatePricingSchema = new Schema({
  state_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'States',
  },
  csd_base_price: {
    type: String,
    trim: true,
    default: '',
  },
  CSD_ex_showroom_price: {
    type: String,
    trim: true,
    default: '',
  },
  exshowroom_civil_price: {
    type: String,
    trim: true,
    default: '',
  }
}, { _id: false });

const VehiclePriceingSchema = new Schema({
  brand_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Brands'
  },
  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Vehiclemasters'
  },
  variant_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Variants'
  },
  index_number: {
    type: String,
    default: ''
  },
  states: {
    type: [StatePricingSchema],
    required: true,
    validate: [(val) => val.length > 0, 'At least one state is required']
  },
    activestatus: {
        type: Boolean,
        default: true
    },
  deletestatus: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
});

module.exports = mongoose.model('Vehiclepriceings', VehiclePriceingSchema);
