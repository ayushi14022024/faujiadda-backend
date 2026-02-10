'use strict';
const likeunlikeModel = require('../models/likeunlike');
let instance;
const deepVehiclePopulation = [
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
            populate: deepVehiclePopulation
        },
        { path: 'sitting_id' },
        { path: 'brand_id' },
        {
            path: 'sub_vehicle_id',
            populate: [
                {
                    path: 'vehicle_id',
                    populate: deepVehiclePopulation
                },
                { path: 'transmission_id' },
                { path: 'fuel_type_id' },
                { path: 'brand_id' }
            ]
        }
    ];
}
function getRatingPopulation() {
    return [
        {
            path: 'vehicle_id',
            populate: deepVehiclePopulation
        },
        {
            path: 'rating_user_id',
            populate: [
                { path: 'address.state_id' },
                { path: 'address.city_id' }
            ]
        },
        {
            path: 'variant_id',
            populate: getVariantPopulation()
        },
    ];
}

/*********************************************
 * METHODS FOR HANDLING likeunlike MODEL QUERIES
 *********************************************/
class likeunlike {
    constructor() {
        //if likeunlike instance already exists then return
        if (instance) {
            return instance;
        }
        this.instance = this;
        this._likeunlikeController = likeunlikeModel;
    }
    createlikeunlike(likeunlikeObj) {
        let model = new this._likeunlikeController(likeunlikeObj);
        return model.save(likeunlikeObj)
          
    }
    getlikeunlikeDetailsByQuery(query, projection = {}) {
        return this._likeunlikeController.find(query, projection)
            .populate({
                path: 'rating_id',
                populate: getRatingPopulation()
            })
            .populate({
                path: 'likeunlike_user_id',
                populate: [
                    { path: 'address.state_id' },
                    { path: 'address.city_id' }
                ]
            })

            ;
    }
    getOneByQuery(query) {
        return this._likeunlikeController.findOne(query)
            .populate({
                path: 'rating_id',
                populate: getRatingPopulation()
            })
            .populate({
                path: 'likeunlike_user_id',
                populate: [
                    { path: 'address.state_id' },
                    { path: 'address.city_id' }
                ]
            });
    }
    getlikeunlikeDetailsById(likeunlikeId, projection) {
        if (projection) {
            return this._likeunlikeController.findOne({ _id: likeunlikeId }, projection)
                .populate({
                    path: 'rating_id',
                    populate: getRatingPopulation()
                })
                .populate({
                    path: 'likeunlike_user_id',
                    populate: [
                        { path: 'address.state_id' },
                        { path: 'address.city_id' }
                    ]
                });
        }
        return this._likeunlikeController.findOne({ _id: likeunlikeId })
            .populate({
                path: 'rating_id',
                populate: getRatingPopulation()
            })
            .populate({
                path: 'likeunlike_user_id',
                populate: [
                    { path: 'address.state_id' },
                    { path: 'address.city_id' }
                ]
            })
    }
    updatelikeunlikeDetailsById(likeunlikeId, updatedObj) {
        return this._likeunlikeController.findByIdAndUpdate(likeunlikeId, { $set: updatedObj })
            .populate({
                path: 'rating_id',
                populate: getRatingPopulation()
            })
            .populate({
                path: 'likeunlike_user_id',
                populate: [
                    { path: 'address.state_id' },
                    { path: 'address.city_id' }
                ]
            });
    }
    updatelikeunlikeByQuery(query, updatedObj, option) {
        return this._likeunlikeController.updateMany(query, { $set: updatedObj }, option)
            .populate({
                path: 'rating_id',
                populate: getRatingPopulation()
            })
            .populate({
                path: 'likeunlike_user_id',
                populate: [
                    { path: 'address.state_id' },
                    { path: 'address.city_id' }
                ]
            });
    }
    deletelikeunlikeById(likeunlikeId) {
        return this._likeunlikeController.findByIdAndRemove(likeunlikeId);
    }
}
module.exports = new likeunlike();
