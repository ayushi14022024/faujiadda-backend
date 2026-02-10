'use strict';
const passport = require('passport');
const responseHelper = require('../customResponse');
const logger = require('../logger');
const log = new logger('MiddlewareController').getChildLogger();
const dbService = require('../../services/db/services');
const { query } = require('express');
const userDbHandler = dbService.User;
/*********************************************
 * SERVICE FOR HANDLING TOKEN AUTHENTICATION
 *********************************************/
module.exports = (req, res, next) => {
	let responseData = {};
	/**
	 * Method to Authenticate Jwt token using Passport Jwt Strategy
	 */
// console.log('Authorization Header:', req.headers.authorization);

	const authenticateWithJwt = async (req, res, next) => {
		try {
			const { error, user, info } = await new Promise((resolve, reject) => {
				passport.authenticate('jwt', { session: false }, (error, user, info) => {
					resolve({ error, user, info });
				})(req, res, next);

			});
	
			// If there's an error during authentication, handle it
			if (error) {
				console.error(error);
				log.error('Failed to validate JWT token with error:', error);
				responseData.msg = 'Failed to process request';
				return responseHelper.error(res, responseData);
			}
	//    console.log(user,"user...........");
	
			// If user data is not found, return an unauthorized response
			if (!user) {
				log.error('Failed to extract JWT token info with error:', info);
				responseData.msg = 'Token has expired or is invalid. Please login again. in token';
				return responseHelper.unAuthorize(res, responseData);
			}
	
			// Check if the user is marked as deleted or inactive
			const query = {
				_id: user.sub
			};
	
			const userdata = await userDbHandler.getUserDetailsByQuery(query);

			if ( userdata[0].deletestatus==true) {
				responseData.msg = 'This user account is Delete By Admin please signup Again.';
				return responseHelper.unAuthorize(res, responseData);
			}
			if ( userdata[0].activestatus==false) {
				responseData.msg = "This User account is InActive by Admin.You can't login."
				return responseHelper.unAuthorize(res, responseData);
			}
			// Log information and push the extracted JWT token data to the request object
			log.info('Token extracted successfully with data:', user);
			req.user = user;
			next();
		} catch (error) {
			log.error('An error occurred during authentication:', error);
			responseData.msg = 'Failed to process request';
			return responseHelper.error(res, responseData);
		}
	};
	
	// Usage
	authenticateWithJwt(req, res, next);
	
	
};