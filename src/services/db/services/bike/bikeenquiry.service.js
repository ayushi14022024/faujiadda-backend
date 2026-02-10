'use strict';
const enquiryModel = require('../../models/bike/bikeenquiry');
let instance;
const deepBikePopulation = [
    { path: 'brand_id' },
    { path: 'body_type_id' },
    {
        path: 'similar_model',
        populate: [
            { path: 'brand_id' },
            { path: 'body_type_id' },
            {
                path: 'similar_model',
                populate: [
                    { path: 'brand_id' },
                    { path: 'body_type_id' }
                ]
            },
            {
                path: 'compair_model',
                populate: [
                    { path: 'brand_id' },
                    { path: 'body_type_id' }
                ]
            }
        ]
    },
    {
        path: 'compair_model',
        populate: [
            { path: 'brand_id' },
            { path: 'body_type_id' },
            {
                path: 'similar_model',
                populate: [
                    { path: 'brand_id' },
                    { path: 'body_type_id' }
                ]
            },
            {
                path: 'compair_model',
                populate: [
                    { path: 'brand_id' },
                    { path: 'body_type_id' }
                ]
            }
        ]
    }
];

function getVariantPopulation() {
    return [
        {
            path: 'vehicle_id',
            populate: deepBikePopulation
        },
        { path: 'brand_id' },
       
    ];
}

/*********************************************
 * METHODS FOR HANDLING enquiry MODEL QUERIES
 *********************************************/
class enquiry {
    constructor() {
        //if enquiry instance already exists then return
        if (instance) {
            return instance;
        }
        this.instance = this;
        this._enquiryController = enquiryModel;
    }
    createenquiry(enquiryObj) {
        let model = new this._enquiryController(enquiryObj);
        return model.save(enquiryObj);
    }
    getenquiryDetailsByQuery(query, projection = {}) {
        return this._enquiryController.find(query, projection)
            .populate({
                path: 'vehicle_id',
                populate: deepBikePopulation
            })
            .populate({
                path: 'variant_id',
                populate: getVariantPopulation()
            })
            .populate({
                path: 'enquiry_user_id',
                populate: [
                    { path: 'address.state_id' },
                    { path: 'address.city_id' }
                ]
            })
            .populate('city_id')

            ;
    }

    getenquiryDetailsById(enquiryId, projection) {
        if (projection) {
            return this._enquiryController.findOne({ _id: enquiryId }, projection)
                .populate({
                    path: 'vehicle_id',
                    populate: deepBikePopulation
                })
                .populate({
                    path: 'variant_id',
                    populate: getVariantPopulation()
                })
                .populate({
                    path: 'enquiry_user_id',
                    populate: [
                        { path: 'address.state_id' },
                        { path: 'address.city_id' }
                    ]
                })
                .populate('city_id')
        }
        return this._enquiryController.findOne({ _id: enquiryId })
            .populate({
                path: 'vehicle_id',
                populate: deepBikePopulation
            })
            .populate({
                path: 'variant_id',
                populate: getVariantPopulation()
            })
            .populate({
                path: 'enquiry_user_id',
                populate: [
                    { path: 'address.state_id' },
                    { path: 'address.city_id' }
                ]
            })
            .populate('city_id')
    }
    updateenquiryDetailsById(enquiryId, updatedObj) {
        return this._enquiryController.findByIdAndUpdate(enquiryId, { $set: updatedObj });
    }
    updateenquiryByQuery(query, updatedObj, option) {
        return this._enquiryController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteenquiryById(enquiryId) {
        return this._enquiryController.findByIdAndRemove(enquiryId);
    }
}
module.exports = new enquiry();
