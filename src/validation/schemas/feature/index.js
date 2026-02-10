const JoiBase = require('@hapi/joi');
const JoiDate = require("@hapi/joi-date");

const Joi = JoiBase.extend(JoiDate);
/**
 * JOI Validation Schema for Auth Route
 */
module.exports = {

    add_feature: Joi.object().keys({


        feature_name: Joi
            .string()
            .trim()
            .required()
            .label("feature Name"),

        feature_category_id: Joi
            .string()
            .trim()
            .required()
            .label("feature Category Name"),
        input_type_id: Joi
            .string()
            .trim()
            .required()
            .label("Input Type Name"),
        feature_description: Joi
            .string()
            .trim()
            .required()
            .label("feature Description"),
        assign_to: Joi
            .string()
            .trim()
            .required()
            .label("Assign to"),
        add_to_comparision: Joi
            .string()
            .trim()
            .required()
            .label("Add to Comparision"),
        unit_type: Joi
            .string()
            .trim()
            .required()
            .label("Unit Type"),
        unit_text: Joi
            .string()
            .trim()
            .required()
            .label("Unit Text"),
             activestatus : Joi.boolean().allow("").optional().label('activestatus '),

    }),
    update_feature: Joi.object().keys({

        feature_name: Joi
            .string()
            .trim()
            .required()
            .label("feature Name"),

        feature_category_id: Joi
            .string()
            .trim()
            .required()
            .label("feature Category Name"),
        input_type_id: Joi
            .string()
            .trim()
            .required()
            .label("Input Type Name"),
        feature_description: Joi
            .string()
            .trim()
            .required()
            .label("feature Description"),
        assign_to: Joi
            .string()
            .trim()
            .required()
            .label("Assign to"),
        add_to_comparision: Joi
            .string()
            .trim()
            .required()
            .label("Add to Comparision"),
        unit_type: Joi
            .string()
            .trim()
            .required()
            .label("Unit Type"),
        unit_text: Joi
            .string()
            .trim()
            .required()
            .label("Unit Text"),
 activestatus : Joi.boolean().allow("").optional().label('activestatus '),
        _id: Joi.string().allow("").optional().label('ID'),
    })

};
