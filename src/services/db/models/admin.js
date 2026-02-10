"use strict";
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require("bcryptjs");
const config = require("../../../config/environments");
/**
 * Creating User Schema Model
 */
const adminUserSchema = new Schema(
  {
    admin_name: {
      type: String,
      default: '',
      trim: true,
    },
    admin_phone_number: {
      type: String,
      default: ""
    },
    admin_email: {
      type: String,
      required: true,
      trim: true,
    },
    admin_password: {
      type: String,
      required: true,
    },
    admin_email_verified: {
      type: Boolean,
      default: false,
    },

    admin_last_login: {
      type: String,
      default: "",
    },
    admin_role: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Roles'
      },
   
  

  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);
/**
 * Method to Encrypt Admin password before Saving to Database
 */
adminUserSchema.pre("save", function (next) {
  let admin = this;
  let salt = config.bcrypt.saltValue;
  // only hash the password if it has been modified (or is new)
  if (!admin.isModified("admin_password")) {
    return next();
  }
  // generate a salt
  bcrypt.genSalt(salt, function (err, salt) {
    if (err) return next(err);
    // hash the password with new salt
    bcrypt.hash(admin.admin_password, salt, function (err, hash) {
      if (err) return next(err);
      // override the plain password with the hashed one
      admin.admin_password = hash;
      next();
    });
  });
});

module.exports = mongoose.model("Admins", adminUserSchema);
