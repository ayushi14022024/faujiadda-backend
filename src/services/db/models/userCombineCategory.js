'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userCombineCategoryschema = new Schema({

    user_category_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'userCategorys'
    },

    user_service_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'userServices'
    },

    user_paylevel_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'userPaylevels'
    },
      from_user_paylevel_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'userPaylevels'
    },
    user_combine_category_name: {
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

}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('userCombineCategorys', userCombineCategoryschema);
