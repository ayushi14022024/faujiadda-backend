'use strict';
const ratingModel = require('../models/rating');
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

/*********************************************
 * METHODS FOR HANDLING rating MODEL QUERIES
 *********************************************/
class rating {
    constructor() {
        //if rating instance already exists then return
        if(instance) {
            return instance;
        }
        this.instance = this;
        this._ratingController = ratingModel;
    }
    createrating(ratingObj) {
        let model = new this._ratingController(ratingObj);
        return model.save(ratingObj);
    }
    getratingDetailsByQuery(query,projection = {}){
        return this._ratingController.find(query, projection)
    .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate({
  path: 'rating_user_id',
  populate: [
    { path: 'address.state_id' },
    { path: 'address.city_id' }
  ]
})

    ;
    } 

    getratingDetailsById(ratingId, projection) {
        if (projection) {
            return this._ratingController.findOne({ _id: ratingId }, projection)
            .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate({
  path: 'rating_user_id',
  populate: [
    { path: 'address.state_id' },
    { path: 'address.city_id' }
  ]
})
        }
        return this._ratingController.findOne({ _id: ratingId })
        .populate({
      path: 'vehicle_id',
      populate: deepVehiclePopulation
    })
    .populate({
      path: 'variant_id',
      populate: getVariantPopulation()
    })
    .populate({
  path: 'rating_user_id',
  populate: [
    { path: 'address.state_id' },
    { path: 'address.city_id' }
  ]
})
    }
    updateratingDetailsById(ratingId, updatedObj) {
        return this._ratingController.findByIdAndUpdate(ratingId, { $set : updatedObj });
    }
    updateratingByQuery(query, updatedObj, option) {
        return this._ratingController.updateMany(query, { $set: updatedObj }, option);
    }
    deleteratingById(ratingId) {
        return this._ratingController.findByIdAndRemove(ratingId);
    }
}
module.exports = new rating();
