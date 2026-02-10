const JoiBase = require("@hapi/joi");
const JoiDate = require("@hapi/joi-date");

const Joi = JoiBase.extend(JoiDate);
/**
 * JOI Validation Schema for Profile Route
 */
const number_validation = /^[0-9]*$/;
const float_number_validation = /^[0-9.]*$/;
module.exports = {

  addProfile: Joi.object().keys({

    user_name: Joi.string().min(3).max(16).required().regex(/^[0-9A-Za-z\s!"#$%&'()*+,-./:;<=>?@[\\\]^_`{|}~]+$/).error(new Error('UserName must be minimum of 6 character and maximum of 16 characters long !')),
    phone_number: Joi.string().min(6).max(16).required().label('Phone Number'),
    user_email: Joi.string().required().label('Email'),
    street: Joi.string().allow("").optional().label("Street"),
    city_id: Joi.string().allow("").optional().label("City"),
    state_id: Joi.string().allow("").optional().label("State"),
    pin: Joi.string().allow("").optional().label("Pin"),
    country: Joi.string().allow("").optional().label("Country"),


  }),
  updateProfile: Joi.object().keys({

    user_name: Joi.string().min(3).required().label("User Name"),
    phone_number: Joi.string().min(6).max(16).required().label('Phone Number'),
    user_email: Joi.string().required().label('Email'),
    street: Joi.string().allow("").optional().label("Street"),
    city_id: Joi.string().allow("").optional().label("City"),
    state_id: Joi.string().allow("").optional().label("State"),
    pin: Joi.string().allow("").optional().label("Pin"),
    country: Joi.string().allow("").optional().label("Country"),

  }),
  user_deleteAccount: Joi.object().keys({
    active: Joi.boolean().required().label("Active Status"),

  }),
};
