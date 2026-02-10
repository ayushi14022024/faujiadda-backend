'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BikeRef = {
  type: mongoose.Schema.Types.ObjectId,
  required: true,
  ref: 'Bikemasters',
};

const brandRef = {
  type: mongoose.Schema.Types.ObjectId,
  required: true,
  ref: 'BikeBrands',
};

const variantRef = {
  type: mongoose.Schema.Types.ObjectId,
  required: true,
  ref: 'BikeVariants',
};

const BikeDetailSchema = new Schema({
  vehicle_id: BikeRef,
  brand_id: brandRef,
  variant_id: variantRef,
}, { _id: false });

const PopularCompareBikeSchema = new Schema(
  {
    Bike1_details: {
      type: BikeDetailSchema,
      required: true,
    },
    Bike2_details: {
      type: BikeDetailSchema,
      required: true,
    },
      activestatus: {
        type: Boolean,
        default: true
    },
    deletestatus: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  }
);

module.exports = mongoose.model('PopularCompareBikes', PopularCompareBikeSchema);
