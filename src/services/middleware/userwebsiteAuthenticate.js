'use strict';
const passport = require('passport');
const responseHelper = require('../customResponse');
const logger = require('../logger');
const log = new logger('MiddlewareController').getChildLogger();
const dbService = require('../../services/db/services');
const userDbHandler = dbService.User;

/*********************************************
 * SERVICE FOR HANDLING TOKEN AUTHENTICATION
 *********************************************/
module.exports = (req, res, next) => {
	let responseData = {};

	// 👇 First check if Authorization header exists
	if (!req.headers.authorization) {
		// Token nahi mila → directly allow (skip auth)
		return next();
	}

	const authenticateWithJwt = async (req, res, next) => {
		try {
			const { error, user, info } = await new Promise((resolve, reject) => {
				passport.authenticate('jwt', { session: false }, (error, user, info) => {
					resolve({ error, user, info });
				})(req, res, next);
			});

			// If there's an error during authentication, handle it
			if (error) {
				log.error('Failed to validate JWT token with error:', error);
				responseData.msg = 'Failed to process request';
				return responseHelper.error(res, responseData);
			}

			// If user data is not found, return unauthorized
			if (!user) {
				log.error('Failed to extract JWT token info with error:', info);
				responseData.msg = 'Token has expired or is invalid. Please login again.';
				return responseHelper.unAuthorize(res, responseData);
			}

			// Check DB status for user
			const query = { _id: user.sub };
			const userdata = await userDbHandler.getUserDetailsByQuery(query);

			if (userdata[0]?.deletestatus === true) {
				responseData.msg = 'User account deleted.';
				return responseHelper.unAuthorize(res, responseData);
			}

			if (userdata[0]?.activestatus === false) {
				responseData.msg = 'User account inactive.';
				return responseHelper.unAuthorize(res, responseData);
			}

			// Success → Attach user info to request
			req.user = user;
			next();
		} catch (error) {
			log.error('An error occurred during authentication:', error);
			responseData.msg = 'Failed to process request';
			return responseHelper.error(res, responseData);
		}
	};

	// Call JWT authentication only if token is present
	authenticateWithJwt(req, res, next);
};
