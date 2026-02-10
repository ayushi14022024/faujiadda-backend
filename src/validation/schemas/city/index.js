const JoiBase = require('@hapi/joi');
const JoiDate = require("@hapi/joi-date");

const Joi = JoiBase.extend(JoiDate);
/**
 * JOI Validation Schema for Auth Route
 */
module.exports = {

    
	add_city: Joi.object().keys({
	
		
		city_name: Joi
			.string()
			.trim()
			.required()
			.label("City Name"),
		
	     state_id: Joi.string().required().label('State '),
       is_popular: Joi.boolean().allow("").optional().label('is_popular '),
		  activestatus : Joi.boolean().allow("").optional().label('is_popular '),
	}),
	update_city: Joi.object().keys({
		city_name: Joi
			.string()
			.trim()
			.required()
			.label("City Name"),
		
	     state_id: Joi.string().required().label('State '),
        is_popular: Joi.boolean().allow("").optional().label('is_popular '),
		  activestatus : Joi.boolean().allow("").optional().label('is_popular '),
		 _id: Joi.string().allow("").optional().label('ID'),
	})
	
};
