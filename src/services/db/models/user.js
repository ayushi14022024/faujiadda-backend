'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bcrypt = require('bcryptjs');
const config = require('../../../config/environments');
/**
 * Creating User Schema Model
 */
const userSchema = new Schema({
  first_name: {
    type: String,
    default: '',
    trim: true,
  },

  last_name: {
    type: String,
    default: ''
  },

  user_email: {
    type: String,
    default: '',
    trim: true,
  },
  Created_date: {
    type: String,
    default: '',
    trim: true,
  },
  refer_code: {
    type: String,
    default: '',
    trim: true,
  },
  user_phone_number: {
    type: String,
    default: '',
    trim: true,
  },
  user_phone_verified: {
    type: Boolean,
    default: false,
  },
  user_last_login: {
    type: String,
    default: "",
  },

  deviceType: {
    type: String,
    default: '',
  },
  deviceToken: {
    type: String,
    default: '',
  },

  deviceID: {
    type: String,
    default: '',
  },
  // profile_pic: {
  //     type: String,
  //     trim: true,
  //     default: ''
  // },
  profile_pic: { type: [String], default: [] },

  activestatus: {
    type: Boolean,
    default: true
  },
  deletestatus: {
    type: Boolean,
    default: false
  },
//   user_active_status:{
//   type: Boolean,
//     default: true
//   },
//   user_delete_status:{
//  type: Boolean,
//     default: false
//   },
  address: {
    street: { type: String, default: "" },
    city_id: {
      type: mongoose.Schema.Types.ObjectId,
      default: null, // ✅ Correct
      ref: 'Citys'
    },
    state_id: {
      type: mongoose.Schema.Types.ObjectId,
      default: null, // ✅ Correct
      ref: 'States'
    },
    pin: { type: String, default: "" },
    country: { type: String, default: "" }
  }
  ,



}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('Users', userSchema);