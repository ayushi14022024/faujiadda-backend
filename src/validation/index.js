/**
 * JOI Validation Schemas
 */
module.exports = {
	authSchema: require('./schemas/auth'),
	userInfoSchema: require('./schemas/user'),
	adminSchema: require('./schemas/admin'),
	adminInfoSchema:require('./schemas/admin.auth'),
    cityInfoSchema:require('./schemas/city'),
	stateInfoSchema:require('./schemas/state'),
	featureInfoSchema:require('./schemas/feature'),
	ratingInfoSchema:require('./schemas/rating'),
	popularcompareInfoSchema:require('./schemas/popularcompair'),
};
