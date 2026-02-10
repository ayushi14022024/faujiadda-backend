'use strict';

/***********************************************
 * SERVICE FOR HANDLING MONGODB QUERIES
 ***********************************************/
module.exports = {


	User: require('./user.service'),
	Verification: require('./verification.service'),
	AdminVerification: require('./admin.verification.service'),
	Admin: require('./admin.service'),
	City: require('./city.service'),
	Entitlement: require('./entitlement.service'),
	FeatureMaster: require('./featuremaster.service'),
	featureCategoryMaster: require('./featurecategorymasterservice'),
	Role: require('./role.service'),
	State: require('./state.service'),
	VehicleBrand: require('./vehiclebrand.service'),
	VehicleColour: require('./vehiclecolour.service'),
	VehicleFaq: require('./vehiclefaq.service'),
	BrandFaq: require('./brandfaq.service'),
	VehicleFeature: require('./vehiclefeature.service'),
	VehicleGallery: require('./vehiclegallery.service'),
	VehicleAssignColour: require('./vehicleassigncolour.service'),
	VehicleMaster: require('./vehiclemaster.service'),
	VehiclePriceing: require('./vehiclepriceing.service'),
	PopularCompareCar: require('./popularcomparecar.service'),
	VehicleVarient: require('./vehiclevarient.service'),
	VehicleBodytype: require('./vehiclebodytype.service'),
	VehicleInputType: require('./inputtype.service'),
	VehicleImageType: require('./imagetype.service'),
	VehicleTag: require('./vehicletag.service'),
	FuelTypeTag: require('./fueltype.service'),
	SubVehicleTag: require('./subvehicle.service'),
	TransmissionTag: require('./transmission.service'),
	VehicleSitting: require('./vehiclesitting.service'),
	UserCategory: require('./usercategory.service'),
	UserService: require('./userservice.service'),
	UserPaylevel: require('./userpaylevel.service'),
	UserCombineCategory: require('./usercombinecategory.service'),
	Rating: require('./rating.service'),
	LikeUnlike: require('./likeunlike.service'),
	Enquiry: require('./enquiry.service'),
	OtherCharges: require('./othercharges.service'),
		insurancecity: require('./insurancecity.service'),
StateRTO: require('./stateRTO.service'),
idvcalculator: require('./idvcalculation.service'),
thirdpartypremium: require('./thirdparty.service'),
	bhCalculator: require('./bhcalculator.service'),
	firstpartypremium: require('./firstpartypremium.service'),





	// Bike 
	BikeFeatureMaster: require('./bike/bikefeaturemaster.service'),
	BikefeatureCategoryMaster: require('./bike/bikefeaturecategorymasterservice'),
	BikeBrand: require('./bike/bikebrand.service'),
	BikeColour: require('./bike/bikecolour.service'),
	BikeFaq: require('./bike/bikefaq.service'),
	BikeBrandFaq: require('./bike/bikebrandfaq.service'),
	BikeFeature: require('./bike/bikefeature.service'),
	BikeGallery: require('./bike/bikegallery.service'),
	BikeAssignColour: require('./bike/bikeassigncolour.service'),
	BikeMaster: require('./bike/bikemaster.service'),
	BikePriceing: require('./bike/bikepriceing.service'),
	PopularCompareBike: require('./bike/popularcomparebike.service'),
	BikeVarient: require('./bike/bikevarient.service'),
	BikeBodytype: require('./bike/bikebodytype.service'),
	BikeInputType: require('./bike/bikeinputtype.service'),
	BikeImageType: require('./bike/bikeimagetype.service'),
	BikeTag: require('./bike/biketag.service'),
	BikeRating: require('./bike/bikerating.service'),
	BikeLikeUnlike: require('./bike/bikelikeunlike.service'),
	BikeEnquiry: require('./bike/bikeenquiry.service'),
};
