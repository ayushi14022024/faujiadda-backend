const JoiBase = require('@hapi/joi');
const JoiDate = require("@hapi/joi-date");

const Joi = JoiBase.extend(JoiDate);
/**
 * JOI Validation Schema for Auth Route
 */
module.exports = {
  get_single_popularcompair: Joi.object().keys({
        car1_brand_id: Joi.string().required().label('Car1 Brand'),
        car1_vehicle_id: Joi.string().required().label('Car1 Model'),
        car1_variant_id:  Joi.string().required().label('Car1 variant'),
        car2_brand_id: Joi.string().required().label('Car2 Brand'),
        car2_vehicle_id: Joi.string().required().label('Car2 Model'),
        car2_variant_id:  Joi.string().required().label('Car2 Variant'),
    })

};
