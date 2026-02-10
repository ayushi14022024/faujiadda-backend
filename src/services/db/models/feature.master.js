
'use strict';
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FeatureMasterSchema = new Schema({


  feature_category_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'featureCategory'
    },
    feature_name: {
        type: String,
        trim: true,
        default: ''
    },
     input_type_id: {
       type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'inputtypes'
    },
    feature_description: {
        type: String,
        trim: true,
        default: ''
    },
        unit_type: {
        type: String,
     
     enum: ["", "Prefix", "Suffix"]
    },
      unit_text: {
        type: String,
        trim: true,
        default: ''
    },
   assign_to: {
        type: String,
        default: '',
        enum: ["Sub Model","Model" ,"Variant"]
    },
        add_to_comparision: {
        type: String,
        default: '',
        enum: ["Yes","No"]
    },
         add_to_specs: {
        type: String,
        default: '',
        enum: ["Yes","No"]
    },
     icon: {
        type: String,
        trim: true,
        default: ''
    },
     image_alt_text: {
        type: String,
        trim: true,
        default: ''
    },
      image_prefix: {
        type: String,
        trim: true,
        default: ''
    },
      image_size: {
        type: String,
        trim: true,
        default: ''
    },
       image_path: {
        type: String,
        trim: true,
        default: ''
    },
       order: {
        type: Number,
        default: 0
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

module.exports = mongoose.model('Featuremasters', FeatureMasterSchema);
