'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VehicleColourSchema = new Schema({
      vehicle_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Vehiclemasters'
      },
      brand_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Brands'
      },
    colour_name: {
        type: String,
        trim: true,
        default: ''
    },
    colour_type: {
        type: String,
        default: '',
        enum: ["Single Tone", "Dual Tone"]
    },
    colour_code: {
        type: [String], // Array of strings to support one or two codes
        validate: {
            validator: function (codes) {
                if (this.colour_type === 'Single Tone') {
                    return codes.length === 1;
                } else if (this.colour_type === 'Dual Tone') {
                    return codes.length === 2;
                }
                return false;
            },
            message: function (props) {
                return `Invalid number of colour codes for ${props.value.length === 1 ? 'Single' : 'Dual'} Tone.`;
            }
        },
        default: []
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
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Vehiclecolours', VehicleColourSchema);
