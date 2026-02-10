const Router = require("express").Router();
/**
 * Controllers
 */
const adminBikeFeatureMasterController = require("../../controller").BikefeatureMasterInfobyAdmin;
const adminBikeFeatureCategoryController = require("../../controller").BikefeaturecategoryInfobyAdmin;
const adminBikeBrandController = require("../../controller").BikeBrandInfobyAdmin;
const adminBikeColourController = require("../../controller").BikeColourInfobyAdmin;
const adminBikeMasterController = require("../../controller").BikeMasterInfobyAdmin;
const adminBikeVarientController = require("../../controller").BikeVarientInfobyAdmin;
const adminBikeFeatureController = require("../../controller").BikeFeatureInfobyAdmin;
const adminBikeGalleryController = require("../../controller").BikeGalleryInfobyAdmin;
const adminBikeBodytypeController = require("../../controller").BikeBodytypeInfobyAdmin;
const adminBikePriceingController = require("../../controller").BikePriceingInfobyAdmin;
const adminBikeFaqController = require("../../controller").BikeFaqInfobyAdmin;
const adminBikeInputTypeController = require("../../controller").BikeInputTypeInfobyAdmin;
const adminBikeImageTypeController = require("../../controller").BikeImageTypeInfobyAdmin;
const adminBikeTagController = require("../../controller").BikeTagInfobyAdmin;
const adminBikeBrandFaqController = require("../../controller").BikeBransFaqInfobyAdmin;
const adminBikeAssignColourController = require("../../controller").BikeAssignColourInfobyAdmin;
const adminPopularCompareBikeController = require("../../controller").PopularCompareBikeInfobyAdmin;
const adminBikeRatingController = require("../../controller").BikeRatingInfobyAdmin;

const multerService = require('../../services/myMulter');
module.exports = () => {


    /**
        * Feature Master Route      
        */
    Router.get("/admin/get-all-bikefeaturemaster", adminBikeFeatureMasterController.get_admin_allfeatureMaster);
    Router.get("/admin/get-all-bikefeaturemaster-by-assignto/:assign", adminBikeFeatureMasterController.get_admin_allfeatureMaster_by_assignto);
    Router.get("/admin/get-all-bikefeaturemaster-active", adminBikeFeatureMasterController.get_admin_all_active_featureMaster);
    Router.post("/admin/add/bikefeaturemaster", multerService.uploadFile(["icon"]).single('icon'), adminBikeFeatureMasterController.add_admin_featureMaster);
    Router.post('/admin/update/bikefeaturemaster', multerService.uploadFile(["icon"]).single('icon'), adminBikeFeatureMasterController.update_admin_featureMaster);
    Router.post("/admin/delete/bikefeaturemaster/:_id", adminBikeFeatureMasterController.delete_admin_featureMaster);
    Router.post('/admin/update/activeinactive/bikefeaturemaster', adminBikeFeatureMasterController.update_admin_active_inactive);

    /**
  
   /**
   * Feature Category Master Route
   */
    Router.get("/admin/get-all-bikefeaturecategorymaster", adminBikeFeatureCategoryController.get_admin_allfeatureCategoryMaster);
    Router.get("/admin/get-all-bikefeaturecategorymaster-active", adminBikeFeatureCategoryController.get_admin_all_active_featureCategoryMaster);
    Router.post("/admin/add/bikefeaturecategorymaster", adminBikeFeatureCategoryController.add_admin_featureCategoryMaster);
    Router.post('/admin/update/bikefeaturecategorymaster', adminBikeFeatureCategoryController.update_admin_featureCategoryMaster);
    Router.post("/admin/delete/bikefeaturecategorymaster/:_id", adminBikeFeatureCategoryController.delete_admin_featureCategoryMaster);
    Router.post('/admin/update/activeinactive/bikefeaturecategorymaster', adminBikeFeatureCategoryController.update_admin_active_inactive);

    /**
 
 /**
  * Bike Brand Route
  */
    Router.get("/admin/get-all-bikebrand", adminBikeBrandController.get_admin_allBikeBrand);
    Router.get("/admin/get-all-bikebrand-active", adminBikeBrandController.get_admin_all_active_BikeBrand);
    Router.post("/admin/add/bikebrand", multerService.uploadFile(["brand_logo"]).single('brand_logo'), adminBikeBrandController.add_admin_BikeBrand);
    Router.post('/admin/update/bikebrand', multerService.uploadFile(["brand_logo"]).single('brand_logo'), adminBikeBrandController.update_admin_BikeBrand);

    Router.post('/admin/update/activeinactive/bikebrand', adminBikeBrandController.update_admin_active_inactive_Bikebrand);

    Router.post("/admin/delete/bikebrand/:_id", adminBikeBrandController.delete_admin_BikeBrand);
    /**
  
     /**
   * Bike Colour Route
   */
    Router.get("/admin/get-all-bikecolour", adminBikeColourController.get_admin_allBikeColour);
    // Router.get("/admin/get-all-bikecolour-active", adminBikeColourController.get_admin_all_active_BikeColour);
    Router.get("/admin/get-all-bikecolour-active", adminBikeColourController.get_admin_allBikeColour_withbrandBikename);
    Router.post("/admin/add/bikecolour", adminBikeColourController.add_admin_BikeColour);
    Router.post('/admin/update/bikecolour', adminBikeColourController.update_admin_BikeColour);
    Router.post('/admin/update/activeinactive/bikecolour', adminBikeColourController.update_admin_active_inactive);
    Router.post("/admin/delete/bikecolour/:_id", adminBikeColourController.delete_admin_BikeColour);
    /*
     /**
   * Bike Master Route
   */
    Router.get("/admin/get-all-bikemaster", adminBikeMasterController.get_admin_allBikeMaster);
    Router.get("/admin/get-all-bikemaster-active", adminBikeMasterController.get_admin_all_active_BikeMaster);
    Router.get("/admin/get-all-bikemaster-brandid/:_id", adminBikeMasterController.get_admin_allBikeMaster_brandId);
    Router.post("/admin/add/bikemaster", multerService.uploadMultipleFile().fields([
        { name: "default_image_url", maxCount: 1 },
        { name: "brochure_image_url", maxCount: 1 },
    ]),
        adminBikeMasterController.add_admin_BikeMaster
    );
    Router.post("/admin/update/bikemaster", multerService.uploadMultipleFile().fields([
        { name: "default_image_url", maxCount: 1 },
        { name: "brochure_image_url", maxCount: 1 },
    ]),
        adminBikeMasterController.update_admin_BikeMaster
    );
    Router.post('/admin/update/activeinactive/bikemaster', adminBikeMasterController.update_admin_active_inactive_Bikemaster);
    Router.post('/admin/delete/bikemaster/:_id', adminBikeMasterController.delete_admin_BikeMaster);
    Router.post("/admin/multipledelete/bikemaster", adminBikeMasterController.multiple_delete_admin_Bikemaster);



    /**
     /**
   * Bike Varient Route
   */
    Router.get("/admin/get-all-bikevarient", adminBikeVarientController.get_admin_allBikeVarient_by_BikeId);
    Router.get("/admin/get-all-bikevarient-active", adminBikeVarientController.get_admin_all_active_BikeVarient_by_BikeId);
    Router.post("/admin/add/bikevarient", multerService.uploadFile(["icon"]).single('icon'), adminBikeVarientController.add_admin_BikeVarient);
    Router.post('/admin/update/bikevarient', multerService.uploadFile(["icon"]).single('icon'), adminBikeVarientController.update_admin_BikeVarient);
    Router.post("/admin/delete/bikevarient/:_id", adminBikeVarientController.delete_admin_BikeVarient);
    Router.post('/admin/update/activeinactive/bikevarient', adminBikeVarientController.update_admin_active_inactive);
    Router.post("/admin/multipledelete/bikevarient", adminBikeVarientController.multiple_delete_admin_Bikevariant);

    /** 
         /**
   * Bike Feature Route
   */
    Router.get("/admin/get-all-bikefeature", adminBikeFeatureController.get_admin_allBikeFeature);
    Router.get("/admin/get-all-bikefeature-active", adminBikeFeatureController.get_admin_all_active_BikeFeature);
    Router.post("/admin/add/bikefeature", adminBikeFeatureController.add_admin_BikeFeature);
    Router.post('/admin/update/bikefeature', adminBikeFeatureController.update_admin_BikeFeature);
    Router.post("/admin/delete/bikefeature/:_id", adminBikeFeatureController.delete_admin_BikeFeature);
    Router.get("/admin/get-all-bikefeature-by-bikevarientid", adminBikeFeatureController.get_admin_allBikefeature_by_BikevarientId);
    Router.post('/admin/update/activeinactive/bikefeature', adminBikeFeatureController.update_admin_active_inactive);

    /** 
    /**
   * Bike Brand Route
   */
    Router.get("/admin/get-all-bikegallery", adminBikeGalleryController.get_admin_allBikeGallery);
    Router.get("/admin/get-all-bikegallery-active", adminBikeGalleryController.get_admin_all_active_BikeGallery);
    Router.post("/admin/add/bikegallery", multerService.uploadFile(["image_url"]).single('image_url'), adminBikeGalleryController.add_admin_BikeGallery);
    Router.post('/admin/update/bikegallery', multerService.uploadFile(["image_url"]).single('image_url'), adminBikeGalleryController.update_admin_BikeGallery);
    Router.post('/admin/update/activeinactive/bikegallery', adminBikeGalleryController.update_admin_active_inactive);
    Router.post("/admin/delete/bikegallery/:_id", adminBikeGalleryController.delete_admin_BikeGallery);
    Router.post("/admin/multipledelete/bikegallery", adminBikeGalleryController.multiple_delete_admin_Bikegallery);

    /**  
      /**
   * Bike Body Type Route
   */
    Router.get("/admin/get-all-bikebodytype", adminBikeBodytypeController.get_admin_allBikeBodytypeMaster);
    Router.get("/admin/get-all-bikebodytype-active", adminBikeBodytypeController.get_admin_all_active_BikeBodytypeMaster);
    Router.post("/admin/add/bikebodytype", multerService.uploadFile(["icon"]).single('icon'), adminBikeBodytypeController.add_admin_BikeBodytypeMaster);
    Router.post('/admin/update/bikebodytype', multerService.uploadFile(["icon"]).single('icon'), adminBikeBodytypeController.update_admin_BikeBodytypeMaster);
    Router.post('/admin/update/activeinactive/bikebodytype', adminBikeBodytypeController.update_admin_active_inactive);
    Router.post("/admin/delete/bikebodytype/:_id", adminBikeBodytypeController.delete_admin_BikeBodytypeMaster);
    /**  
     
         /**
   * Bike Priceing Route
   */
    Router.get("/admin/get-all-bikepriceing", adminBikePriceingController.get_admin_allBikePriceing);
    Router.get("/admin/get-all-bikepriceing-active", adminBikePriceingController.get_admin_all_active_BikePriceing);
    Router.post("/admin/add/bikepriceing", adminBikePriceingController.add_admin_BikePriceing);
    Router.post('/admin/update/bikepriceing', adminBikePriceingController.update_admin_BikePriceing);
    Router.post("/admin/delete/bikepriceing/:_id", adminBikePriceingController.delete_admin_BikePriceing);
    Router.post("/admin/multipledelete/bikepriceing", adminBikePriceingController.multiple_delete_admin_BikePriceing);
    Router.get("/admin/get-multipleidsforedit/bikepriceing", adminBikePriceingController.get_admin_ids_for_edit_BikePriceing);
    Router.post("/admin/multipleupdate/bikepriceing", adminBikePriceingController.multiple_update_admin_BikePriceing);
    Router.post('/admin/update/activeinactive/bikepriceing', adminBikePriceingController.update_admin_active_inactive);


    /** 
            /**
   * Bike Faq Route
   */
    Router.get("/admin/get-all-bikefaq", adminBikeFaqController.get_admin_allBikeFaq);
    Router.get("/admin/get-all-bikefaq-active", adminBikeFaqController.get_admin_all_active_BikeFaq);
    Router.post("/admin/add/bikefaq", adminBikeFaqController.add_admin_BikeFaq);
    Router.post('/admin/update/bikefaq', adminBikeFaqController.update_admin_BikeFaq);
    Router.post('/admin/update/activeinactive/bikefaq', adminBikeFaqController.update_admin_active_inactive);
    Router.post("/admin/delete/bikefaq/:_id", adminBikeFaqController.delete_admin_BikeFaq);
    Router.post("/admin/multipledelete/bikefaq", adminBikeFaqController.multiple_delete_admin_Bikefaq);

    /** 
        
     /**
     * Bike Input Type Route
     */
    Router.get("/admin/get-all-bikeinputtype", adminBikeInputTypeController.get_admin_allinputtype);
    Router.get("/admin/get-all-bikeinputtype-active", adminBikeInputTypeController.get_admin_all_active_inputtype);
    Router.post("/admin/add/bikeinputtype", adminBikeInputTypeController.add_admin_inputtype);
    Router.post('/admin/update/bikeinputtype', adminBikeInputTypeController.update_admin_inputtype);
    Router.post("/admin/delete/bikeinputtype/:_id", adminBikeInputTypeController.delete_admin_inputtype);
    Router.post('/admin/update/activeinactive/bikeinputtype', adminBikeInputTypeController.update_admin_active_inactive);

    /** 
      
/**
   * Bike image Type Route
   */
    Router.get("/admin/get-all-bikeimagetype", adminBikeImageTypeController.get_admin_allimagetype);
    Router.get("/admin/get-all-bikeimagetype-active", adminBikeImageTypeController.get_admin_all_active_imagetype);
    Router.post("/admin/add/bikeimagetype", adminBikeImageTypeController.add_admin_imagetype);
    Router.post('/admin/update/bikeimagetype', adminBikeImageTypeController.update_admin_imagetype);
    Router.post("/admin/delete/bikeimagetype/:_id", adminBikeImageTypeController.delete_admin_imagetype);
    Router.post('/admin/update/activeinactive/bikeimagetype', adminBikeImageTypeController.update_admin_active_inactive);
    /** 

/**
   * Bike Tag Route
   */
    Router.get("/admin/get-all-biketag", adminBikeTagController.get_admin_allBikeTag);
    Router.get("/admin/get-all-biketag-active", adminBikeTagController.get_admin_all_active_BikeTag);
    Router.post("/admin/add/biketag", adminBikeTagController.add_admin_BikeTag);
    Router.post('/admin/update/biketag', adminBikeTagController.update_admin_BikeTag);
    Router.post('/admin/update/activeinactive/biketag', adminBikeTagController.update_admin_active_inactive);
    Router.post("/admin/delete/biketag/:_id", adminBikeTagController.delete_admin_BikeTag);
    /** 


 /**
   * Bike Assign Colour Route
   */
    Router.get("/admin/get-all-bikeassigncolour", adminBikeAssignColourController.get_admin_allBikeAssignColour);
    Router.get("/admin/get-all-bikeassigncolour-active", adminBikeAssignColourController.get_admin_all_active_BikeAssignColour);
    Router.post("/admin/add/bikeassigncolour", multerService.uploadFile(["vehicle_colour_image"]).single('vehicle_colour_image'), adminBikeAssignColourController.add_admin_BikeAssignColour);
    Router.post('/admin/update/bikeassigncolour', multerService.uploadFile(["vehicle_colour_image"]).single('vehicle_colour_image'), adminBikeAssignColourController.update_admin_BikeAssignColour);
    Router.post('/admin/update/activeinactive/bikeassigncolour', adminBikeAssignColourController.update_admin_active_inactive);
    Router.post("/admin/delete/bikeassigncolour/:_id", adminBikeAssignColourController.delete_admin_BikeAssignColour);
    Router.post("/admin/multipledelete/bikeassigncolour", adminBikeAssignColourController.multiple_delete_admin_assigncolour);

    /** 

 * Brand Faq Route
   */
    Router.get("/admin/get-all-bikebrandfaq", adminBikeBrandFaqController.get_admin_allbrandFaq);
    Router.get("/admin/get-all-bikebrandfaq-active", adminBikeBrandFaqController.get_admin_all_active_brandFaq);
    Router.post("/admin/add/bikebrandfaq", adminBikeBrandFaqController.add_admin_brandFaq);
    Router.post('/admin/update/bikebrandfaq', adminBikeBrandFaqController.update_admin_brandFaq);
    Router.post("/admin/delete/bikebrandfaq/:_id", adminBikeBrandFaqController.delete_admin_brandFaq);
    Router.post("/admin/update/activeinactive/bikebrandfaq", adminBikeBrandFaqController.update_admin_active_inactive_brandFaq);
    Router.post("/admin/multipledelete/bikebrandfaq", adminBikeBrandFaqController.multiple_delete_admin_brandfaq);

    /** 
     
 
    
     /**
   * PopularCompareCar Route
   */
    Router.get("/admin/get-all-popularcomparebike", adminPopularCompareBikeController.get_admin_allPopularCompareBike);
    Router.get("/admin/get-all-popularcomparebike-active", adminPopularCompareBikeController.get_admin_all_active_PopularCompareBike);
    Router.post("/admin/add/popularcomparebike", adminPopularCompareBikeController.add_admin_PopularCompareBike);
    Router.post('/admin/update/popularcomparebike', adminPopularCompareBikeController.update_admin_PopularCompareBike);
    Router.post('/admin/update/activeinactive/popularcomparebike', adminPopularCompareBikeController.update_admin_active_inactive);
    Router.post("/admin/delete/popularcomparebike/:_id", adminPopularCompareBikeController.delete_admin_PopularCompareBike);

    //rating 
    Router.get("/admin/get-all-bikeuserrating", adminBikeRatingController.get_admin_allrating);
    Router.get("/admin/get-all-bikeuserrating-active", adminBikeRatingController.get_admin_all_active_rating);
    Router.post("/admin/add/bikeuserrating", adminBikeRatingController.add_admin_rating);
    Router.post('/admin/update/bikeuserrating', adminBikeRatingController.update_admin_rating);
    Router.post('/admin/update/activeinactive/bikeuserrating', adminBikeRatingController.update_admin_active_inactive);
    Router.post("/admin/delete/bikeuserrating/:_id", adminBikeRatingController.delete_admin_rating);


    /**************************
     * END OF AUTHORIZED ROUTES
     **************************/





    return Router;
};





