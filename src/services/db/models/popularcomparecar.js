'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const vehicleRef = {
  type: mongoose.Schema.Types.ObjectId,
  required: true,
  ref: 'Vehiclemasters',
};

const brandRef = {
  type: mongoose.Schema.Types.ObjectId,
  required: true,
  ref: 'Brands',
};

const variantRef = {
  type: mongoose.Schema.Types.ObjectId,
  required: true,
  ref: 'Variants',
};

const CarDetailSchema = new Schema({
  vehicle_id: vehicleRef,
  brand_id: brandRef,
  variant_id: variantRef,
}, { _id: false });

const PopularCompareCarSchema = new Schema(
  {
    car1_details: {
      type: CarDetailSchema,
      required: true,
    },
    car2_details: {
      type: CarDetailSchema,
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

module.exports = mongoose.model('PopularCompareCars', PopularCompareCarSchema);
