const JoiBase = require('@hapi/joi');
const JoiDate = require("@hapi/joi-date");

const Joi = JoiBase.extend(JoiDate);
/**
 * JOI Validation Schema for Auth Route
 */
module.exports = {


	add_rating: Joi.object().keys({
		rating: Joi
			.string()
			.trim()
			.required()
			.label("Star Rating"),
		title: Joi
			.string()
			.trim()
			.required()
			.label("Title"),
		comment: Joi
			.string()
			.trim()
			.required()
			.label("Comment"),

		rating_user_id: Joi.string().required().label('User'),
		vehicle_id: Joi.string().required().label('Model'),
		variant_id: Joi.string().allow("").optional().label('Variant'),
		activestatus: Joi.boolean().allow("").optional().label('activestatus '),
	})

};
