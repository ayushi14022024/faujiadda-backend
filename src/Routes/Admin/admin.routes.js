const Router = require("express").Router();
/**
 * Controllers
 */
const adminAuthController = require("../../controller").adminAuth;
const adminCityController = require("../../controller").cityInfobyAdmin;
const adminStateController = require("../../controller").stateInfobyAdmin;
const adminFeatureController = require("../../controller").featureInfobyAdmin;
const adminFeatureCategoryController = require("../../controller").featurecategoryInfobyAdmin;
const adminVehicleBrandController = require("../../controller").vehicleBrandInfobyAdmin;
const adminVehicleColourController = require("../../controller").vehicleColourInfobyAdmin;
const adminVehicleMasterController = require("../../controller").vehicleMasterInfobyAdmin;
const adminVehicleVarientController = require("../../controller").VehicleVarientInfobyAdmin;
const adminVehicleFeatureController = require("../../controller").VehicleFeatureInfobyAdmin;
const adminVehicleGalleryController = require("../../controller").VehicleGalleryInfobyAdmin;
const adminVehicleBodytypeController = require("../../controller").VehicleBodytypeInfobyAdmin;
const adminVehiclePriceingController = require("../../controller").VehiclePriceingInfobyAdmin;
const adminVehicleFaqController = require("../../controller").VehicleFaqInfobyAdmin;
const adminVehicleInputTypeController = require("../../controller").VehicleInputTypeInfobyAdmin;
const adminVehicleImageTypeController = require("../../controller").VehicleImageTypeInfobyAdmin;
const adminVehicleTagController = require("../../controller").VehicleTagInfobyAdmin;
const adminTransmissionController = require("../../controller").TransmissionInfobyAdmin;
const adminFuelTypeController = require("../../controller").FuelTypeInfobyAdmin;
const adminSubVehicleController = require("../../controller").SubVehicleInfobyAdmin;
const adminBrandFaqController = require("../../controller").BransFaqInfobyAdmin;
const adminVehicleAssignColourController = require("../../controller").VehicleAssignColourInfobyAdmin;
const adminVehicleSittingController = require("../../controller").VehicleSittingInfobyAdmin;
const adminUserCategoryController = require("../../controller").UserCategoryInfobyAdmin;
const adminUserServiceController = require("../../controller").UserServiceInfobyAdmin;
const adminUserPaylevelController = require("../../controller").UserPaylevelInfobyAdmin;
const adminEntitlementController = require("../../controller").EntitlementInfobyAdmin;
const adminPopularCompareCarController = require("../../controller").PopularCompareCarInfobyAdmin;
const adminUserCombineCategoryController = require("../../controller").UserCombineCategoryInfobyAdmin;
const adminRatingController = require("../../controller").RatingInfobyAdmin;
const adminOtherChargesController = require("../../controller").OtherChargesInfobyAdmin;
const admininsurancecityController = require("../../controller").insurancecityInfobyAdmin;
const adminidvcalculatorController = require("../../controller").idvcalculatorInfobyAdmin;
const adminthirdpartypremiumController = require("../../controller").thirdpartypremiumInfobyAdmin;
const adminStateRTOController = require("../../controller").StateRTOInfobyAdmin;
const adminBhCalculatorController = require("../../controller").BhCalculatorInfobyAdmin;
const adminFirstPartyPremiumController = require("../../controller").firstpartypremiumInfobyAdmin;


/**
 * Middlewares
 */
const adminAuthenticated = require("../../services/middleware/adminAuthenticate");
const adminValidationSchema = require("../../validation").adminSchema;
const adminAuthValidationSchema = require("../../validation").adminInfoSchema;
const adminCityValidationSchema = require("../../validation").cityInfoSchema;
const adminStateValidationSchema = require("../../validation").stateInfoSchema;
const adminFeatureValidationSchema = require("../../validation").featureInfoSchema;

const validationMiddleware = require("../../utils/validationMiddleware");

// const multerService = require('../../services/multer');
const multerService = require('../../services/myMulter');
module.exports = () => {
    /**
     * Login Route
     */
   
    Router.post("/login", validationMiddleware(adminValidationSchema.login, "body"), adminAuthController.login);
    Router.post('/admin/forgot/password', [validationMiddleware(adminAuthValidationSchema.forgotPassword, 'body')], adminAuthController.forgotPassword);
    Router.post('/admin/reset/password', [validationMiddleware(adminAuthValidationSchema.resetPassword, 'body'),], adminAuthController.resetPassword);
    Router.post('/admin/verifyotp', adminAuthController.verifyOTP);
    /**
    /**
     * City Route
     */
      Router.get("/admin/get-all-city", adminCityController.get_all_admin_city);
      Router.get("/admin/get-all-city-active", adminCityController.get_all_admin_active_city);
      Router.get("/admin/get-all-popular-city", adminCityController.get_all_admin_Popular_city);
      Router.post("/admin/add/city",  adminCityController.add_admin_city);
      Router.post('/admin/update/city', adminCityController.update_admin_city);
      Router.post("/admin/delete/city/:_id", adminCityController.delete_city_Account);      
      Router.post('/admin/update/activeinactive/city', adminCityController.update_admin_active_inactive_city);
      Router.get("/admin/get-all-city-stateid/:_id", adminCityController.get_admin_allcity_stateId);  
    /**
 /**
     * State Route
     */
      Router.get("/admin/get-all-state", adminStateController.get_admin_allstate);
        Router.get("/admin/get-all-state-active", adminStateController.get_admin_all_active_state);
      Router.post("/admin/add/state",  adminStateController.add_admin_state);
      // Router.get("/admin/getsinglestate/:_id", adminStateController.get_admin_single_state);
      Router.post('/admin/update/state',   adminStateController.update_admin_state);
      Router.post("/admin/delete/state/:_id", adminStateController.delete_admin_state);      
      Router.post('/admin/update/activeinactive/state', adminStateController.update_admin_active_inactive);
         
    /**

 /**
     * Feature Master Route      
     */
      Router.get("/admin/get-all-featuremaster", adminFeatureController.get_admin_allfeatureMaster);
      Router.get("/admin/get-all-featuremaster-by-assignto/:assign", adminFeatureController.get_admin_allfeatureMaster_by_assignto);
      Router.get("/admin/get-all-featuremaster-active", adminFeatureController.get_admin_all_active_featureMaster);
      Router.post("/admin/add/featuremaster",  multerService.uploadFile(["icon"]).single('icon'), adminFeatureController.add_admin_featureMaster);
      Router.post('/admin/update/featuremaster',  multerService.uploadFile(["icon"]).single('icon'), adminFeatureController.update_admin_featureMaster);
      Router.post("/admin/delete/featuremaster/:_id", adminFeatureController.delete_admin_featureMaster);  
         Router.post('/admin/update/activeinactive/featuremaster', adminFeatureController.update_admin_active_inactive);
       
      /**
    
     /**
     * Feature Category Master Route
     */
      Router.get("/admin/get-all-featurecategorymaster", adminFeatureCategoryController.get_admin_allfeatureCategoryMaster);
     Router.get("/admin/get-all-featurecategorymaster-active", adminFeatureCategoryController.get_admin_all_active_featureCategoryMaster);
      Router.post("/admin/add/featurecategorymaster", adminFeatureCategoryController.add_admin_featureCategoryMaster);
      Router.post('/admin/update/featurecategorymaster',  adminFeatureCategoryController.update_admin_featureCategoryMaster);
      Router.post("/admin/delete/featurecategorymaster/:_id", adminFeatureCategoryController.delete_admin_featureCategoryMaster);      
       Router.post('/admin/update/activeinactive/featurecategorymaster',  adminFeatureCategoryController.update_admin_active_inactive);
     
       /**
    
    /**
     * Vehicle Brand Route
     */
      Router.get("/admin/get-all-vehiclebrand", adminVehicleBrandController.get_admin_allvehicleBrand);
      Router.get("/admin/get-all-vehiclebrand-active", adminVehicleBrandController.get_admin_all_active_vehicleBrand);
      Router.post("/admin/add/vehiclebrand",  multerService.uploadFile(["brand_logo"]).single('brand_logo'), adminVehicleBrandController.add_admin_vehicleBrand);
      Router.post('/admin/update/vehiclebrand',  multerService.uploadFile(["brand_logo"]).single('brand_logo'), adminVehicleBrandController.update_admin_vehicleBrand);
      
       Router.post('/admin/update/activeinactive/vehiclebrand', adminVehicleBrandController.update_admin_active_inactive_vehiclebrand);
     
      Router.post("/admin/delete/vehiclebrand/:_id", adminVehicleBrandController.delete_admin_vehicleBrand);      
      /**
    
       /**
     * Vehicle Colour Route
     */
      Router.get("/admin/get-all-vehiclecolour", adminVehicleColourController.get_admin_allvehicleColour);
      // Router.get("/admin/get-all-vehiclecolour-active", adminVehicleColourController.get_admin_all_active_vehicleColour);
      Router.get("/admin/get-all-vehiclecolour-active", adminVehicleColourController.get_admin_allvehicleColour_withbrandvehiclename);
      Router.post("/admin/add/vehiclecolour",adminVehicleColourController.add_admin_vehicleColour);
      Router.post('/admin/update/vehiclecolour',  adminVehicleColourController.update_admin_vehicleColour);
       Router.post('/admin/update/activeinactive/vehiclecolour',  adminVehicleColourController.update_admin_active_inactive);
      Router.post("/admin/delete/vehiclecolour/:_id", adminVehicleColourController.delete_admin_vehicleColour);      
      /*
       /**
     * Vehicle Master Route
     */
      Router.get("/admin/get-all-vehiclemaster", adminVehicleMasterController.get_admin_allvehicleMaster);
      Router.get("/admin/get-all-vehiclemaster-active", adminVehicleMasterController.get_admin_all_active_vehicleMaster);
      Router.get("/admin/get-all-vehiclemaster-brandid/:_id", adminVehicleMasterController.get_admin_allvehicleMaster_brandId);
     Router.post("/admin/add/vehiclemaster",multerService.uploadMultipleFile().fields([
    { name: "default_image_url", maxCount: 1 },
    { name: "brochure_image_url", maxCount: 1 },
  ]),
  adminVehicleMasterController.add_admin_vehicleMaster
);
     Router.post("/admin/update/vehiclemaster",multerService.uploadMultipleFile().fields([
    { name: "default_image_url", maxCount: 1 },
    { name: "brochure_image_url", maxCount: 1 },
  ]),
  adminVehicleMasterController.update_admin_vehicleMaster
);
      Router.post('/admin/update/activeinactive/vehiclemaster', adminVehicleMasterController.update_admin_active_inactive_vehiclemaster);
       Router.post('/admin/delete/vehiclemaster/:_id', adminVehicleMasterController.delete_admin_vehicleMaster);
       Router.post("/admin/multipledelete/vehiclemaster", adminVehicleMasterController.multiple_delete_admin_vehiclemaster);      
     
      
      
      /**
       /**
     * Vehicle Varient Route
     */
      Router.get("/admin/get-all-vehiclevarient", adminVehicleVarientController.get_admin_allvehicleVarient_by_vehicleSubvehicleId);
        Router.get("/admin/get-all-vehiclevarient-active", adminVehicleVarientController.get_admin_all_active_vehicleVarient_by_vehicleSubvehicleId);
      Router.get("/admin/get-allsubVehicle_byVehicleMasterId/:vehicleid", adminVehicleVarientController.get_admin_allsubVehicle_byVehicleMasterId);
        Router.post("/admin/add/vehiclevarient",  multerService.uploadFile(["icon"]).single('icon'), adminVehicleVarientController.add_admin_vehicleVarient);
      Router.post('/admin/update/vehiclevarient',  multerService.uploadFile(["icon"]).single('icon'), adminVehicleVarientController.update_admin_vehicleVarient);
      Router.post("/admin/delete/vehiclevarient/:_id", adminVehicleVarientController.delete_admin_vehicleVarient);      
       Router.post('/admin/update/activeinactive/vehiclevarient', adminVehicleVarientController.update_admin_active_inactive);
      Router.post("/admin/multipledelete/vehiclevarient", adminVehicleVarientController.multiple_delete_admin_vehiclevariant);      
     
      /** 
           /**
     * Vehicle Feature Route
     */
      Router.get("/admin/get-all-vehiclefeature", adminVehicleFeatureController.get_admin_allvehicleFeature);
       Router.get("/admin/get-all-vehiclefeature-active", adminVehicleFeatureController.get_admin_all_active_vehicleFeature);
      Router.post("/admin/add/vehiclefeature",  adminVehicleFeatureController.add_admin_vehicleFeature);
      Router.post('/admin/update/vehiclefeature', adminVehicleFeatureController.update_admin_vehicleFeature);
      Router.post("/admin/delete/vehiclefeature/:_id", adminVehicleFeatureController.delete_admin_vehicleFeature);      
    Router.get("/admin/get-all-vehiclefeature-by-vehiclevarientsubvehicleid", adminVehicleFeatureController.get_admin_allvehiclefeature_by_vehiclevarientsubvehicleId);
 Router.post('/admin/update/activeinactive/vehiclefeature', adminVehicleFeatureController.update_admin_active_inactive);
     
      /** 
      /**
     * Vehicle Brand Route
     */
      Router.get("/admin/get-all-vehiclegallery", adminVehicleGalleryController.get_admin_allvehicleGallery);
      Router.get("/admin/get-all-vehiclegallery-active", adminVehicleGalleryController.get_admin_all_active_vehicleGallery);
      Router.post("/admin/add/vehiclegallery",  multerService.uploadFile(["image_url"]).single('image_url'), adminVehicleGalleryController.add_admin_vehicleGallery);
      Router.post('/admin/update/vehiclegallery',  multerService.uploadFile(["image_url"]).single('image_url'), adminVehicleGalleryController.update_admin_vehicleGallery);
     Router.post('/admin/update/activeinactive/vehiclegallery',adminVehicleGalleryController.update_admin_active_inactive);
      Router.post("/admin/delete/vehiclegallery/:_id", adminVehicleGalleryController.delete_admin_vehicleGallery);      
       Router.post("/admin/multipledelete/vehiclegallery", adminVehicleGalleryController.multiple_delete_admin_vehiclegallery);      
     
      /**  
        /**
     * Vehicle Body Type Route
     */
      Router.get("/admin/get-all-vehiclebodytype", adminVehicleBodytypeController.get_admin_allvehicleBodytypeMaster);
      Router.get("/admin/get-all-vehiclebodytype-active", adminVehicleBodytypeController.get_admin_all_active_vehicleBodytypeMaster);
      Router.post("/admin/add/vehiclebodytype", multerService.uploadFile(["icon"]).single('icon'), adminVehicleBodytypeController.add_admin_vehicleBodytypeMaster);
      Router.post('/admin/update/vehiclebodytype', multerService.uploadFile(["icon"]).single('icon'), adminVehicleBodytypeController.update_admin_vehicleBodytypeMaster);
       Router.post('/admin/update/activeinactive/vehiclebodytype', adminVehicleBodytypeController.update_admin_active_inactive);
     Router.post("/admin/delete/vehiclebodytype/:_id", adminVehicleBodytypeController.delete_admin_vehicleBodytypeMaster);      
      /**  
       
           /**
     * Vehicle Priceing Route
     */
      Router.get("/admin/get-all-vehiclepriceing", adminVehiclePriceingController.get_admin_allvehiclePriceing);
      Router.get("/admin/get-all-vehiclepriceing-active", adminVehiclePriceingController.get_admin_all_active_vehiclePriceing);
      Router.post("/admin/add/vehiclepriceing", adminVehiclePriceingController.add_admin_vehiclePriceing);
      Router.post('/admin/update/vehiclepriceing', adminVehiclePriceingController.update_admin_vehiclePriceing);
      Router.post("/admin/delete/vehiclepriceing/:_id", adminVehiclePriceingController.delete_admin_vehiclePriceing);      
      Router.post("/admin/multipledelete/vehiclepriceing", adminVehiclePriceingController.multiple_delete_admin_vehiclePriceing);      
      Router.get("/admin/get-multipleidsforedit/vehiclepriceing", adminVehiclePriceingController.get_admin_ids_for_edit_vehiclePriceing);      
      Router.post("/admin/multipleupdate/vehiclepriceing", adminVehiclePriceingController.multiple_update_admin_vehiclePriceing);      
 Router.post('/admin/update/activeinactive/vehiclepriceing', adminVehiclePriceingController.update_admin_active_inactive);
     
      
      /** 
              /**
     * Vehicle Faq Route
     */
      Router.get("/admin/get-all-vehiclefaq", adminVehicleFaqController.get_admin_allvehicleFaq);
      Router.get("/admin/get-all-vehiclefaq-active", adminVehicleFaqController.get_admin_all_active_vehicleFaq);
      Router.post("/admin/add/vehiclefaq", adminVehicleFaqController.add_admin_vehicleFaq);
      Router.post('/admin/update/vehiclefaq', adminVehicleFaqController.update_admin_vehicleFaq);
       Router.post('/admin/update/activeinactive/vehiclefaq', adminVehicleFaqController.update_admin_active_inactive);
    Router.post("/admin/delete/vehiclefaq/:_id", adminVehicleFaqController.delete_admin_vehicleFaq);      
     Router.post("/admin/multipledelete/vehiclefaq", adminVehicleFaqController.multiple_delete_admin_vehiclefaq);      
     
    /** 
        
     /**
     * Vehicle Input Type Route
     */
      Router.get("/admin/get-all-vehicleinputtype", adminVehicleInputTypeController.get_admin_allinputtype);
       Router.get("/admin/get-all-vehicleinputtype-active", adminVehicleInputTypeController.get_admin_all_active_inputtype);
      Router.post("/admin/add/vehicleinputtype", adminVehicleInputTypeController.add_admin_inputtype);
      Router.post('/admin/update/vehicleinputtype', adminVehicleInputTypeController.update_admin_inputtype);
      Router.post("/admin/delete/vehicleinputtype/:_id", adminVehicleInputTypeController.delete_admin_inputtype);      
      Router.post('/admin/update/activeinactive/vehicleinputtype', adminVehicleInputTypeController.update_admin_active_inactive);
     
      /** 
        
 /**
     * Vehicle image Type Route
     */
      Router.get("/admin/get-all-vehicleimagetype", adminVehicleImageTypeController.get_admin_allimagetype);
        Router.get("/admin/get-all-vehicleimagetype-active", adminVehicleImageTypeController.get_admin_all_active_imagetype);
      Router.post("/admin/add/vehicleimagetype", adminVehicleImageTypeController.add_admin_imagetype);
      Router.post('/admin/update/vehicleimagetype', adminVehicleImageTypeController.update_admin_imagetype);
      Router.post("/admin/delete/vehicleimagetype/:_id", adminVehicleImageTypeController.delete_admin_imagetype);      
       Router.post('/admin/update/activeinactive/vehicleimagetype', adminVehicleImageTypeController.update_admin_active_inactive);
      /** 

  /**
     * Vehicle Tag Route
     */
      Router.get("/admin/get-all-vehicletag", adminVehicleTagController.get_admin_allvehicleTag);
        Router.get("/admin/get-all-vehicletag-active", adminVehicleTagController.get_admin_all_active_vehicleTag);
     Router.post("/admin/add/vehicletag", adminVehicleTagController.add_admin_vehicleTag);
      Router.post('/admin/update/vehicletag', adminVehicleTagController.update_admin_vehicleTag);
       Router.post('/admin/update/activeinactive/vehicletag', adminVehicleTagController.update_admin_active_inactive);
     Router.post("/admin/delete/vehicletag/:_id", adminVehicleTagController.delete_admin_vehicleTag);      
      /** 

 /**
     *  Fuel Type Route
     */
      Router.get("/admin/get-all-fueltype", adminFuelTypeController.get_admin_allfuelTypeMaster);
      Router.get("/admin/get-all-fueltype-active", adminFuelTypeController.get_admin_all_active_fuelTypeMaster);
      Router.post("/admin/add/fueltype", multerService.uploadFile(["icon"]).single('icon'), adminFuelTypeController.add_admin_fuelTypeMaster);
      Router.post('/admin/update/fueltype',multerService.uploadFile(["icon"]).single('icon'),adminFuelTypeController.update_admin_fuelTypeMaster);
      Router.post("/admin/delete/fueltype/:_id", adminFuelTypeController.delete_admin_fuelTypeMaster);      
       Router.post('/admin/update/activeinactive/fueltype', adminFuelTypeController.update_admin_active_inactive);
     /** 

 /**
     * Sub Vehicle Route
     */
      Router.get("/admin/get-all-subvehicle", adminSubVehicleController.get_admin_allsubVehicleMaster);
       Router.get("/admin/get-all-subvehicle-active", adminSubVehicleController.get_admin_all_active_subVehicleMaster);
      Router.post("/admin/add/subvehicle", adminSubVehicleController.add_admin_subVehicleMaster);
      Router.post('/admin/update/subvehicle', adminSubVehicleController.update_admin_subVehicleMaster);
        Router.post('/admin/update/activeinactive/subvehicle', adminSubVehicleController.update_admin_active_inactive);
     Router.post("/admin/delete/subvehicle/:_id", adminSubVehicleController.delete_admin_subVehicleMaster);   
        Router.post("/admin/multipledelete/subvehicle", adminSubVehicleController.multiple_delete_admin_subvehicle);      
     
      /** 

       /**
     * Transmission Route            
     */
      Router.get("/admin/get-all-transmission", adminTransmissionController.get_admin_alltransmissionMaster);
      Router.get("/admin/get-all-transmission-active", adminTransmissionController.get_admin_all_active_transmissionMaster);
     Router.post("/admin/add/transmission", adminTransmissionController.add_admin_transmissionMaster);
      Router.post('/admin/update/transmission', adminTransmissionController.update_admin_transmissionMaster);
       Router.post('/admin/update/activeinactive/transmission', adminTransmissionController.update_admin_active_inactive);
     Router.post("/admin/delete/transmission/:_id", adminTransmissionController.delete_admin_transmissionMaster);      
      /** 
   /**
     * Vehicle Assign Colour Route
     */
      Router.get("/admin/get-all-vehicleassigncolour", adminVehicleAssignColourController.get_admin_allvehicleAssignColour);
      Router.get("/admin/get-all-vehicleassigncolour-active", adminVehicleAssignColourController.get_admin_all_active_vehicleAssignColour);
      Router.post("/admin/add/vehicleassigncolour",  multerService.uploadFile(["vehicle_colour_image"]).single('vehicle_colour_image'), adminVehicleAssignColourController.add_admin_vehicleAssignColour);
      Router.post('/admin/update/vehicleassigncolour',   multerService.uploadFile(["vehicle_colour_image"]).single('vehicle_colour_image'),adminVehicleAssignColourController.update_admin_vehicleAssignColour);
       Router.post('/admin/update/activeinactive/vehicleassigncolour',adminVehicleAssignColourController.update_admin_active_inactive);
     Router.post("/admin/delete/vehicleassigncolour/:_id", adminVehicleAssignColourController.delete_admin_vehicleAssignColour);      
     Router.post("/admin/multipledelete/vehicleassigncolour", adminVehicleAssignColourController.multiple_delete_admin_assigncolour);      
     
     /** 

 /**
     * Vehicle Sitting Route
     */
      Router.get("/admin/get-all-vehiclesitting", adminVehicleSittingController.get_admin_allvehicleSitter);
        Router.get("/admin/get-all-vehiclesitting-active", adminVehicleSittingController.get_admin_all_active_vehicleSitter);
    Router.post("/admin/add/vehiclesitting", adminVehicleSittingController.add_admin_vehicleSitter);
      Router.post('/admin/update/vehiclesitting',adminVehicleSittingController.update_admin_vehicleSitter);
       Router.post('/admin/update/activeinactive/vehiclesitting',adminVehicleSittingController.update_admin_active_inactive);
     Router.post("/admin/delete/vehiclesitting/:_id", adminVehicleSittingController.delete_admin_vehicleSitter);      
      /** 

 /**
     * User Category Route
     */
      Router.get("/admin/get-all-usercategory", adminUserCategoryController.get_admin_alluserCategory);
     Router.get("/admin/get-all-usercategory-active", adminUserCategoryController.get_admin_all_active_userCategory);
       Router.post("/admin/add/usercategory", adminUserCategoryController.add_admin_userCategory);
      Router.post('/admin/update/usercategory', adminUserCategoryController.update_admin_userCategory);
        Router.post('/admin/update/activeinactive/usercategory', adminUserCategoryController.update_admin_active_inactive);
    Router.post("/admin/delete/usercategory/:_id", adminUserCategoryController.delete_admin_userCategory);      
      /** 
        

       /**
     * User Service Route
     */
      Router.get("/admin/get-all-userservice", adminUserServiceController.get_admin_alluserService);
       Router.get("/admin/get-all-userservice-active", adminUserServiceController.get_admin_all_active_userService);
     Router.post("/admin/add/userservice", adminUserServiceController.add_admin_userService);
      Router.post('/admin/update/userservice', adminUserServiceController.update_admin_userService);
      Router.post("/admin/delete/userservice/:_id", adminUserServiceController.delete_admin_userService);      
       Router.post('/admin/update/activeinactive/userservice', adminUserServiceController.update_admin_active_inactive);
     
      /** 
        
       /**
     * User Paylevel Route
     */
      Router.get("/admin/get-all-userpaylevel", adminUserPaylevelController.get_admin_alluserPaylevel);
        Router.get("/admin/get-all-userpaylevel-active", adminUserPaylevelController.get_admin_all_active_userPaylevel);
    Router.post("/admin/add/userpaylevel", adminUserPaylevelController.add_admin_userPaylevel);
      Router.post('/admin/update/userpaylevel', adminUserPaylevelController.update_admin_userPaylevel);
       Router.post('/admin/update/activeinactive/userpaylevel', adminUserPaylevelController.update_admin_active_inactive);
     Router.post("/admin/delete/userpaylevel/:_id", adminUserPaylevelController.delete_admin_userPaylevel);      
      /** 
        
       /**
     * User Combine Category Route
     */
      Router.get("/admin/get-all-usercombinecategory", adminUserCombineCategoryController.get_admin_alluserCombineCategory);
       Router.get("/admin/get-all-usercombinecategory-active", adminUserCombineCategoryController.get_admin_all_active_userCombineCategory);
     Router.post("/admin/add/usercombinecategory", adminUserCombineCategoryController.add_admin_userCombineCategory);
      Router.post('/admin/update/usercombinecategory', adminUserCombineCategoryController.update_admin_userCombineCategory);
      Router.post('/admin/update/activeinactive/usercombinecategory', adminUserCombineCategoryController.update_admin_active_inactive);
      Router.post("/admin/delete/usercombinecategory/:_id", adminUserCombineCategoryController.delete_admin_userCombineCategory);      
      /** 
        
  /**
     * Brand Faq Route
     */
      Router.get("/admin/get-all-brandfaq", adminBrandFaqController.get_admin_allbrandFaq);
      Router.get("/admin/get-all-brandfaq-active", adminBrandFaqController.get_admin_all_active_brandFaq);
      Router.post("/admin/add/brandfaq", adminBrandFaqController.add_admin_brandFaq);
      Router.post('/admin/update/brandfaq', adminBrandFaqController.update_admin_brandFaq);
      Router.post("/admin/delete/brandfaq/:_id", adminBrandFaqController.delete_admin_brandFaq); 
      Router.post("/admin/update/activeinactive/brandfaq", adminBrandFaqController.update_admin_active_inactive_brandFaq   ); 
        Router.post("/admin/multipledelete/brandfaq", adminBrandFaqController.multiple_delete_admin_brandfaq);      
     
      /** 
       
     /**
     * Entitlement Route
     */
      Router.get("/admin/get-all-entitlement", adminEntitlementController.get_admin_allentitlement);
       Router.get("/admin/get-all-entitlement-active", adminEntitlementController.get_admin_active_allentitlement);
      Router.post("/admin/add/entitlement", adminEntitlementController.add_admin_entitlement);
      Router.post('/admin/update/entitlement', adminEntitlementController.update_admin_entitlement);
      Router.post('/admin/update/activeinactive/entitlement', adminEntitlementController.update_admin_active_inactive);
      Router.post("/admin/delete/entitlement/:_id", adminEntitlementController.delete_admin_entitlement);      
      /** 
      
       /**
     * PopularCompareCar Route
     */
      Router.get("/admin/get-all-popularcomparecar", adminPopularCompareCarController.get_admin_allPopularCompareCar);
      Router.get("/admin/get-all-popularcomparecar-active", adminPopularCompareCarController.get_admin_all_active_PopularCompareCar);
      Router.post("/admin/add/popularcomparecar", adminPopularCompareCarController.add_admin_PopularCompareCar);
      Router.post('/admin/update/popularcomparecar', adminPopularCompareCarController.update_admin_PopularCompareCar);
       Router.post('/admin/update/activeinactive/popularcomparecar', adminPopularCompareCarController.update_admin_active_inactive);
      Router.post("/admin/delete/popularcomparecar/:_id", adminPopularCompareCarController.delete_admin_PopularCompareCar);      
    
     //rating 
     Router.get("/admin/get-all-userrating", adminRatingController.get_admin_allrating);
        Router.get("/admin/get-all-userrating-active", adminRatingController.get_admin_all_active_rating);
    Router.post("/admin/add/userrating", adminRatingController.add_admin_rating);
      Router.post('/admin/update/userrating', adminRatingController.update_admin_rating);
       Router.post('/admin/update/activeinactive/userrating', adminRatingController.update_admin_active_inactive);
     Router.post("/admin/delete/userrating/:_id", adminRatingController.delete_admin_rating);      
     
    
    // othercharges 
     Router.get("/admin/get-all-otheracharges", adminOtherChargesController.get_all_admin_Othercharges);
        Router.get("/admin/get-all-otheracharges-active", adminOtherChargesController.get_all_admin_active_Othercharges);
    Router.post("/admin/add/otheracharges", adminOtherChargesController.add_admin_Othercharges);
      Router.post('/admin/update/otheracharges', adminOtherChargesController.update_admin_Othercharges);
       Router.post('/admin/update/activeinactive/otheracharges', adminOtherChargesController.update_admin_active_inactive_Othercharges);
     Router.post("/admin/delete/otheracharges/:_id", adminOtherChargesController.delete_Othercharges_Account);      
       Router.post("/admin/multipledelete/otheracharges", adminOtherChargesController.multiple_delete_admin_Othercharges);      
     

     // insurancecity 
     Router.get("/admin/get-all-insurancecity", admininsurancecityController.get_all_admin_insurancecity);
        Router.get("/admin/get-all-insurancecity-active", admininsurancecityController.get_all_admin_active_insurancecity);
    Router.post("/admin/add/insurancecity", admininsurancecityController.add_admin_insurancecity);
      Router.post('/admin/update/insurancecity', admininsurancecityController.update_admin_insurancecity);
       Router.post('/admin/update/activeinactive/insurancecity', admininsurancecityController.update_admin_active_inactive_insurancecity);
     Router.post("/admin/delete/insurancecity/:_id", admininsurancecityController.delete_insurancecity_Account);      
       Router.post("/admin/multipledelete/insurancecity", admininsurancecityController.multiple_delete_admin_insurancecity);      
   

     // idvcalculator 
     Router.get("/admin/get-all-idvcalculator", adminidvcalculatorController.get_admin_allidvcalculator);
        Router.get("/admin/get-all-idvcalculator-active", adminidvcalculatorController.get_admin_all_active_idvcalculator);
    Router.post("/admin/add/idvcalculator", adminidvcalculatorController.add_admin_idvcalculator);
      Router.post('/admin/update/idvcalculator', adminidvcalculatorController.update_admin_idvcalculator);
       Router.post('/admin/update/activeinactive/idvcalculator', adminidvcalculatorController.update_admin_active_inactive);
     Router.post("/admin/delete/idvcalculator/:_id", adminidvcalculatorController.delete_admin_idvcalculator);       
     Router.post("/admin/multipledelete/idvcalculator", adminidvcalculatorController.multiple_delete_admin_idvcalculator);      
   
    // thirdpartypremium 
     Router.get("/admin/get-all-thirdpartypremium", adminthirdpartypremiumController.get_admin_allthirdpartypremium);
        Router.get("/admin/get-all-thirdpartypremium-active", adminthirdpartypremiumController.get_admin_all_active_thirdpartypremium);
    Router.post("/admin/add/thirdpartypremium", adminthirdpartypremiumController.add_admin_thirdpartypremium);
      Router.post('/admin/update/thirdpartypremium', adminthirdpartypremiumController.update_admin_thirdpartypremium);
       Router.post('/admin/update/activeinactive/thirdpartypremium', adminthirdpartypremiumController.update_admin_active_inactive);
     Router.post("/admin/delete/thirdpartypremium/:_id", adminthirdpartypremiumController.delete_admin_thirdpartypremium);       
     Router.post("/admin/multipledelete/thirdpartypremium", adminthirdpartypremiumController.multiple_delete_admin_thirdpartypremium);      
   


       // stateRTO 
     Router.get("/admin/get-all-stateRTO", adminStateRTOController.get_all_admin_StateRTO);
        Router.get("/admin/get-all-stateRTO-active", adminStateRTOController.get_all_admin_active_StateRTO);
    Router.post("/admin/add/stateRTO", adminStateRTOController.add_admin_StateRTO);
      Router.post('/admin/update/stateRTO', adminStateRTOController.update_admin_StateRTO);
       Router.post('/admin/update/activeinactive/stateRTO', adminStateRTOController.update_admin_active_inactive_StateRTO);
     Router.post("/admin/delete/stateRTO/:_id", adminStateRTOController.delete_StateRTO_Account);      
       Router.post("/admin/multipledelete/stateRTO", adminStateRTOController.multiple_delete_admin_StateRTO);      
      
        // BhCalculator 
     Router.get("/admin/get-all-bhCalculator", adminBhCalculatorController.get_all_admin_bhCalculator);
        Router.get("/admin/get-all-bhCalculator-active", adminBhCalculatorController.get_all_admin_active_bhCalculator);
    Router.post("/admin/add/bhCalculator", adminBhCalculatorController.add_admin_bhCalculator);
      Router.post('/admin/update/bhCalculator', adminBhCalculatorController.update_admin_bhCalculator);
       Router.post('/admin/update/activeinactive/bhCalculator', adminBhCalculatorController.update_admin_active_inactive_bhCalculator);
     Router.post("/admin/delete/bhCalculator/:_id", adminBhCalculatorController.delete_bhCalculator_Account);      
       Router.post("/admin/multipledelete/bhCalculator", adminBhCalculatorController.multiple_delete_admin_bhCalculator);      
      

    // FirstPartyPremium 
     Router.get("/admin/get-all-firstpartypremium", adminFirstPartyPremiumController.get_admin_allfirstpartypremium);
        Router.get("/admin/get-all-firstpartypremium-active", adminFirstPartyPremiumController.get_admin_all_active_firstpartypremium);
    Router.post("/admin/add/firstpartypremium", adminFirstPartyPremiumController.add_admin_firstpartypremium);
      Router.post('/admin/update/firstpartypremium', adminFirstPartyPremiumController.update_admin_firstpartypremium);
       Router.post('/admin/update/activeinactive/firstpartypremium', adminFirstPartyPremiumController.update_admin_active_inactive_firstpartypremium);
     Router.post("/admin/delete/firstpartypremium/:_id", adminFirstPartyPremiumController.delete_admin_firstpartypremium);      
       Router.post("/admin/multipledelete/firstpartypremium", adminFirstPartyPremiumController.multiple_delete_admin_firstpartypremium);      
      


      /** 
      * Middlerware for Handling Request Authorization
     */
    // Router.use("/",postAuthenticated);

    Router.get("/get-admin/:_id", adminAuthController.getSingleAdmin);
    Router.post("/update-admin", validationMiddleware(adminValidationSchema.update_admin, "body"), adminAuthController.updateAdmin);
    Router.post("/changepassword-admin", adminAuthController.changepasswordAdmin);
 


    /**************************
     * END OF AUTHORIZED ROUTES
     **************************/





    return Router;
};





 