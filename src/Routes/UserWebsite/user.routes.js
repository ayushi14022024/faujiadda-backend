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
const userAuthenticated = require("../../services/middleware/userwebsiteAuthenticate");
// const multerService = require('../../services/multer');
const multerService = require('../../services/myMulter');
const adminratingValidationSchema = require("../../validation").ratingInfoSchema;
const adminpopularcompareValidationSchema = require("../../validation").popularcompareInfoSchema;
module.exports = () => {
   /**
    * Login Route
    */

   Router.post("/userweb/login", userApplicationAuthController.login);


   /**
     * User All Route
     */
     Router.use("/", userAuthenticated);
   Router.get("/userweb/get-all-state-active", adminStateController.get_admin_all_active_state);
   Router.post("/userweb/get-all-city-active", adminCityController.get_all_admin_active_city);
   Router.post("/userweb/get-all-popular-city-active", adminCityController.get_all_user_app_Popular_city);
   Router.get("/userweb/get-all-carbrand", adminVehicleBrandController.get_user_application_allvehicleBrand);
   Router.post("/userweb/get-all-cartag", adminVehicleTagController.get_user_application_allvehicleTag_bytagname);
   Router.post("/userweb/get-all-carmaster", adminVehicleMasterController.get_user_application_allvehicleMaster);
   Router.post("/userweb/get_single_carmaster", adminVehicleMasterController.get_user_application_single_carmaster);
   Router.post("/userweb/get_single_popularcomparecar", adminVehicleMasterController.get_user_app_single_popularcompaircar);
   Router.post("/userweb/get-all-carfaq", adminVehicleFaqController.get_user_application_allvehicleFaq);
   Router.post("/userweb/get-all-brandfaq", adminBrandFaqController.get_user_application_allbrandFaq);
   Router.post("/userweb/get-all-popularcomparecar", adminPopularCompareCarController.get_user_application_all_active_PopularCompareCar);
   Router.get("/userweb/filter-by-entbugfueltransbodysit", adminVehicleMasterController.FilterByEntBugFueltransbodysit);
   Router.post("/userweb/get-all-variant", adminVehicleMasterController.get_user_application_allvariant);
   Router.post("/userweb/get-all-similarcar", adminVehicleMasterController.get_user_application_allsimilarcar_by_vehicleId);

   //rating 
   Router.post("/userweb/get-all-userrating-active", adminRatingController.get_user_app_all_active_rating);
   Router.post("/userweb/add/userrating", validationMiddleware(adminratingValidationSchema.add_rating, "body"), adminRatingController.add_admin_rating);
   //like unlike
   Router.post("/userweb/user-like-unlike", adminLikeUnlikeController.user_like_unlike);
   // enquiry
   Router.post("/userweb/add/userenquiry", adminEnquiryController.add_admin_enquiry);
   Router.get("/userweb/get-all-userenquiry", adminEnquiryController.get_admin_all_active_enquiry);



   /**************************
        * END OF User ROUTES
        **************************/



  

   Router.get("/userweb/getprofile/:_id", userApplicationAuthController.getProfile);
   Router.put("/userweb/updateprofile/:_id", multerService.uploadFile(["profile_pic"]).single('profile_pic'), userApplicationAuthController.updateProfile);


   /**************************
      * END OF AUTHORIZED ROUTES
      **************************/


   return Router;
};





