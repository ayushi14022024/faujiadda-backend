'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
/**
 * Creating Verification Schema Model
 */
const VerificationSchema = new Schema({
  user_phone_number: {
    type: String,
    required: 'Kindly enter the number'
  },
  otp: {
    type: String,
    default: ""
  },
  otp_send_time: {
    type: String,
    default: ""
  },
  Created_date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    default: 'pending'
  }
},{ timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }});

module.exports = mongoose.model('Verifications', VerificationSchema);
