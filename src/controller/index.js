/***************************
 * ROUTE CONTROLLER METHODS
 ***************************/

/**
 * All Admin Controller
 */
const adminAuthController = require('./adminController/auth');
const adminUserController = require('./adminController/user');
const adminCityController = require('./adminController/city');
const adminStateController = require('./adminController/state');
const adminFeatureController = require('./adminController/featureMaster');
const adminFeatureCategoryController = require('./adminController/featureCategoryMaster');
const adminVehicleBrandController = require('./adminController/vehicleBrand');
const adminVehicleColourController = require('./adminController/vehicleColour');
const adminVehicleMasterController = require('./adminController/vehicleMaster');
const adminVehicleVarientController = require('./adminController/vehicleVarient');
const adminVehicleFeatureController = require('./adminController/vehicleFeature');
const adminVehicleGalleryController = require('./adminController/vehicleGallery');
const adminVehicleBodytypeController = require('./adminController/vehicleBodytype');
const adminVehiclePriceingController = require('./adminController/vehiclePriceing');
const adminVehicleFaqController = require('./adminController/vehicleFaq');
const adminEntitlementController = require('./adminController/entitlement');
const adminVehicleInputTypeController = require('./adminController/vehicleInputtype');
const adminVehicleImageTypeController = require('./adminController/vehicleImagetype');
const adminVehicleTagController = require('./adminController/vehicleTag');
const adminTransmissionController = require('./adminController/transmisssion');
const adminFuelTypeController = require('./adminController/fuelType');
const adminSubVehicleController = require('./adminController/subVehicle');
const adminVehicleAssignColourController = require('./adminController/vehicleAssignColour');
const adminVehicleSittingController = require('./adminController/vehicleSitting');
const adminUserCategoryController = require('./adminController/userCategory');
const adminUserServiceController = require('./adminController/userService');
const adminUserPaylevelController = require('./adminController/userPaylevel');
const adminPopularCompareCarController = require('./adminController/populatecomparecar');
const adminUserCombineCategoryController = require('./adminController/userCombineCategory');
const adminAdminBrandFaqController = require('./adminController/brandfaq');
const adminRatingController = require('./adminController/rating');
const adminLikeUnlikeController = require('./adminController/likeunlike');
const adminEnquiryController = require('./adminController/enquiry');
const adminOtherChargesController = require('./adminController/othercharges');
const admininsurancecityController = require('./adminController/insurancecity');
const adminidvcalculatorController = require('./adminController/idvcalculator');
const adminthirdpartypremiumController = require('./adminController/thirdpartypremium');
const adminStateRTOController = require('./adminController/stateRTO');
const adminBhCalculatorController = require('./adminController/bhCalculator');
const adminFirstPartyPremiumController = require('./adminController/firstpartypremium');



/**
 * All Admin Bike Controller
 */

const adminBikeFeatureMasterController = require('./adminController/BikeadminController/bikefeatureMaster');
const adminBikeFeatureCategoryController = require('./adminController/BikeadminController/bikefeatureCategoryMaster');
const adminBikeBrandController = require('./adminController/BikeadminController/bikeBrand');
const adminBikeColourController = require('./adminController/BikeadminController/bikeColour');
const adminBikeMasterController = require('./adminController/BikeadminController/bikeMaster');
const adminBikeVarientController = require('./adminController/BikeadminController/bikeVarient');
const adminBikeFeatureController = require('./adminController/BikeadminController/bikeFeature');
const adminBikeGalleryController = require('./adminController/BikeadminController/bikeGallery');
const adminBikeBodytypeController = require('./adminController/BikeadminController/bikeBodytype');
const adminBikePriceingController = require('./adminController/BikeadminController/bikePriceing');
const adminBikeFaqController = require('./adminController/BikeadminController/bikeFaq');
const adminBikeInputTypeController = require('./adminController/BikeadminController/bikeInputtype');
const adminBikeImageTypeController = require('./adminController/BikeadminController/bikeImagetype');
const adminBikeTagController = require('./adminController/BikeadminController/bikeTag');
const adminBikeAssignColourController = require('./adminController/BikeadminController/bikeAssignColour');
const adminPopularCompareBikeController = require('./adminController/BikeadminController/populatecomparebike');
const adminBikeBrandFaqController = require('./adminController/BikeadminController/bikebrandfaq');
const adminBikeRatingController = require('./adminController/BikeadminController/bikerating');
const adminBikeLikeUnlikeController = require('./adminController/BikeadminController/bikelikeunlike');
const adminBikeEnquiryController = require('./adminController/BikeadminController/bikeenquiry');


/**
 * All User Controller
 */
const userApplicationAuthController = require('./applicationController/auth');

module.exports = {
  /**
   * All Admin Contollers
   */
  adminAuth: adminAuthController,
  cityInfobyAdmin: adminCityController,
  stateInfobyAdmin: adminStateController,
  featureInfobyAdmin: adminFeatureController,
  featurecategoryInfobyAdmin: adminFeatureCategoryController,
  vehicleBrandInfobyAdmin: adminVehicleBrandController,
  vehicleColourInfobyAdmin: adminVehicleColourController,
  vehicleMasterInfobyAdmin: adminVehicleMasterController,
  VehicleVarientInfobyAdmin: adminVehicleVarientController,
  VehicleFeatureInfobyAdmin: adminVehicleFeatureController,
  VehicleGalleryInfobyAdmin: adminVehicleGalleryController,
  VehicleBodytypeInfobyAdmin: adminVehicleBodytypeController,
  VehiclePriceingInfobyAdmin: adminVehiclePriceingController,
  VehicleFaqInfobyAdmin: adminVehicleFaqController,
  VehicleInputTypeInfobyAdmin: adminVehicleInputTypeController,
  VehicleImageTypeInfobyAdmin: adminVehicleImageTypeController,
  VehicleTagInfobyAdmin: adminVehicleTagController,
  TransmissionInfobyAdmin: adminTransmissionController,
  FuelTypeInfobyAdmin: adminFuelTypeController,
  SubVehicleInfobyAdmin: adminSubVehicleController,
  VehicleAssignColourInfobyAdmin: adminVehicleAssignColourController,
  VehicleSittingInfobyAdmin: adminVehicleSittingController,
  userInfobyAdmin: adminUserController,
  UserCategoryInfobyAdmin: adminUserCategoryController,
  UserServiceInfobyAdmin: adminUserServiceController,
  UserPaylevelInfobyAdmin: adminUserPaylevelController,
  UserCombineCategoryInfobyAdmin: adminUserCombineCategoryController,
  BransFaqInfobyAdmin: adminAdminBrandFaqController,
  EntitlementInfobyAdmin: adminEntitlementController,
  PopularCompareCarInfobyAdmin: adminPopularCompareCarController,
  RatingInfobyAdmin: adminRatingController,
  LikeUnlikeInfobyAdmin: adminLikeUnlikeController,
  EnquiryInfobyAdmin: adminEnquiryController,
  OtherChargesInfobyAdmin: adminOtherChargesController,
    insurancecityInfobyAdmin: admininsurancecityController,
  StateRTOInfobyAdmin: adminStateRTOController,
 BhCalculatorInfobyAdmin: adminBhCalculatorController,
 idvcalculatorInfobyAdmin: adminidvcalculatorController,
 thirdpartypremiumInfobyAdmin: adminthirdpartypremiumController,
 firstpartypremiumInfobyAdmin: adminFirstPartyPremiumController,
  /**
    * All Admin Bike Contollers
    */



  BikefeatureMasterInfobyAdmin: adminBikeFeatureMasterController,
  BikefeaturecategoryInfobyAdmin: adminBikeFeatureCategoryController,
  BikeBrandInfobyAdmin: adminBikeBrandController,
  BikeColourInfobyAdmin: adminBikeColourController,
  BikeMasterInfobyAdmin: adminBikeMasterController,
  BikeVarientInfobyAdmin: adminBikeVarientController,
  BikeFeatureInfobyAdmin: adminBikeFeatureController,
  BikeGalleryInfobyAdmin: adminBikeGalleryController,
  BikeBodytypeInfobyAdmin: adminBikeBodytypeController,
  BikePriceingInfobyAdmin: adminBikePriceingController,
  BikeFaqInfobyAdmin: adminBikeFaqController,
  BikeInputTypeInfobyAdmin: adminBikeInputTypeController,
  BikeImageTypeInfobyAdmin: adminBikeImageTypeController,
  BikeTagInfobyAdmin: adminBikeTagController,
  BikeAssignColourInfobyAdmin: adminBikeAssignColourController,
  BikeBransFaqInfobyAdmin: adminBikeBrandFaqController,
  PopularCompareBikeInfobyAdmin: adminPopularCompareBikeController,
  BikeRatingInfobyAdmin: adminBikeRatingController,
  BikeLikeUnlikeInfobyAdmin: adminBikeLikeUnlikeController,
  BikeEnquiryInfobyAdmin: adminBikeEnquiryController,














  /**
   * All User Contollers
   */
  userApplicationAuth: userApplicationAuthController,

};
