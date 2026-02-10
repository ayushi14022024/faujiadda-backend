'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VehicleMasterSchema = new Schema({
    brand_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Brands'
    },
    vehicle_name: {
        type: String,
        trim: true,
        default: ''
    },
    body_type_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'vehicleBodytype'
    },
    default_image_url: {
        type: String,
        trim: true,
        default: ''
    },

    default_image_alt_text: {
        type: String,
        trim: true,
        default: ''
    },
    default_image_prefix: {
        type: String,
        trim: true,
        default: ''
    },
    default_image_size: {
        type: String,
        trim: true,
        default: ''
    },
    default_image_path: {
        type: String,
        trim: true,
        default: ''
    },
    brochure_image_url: {
        type: String,
        trim: true,
        default: ''
    },
    brochure_image_size: {
        type: String,
        trim: true,
        default: ''
    },
    brochure_image_path: {
        type: String,
        trim: true,
        default: ''
    },
    similar_model: [{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Vehiclemasters'
    }],

    compair_model: [{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Vehiclemasters'
    }],
    order: {
        type: Number,
        default: 0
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

module.exports = mongoose.model('Vehiclemasters', VehicleMasterSchema);
