const JoiBase = require('@hapi/joi');
const JoiDate = require("@hapi/joi-date");

const Joi = JoiBase.extend(JoiDate);
/**
 * JOI Validation Schema for Auth Route
 */
module.exports = {

    add_state: Joi.object().keys({
    
        
        state_name: Joi
            .string()
            .trim()
            .required()
            .label("state Name"),
        
         state_code: Joi.string().required().label('State Code ')
      
        
    }),
    update_state: Joi.object().keys({
        state_name: Joi
            .string()
            .trim()
            .required()
            .label("State Name"),
        
        state_code: Joi.string().required().label('State Code '),
    
        _id: Joi.string().allow("").optional().label('ID'),
    })
    
};
