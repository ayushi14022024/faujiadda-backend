const Router = require("express").Router();
/**
 * Controllers
 */
const userApplicationAuthController = require("../../controller").userApplicationAuth;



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
const adminLikeUnlikeController = require("../../controller").LikeUnlikeInfobyAdmin;
const adminEnquiryController = require("../../controller").EnquiryInfobyAdmin;
/**
 * Middlewares
 */

const userValidationSchema = require("../../validation").authSchema;


const validationMiddleware = require("../../utils/validationMiddleware");
const userAuthenticated = require("../../services/middleware/userAuthenticate");
// const multerService = require('../../services/multer');
const multerService = require('../../services/myMulter');
const adminratingValidationSchema = require("../../validation").ratingInfoSchema;
const adminpopularcompareValidationSchema = require("../../validation").popularcompareInfoSchema;

//bike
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
const adminBikeLikeUnlikeController = require("../../controller").BikeLikeUnlikeInfobyAdmin;
const adminBikeEnquiryController = require("../../controller").BikeEnquiryInfobyAdmin;
module.exports = () => {
   /**
    * Login Route
    */

   Router.post("/userapp/login", userApplicationAuthController.login);


   Router.use("/", userAuthenticated);


   Router.get("/userapp/getprofile/:_id", userApplicationAuthController.getProfile);
   Router.put("/userapp/updateprofile/:_id", multerService.uploadFile(["profile_pic"]).single('profile_pic'), userApplicationAuthController.updateProfile);
   /**
     * User All Route
     */
   Router.get("/userapp/get-all-state-active", adminStateController.get_admin_all_active_state);
   Router.post("/userapp/get-all-city-active", adminCityController.get_all_admin_active_city);
   Router.post("/userapp/get-all-popular-city-active", adminCityController.get_all_user_app_Popular_city);
   
   // car
   Router.get("/userapp/filter-by-entbugfueltransbodysit", adminVehicleMasterController.FilterByEntBugFueltransbodysit);
   Router.post("/userapp/get-all-variant", adminVehicleMasterController.get_user_application_allvariant);
   Router.post("/userapp/get-all-carfaq", adminVehicleFaqController.get_user_application_allvehicleFaq);
   Router.post("/userapp/get-all-brandfaq", adminBrandFaqController.get_user_application_allbrandFaq);
   Router.get("/userapp/get-all-carbrand", adminVehicleBrandController.get_user_application_allvehicleBrand);

   Router.post("/userapp/get-all-carmaster", adminVehicleMasterController.get_user_application_allvehicleMaster);
   Router.post("/userapp/get-all-similarcar", adminVehicleMasterController.get_user_application_allsimilarcar_by_vehicleId);
   Router.post("/userapp/get_single_carmaster", adminVehicleMasterController.get_user_application_single_carmaster);
   Router.post("/userapp/get-all-popularcomparecar", adminPopularCompareCarController.get_user_application_all_active_PopularCompareCar);
   Router.post("/userapp/get_single_popularcomparecar", adminVehicleMasterController.get_user_app_single_popularcompaircar);
   Router.post("/userapp/get-all-cartag", adminVehicleTagController.get_user_application_allvehicleTag_bytagname);


   Router.post("/userapp/get-all-userrating-active", adminRatingController.get_user_app_all_active_rating);
   Router.post("/userapp/add/userrating", validationMiddleware(adminratingValidationSchema.add_rating, "body"), adminRatingController.add_admin_rating);
   Router.post("/userapp/user-like-unlike", adminLikeUnlikeController.user_like_unlike);
   Router.post("/userapp/add/userenquiry", adminEnquiryController.add_admin_enquiry);
   Router.get("/userapp/get-all-userenquiry", adminEnquiryController.get_admin_all_active_enquiry);



// bike 
   Router.get("/userapp/bike_filter-by-bugbody", adminBikeMasterController.FilterByBugbodys);
   Router.post("/userapp/bike_get-all-variant", adminBikeMasterController.get_user_application_allvariant);
   Router.post("/userapp/bike_get-all-bikefaq", adminBikeFaqController.get_user_application_allBikeFaq);
   Router.post("/userapp/bike_get-all-brandfaq", adminBikeBrandFaqController.get_user_application_allbrandFaq);
   Router.get("/userapp/bike_get-all-bikebrand", adminBikeBrandController.get_user_application_allBikeBrand);

   // Router.post("/userapp/bike_get-all-bikemaster", adminBikeMasterController.get_user_application_allBikeMaster);
   // Router.post("/userapp/bike_get-all-similarbike", adminBikeMasterController.get_user_application_allsimilarcar_by_vehicleId);
   // Router.post("/userapp/bike_get_single_bikemaster", adminBikeMasterController.get_user_application_single_carmaster);
   // Router.post("/userapp/bike_get-all-popularcomparebike", adminPopularCompareBikeController.get_user_application_all_active_PopularCompareCar);
   // Router.post("/userapp/bike_get_single_popularcomparebike", adminBikeMasterController.get_user_app_single_popularcompaircar);
   // Router.post("/userapp/bike_get-all-biketag", adminBikeTagController.get_user_application_allvehicleTag_bytagname);


   // Router.post("/userapp/bike_get-all-userrating-active", adminBikeRatingController.get_user_app_all_active_rating);
   // Router.post("/userapp/add/bike_userrating", validationMiddleware(adminratingValidationSchema.add_rating, "body"), adminBikeRatingController.add_admin_rating);
   // Router.post("/userapp/bike_user-like-unlike", adminBikeLikeUnlikeController.user_like_unlike);
   // Router.post("/userapp/add/bike_userenquiry", adminBikeEnquiryController.add_admin_enquiry);
   // Router.get("/userapp/bike_get-all-userenquiry", adminBikeEnquiryController.get_admin_all_active_enquiry);


   /*******************Bike
      * END OF AUTHORIZED ROUTES
      **************************/


   return Router;
};





