'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminUserController').getChildLogger();
const dbService = require('../../../services/db/services');
const bcrypt = require('bcryptjs');
const config = require('../../../config/environments');
const jwtService = require('../../../services/jwt');
const responseHelper = require('../../../services/customResponse');
const { query } = require('express');
const userDbHandler = dbService.User;

/*******************
 * PRIVATE FUNCTIONS
 ********************/


let _encryptPassword = (password) => {
    let salt = config.bcrypt.saltValue;
    // generate a salt
    return new Promise((resolve, reject) => {
        bcrypt.genSalt(salt, function (err, salt) {
            if (err) reject(err);
            // hash the password with new salt
            bcrypt.hash(password, salt, function (err, hash) {
                if (err) reject(err);
                // override the plain password with the hashed one
                resolve(hash);
            });
        });
    });
};
/**************************
 * END OF PRIVATE FUNCTIONS
 **************************/
module.exports = {



    getAlluser: async (req, res) => {
        let responseData = {};
        try {
            const query = {
                deletestatus: false
            }
            let getUserList = await userDbHandler.getUserDetailsByQuery(query, { admin_password: 0 });
            responseData.msg = "Data fetched successfully.";
            responseData.data = getUserList;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch data with error::', error);
            responseData.msg = 'failed to fetch data';
            return responseHelper.error(res, responseData);
        }
    },

    getAllInActiveUser: async (req, res) => {
        let responseData = {};
        try {
            const query = {
              activestatus: false,
                deletestatus: false
            }
            let getUserList = await userDbHandler.getUserDetailsByQuery(query, { admin_password: 0 });
            responseData.msg = "Data fetched successfully.";
            responseData.data = getUserList;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch data with error::', error);
            responseData.msg = 'failed to fetch data';
            return responseHelper.error(res, responseData);
        }
    },
  
    getSingleUser: async (req, res) => {
        let user = req.user;
        let id = req.params._id;
        log.info('Recieved request for User Profile for User:', user);
        let responseData = {};
        try {
            let userData = await userDbHandler.getUserDetailsById(id, { user_password: 0 });
            if (!userData) {
                responseData.msg = `user profile does not exist .`;
                return responseHelper.success(res, responseData);
            }
            responseData.msg = `Data Fetched Successfully .`;
            responseData.data = userData;
            return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('failed to get User signup with error::', error);
            responseData.msg = 'failed to get user login';
            return responseHelper.error(res, responseData);
        }
    },


    addUserProfile: async (req, res) => {
        try {
            const { user_email, user_phone_number, user_password } = req.body;
            const lowercasedEmail = user_email.toLowerCase();

            log.info('Received request for User Signup:', { user_email: lowercasedEmail, user_phone_number });

            const AlreadyExistEmail = await userDbHandler.getUserDetailsByQuery({ user_email: lowercasedEmail, user_delete_status: false });
            const deleteUserByAdmin = await userDbHandler.getUserDetailsByQuery({ user_email: lowercasedEmail, user_delete_status: true });



            if (AlreadyExistEmail.length) {
                return responseHelper.error(res, { msg: 'User Already Exists.' });
            }
            if (deleteUserByAdmin.length) {
                return responseHelper.error(res, { msg: 'User Is Deleted By Admin But Still This User Exist In Deleted Users.' });
            }

            const submitData = {

                user_name: req.body.user_name,
                user_email: lowercasedEmail,
                user_phone_number: user_phone_number,
                user_password: user_password,
                address: {
                    street: req.body.street,
                    city: req.body.city,
                    state: req.body.state,
                    pin: req.body.pin,
                    country: req.body.country,
                },

                user_showpassword: req.body.user_password
            };

            const newUser = await userDbHandler.createUser(submitData);

            if (!newUser) {
                return responseHelper.error(res, { msg: 'Some error' });
            }

            log.info('User created in the database collection', newUser);
            return responseHelper.success(res, { msg: 'User created successfully!' });
        } catch (error) {
            log.error('Failed to create User with error:', error);
            return responseHelper.error(res, { msg: 'Failed to create user' });
        }
    },

    updateUserProfile: async (req, res) => {
        let reqObj = req.body;
       
        let user = req.user;
        let id = req.params._id;
        log.info('Recieved request for User Profile update:', reqObj);
        let responseData = {};
        try {

            let userData = await userDbHandler.getUserDetailsById(id);

            if (!userData) {
                responseData.msg = 'Invalid User.';
                return responseHelper.error(res, responseData);
            }

            if (req.body.user_password.length == 0) {
                let updatedObj = {

                    user_name: reqObj.user_name,
                    user_email: reqObj.user_email,
                    user_phone_number: reqObj.user_phone_number,
                    address: {
                        street: reqObj.street,
                        city: reqObj.city,
                        state: reqObj.state,
                        pin: reqObj.pin,
                        country: reqObj.country,
                    }
                }



                let updateProfile = await userDbHandler.updateUserDetailsById(id, updatedObj);
                responseData.msg = `User updated sucessfully.`;
                return responseHelper.success(res, responseData);
            }

            if (req.body.user_password.length !== 0) {
                let encryptedPassword = await _encryptPassword(req.body.user_password);
                let updatedObj = {

                    user_name: reqObj.user_name,
                    user_email: reqObj.user_email,
                    user_phone_number: reqObj.user_phone_number,
                    address: {
                        street: reqObj.street,
                        city: reqObj.city,
                        state: reqObj.state,
                        pin: reqObj.pin,
                        country: reqObj.country,
                    },
                    user_password: encryptedPassword,
                    user_showpassword: req.body.user_password
                }

                let updateProfile = await userDbHandler.updateUserDetailsById(id, updatedObj);
                responseData.msg = `User updated sucessfully.`;
                return responseHelper.success(res, responseData);
            }




        } catch (error) {
            log.error('failed to get User create with error::', error);
            responseData.msg = 'failed to update User ';
            return responseHelper.error(res, responseData);
        }
    },

    DeleteByAdminUser: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            let updatedData = {
                user_delete_status: req.body.user_delete_status
            }
            let updateUser = await userDbHandler.updateUserDetailsById(_id, updatedData);
            if (!updateUser) {
                responseData.msg = "User not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('User updated in the database collection', updateUser);
            responseData.msg = "User delete Successfully.";
            return responseHelper.success(res, responseData);

        } catch (err) {
            log.error('failed to fetch data with error::', err);
            responseData.msg = 'failed to fetch data';
            return responseHelper.error(res, responseData);
        }

    },

    InActiveUserByAdmin: async (req, res) => {
        let user = req.user;
        let id = req.params._id;
        log.info('Recieved request for Delete Account:', req.user);
        let responseData = {};
        try {
            let userData = await userDbHandler.getUserDetailsById(id);

            if (!userData) {
                responseData.msg = `User account does not exist.`;
                return responseHelper.error(res, responseData);
            }

            let updatedObj = {
                activestatus: false
            }
            await userDbHandler.updateUserDetailsById(id, updatedObj);

            responseData.msg = ` User Account InActive sucessfully.`;
            return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('failed to update with error::', error);
            responseData.msg = 'failed to update data';
            return responseHelper.error(res, responseData);
        }
    },
    ReActiveUserByAdmin: async (req, res) => {
        let user = req.user;
        let id = req.params._id;
        log.info('Recieved request for Delete Account:', req.user);
        let responseData = {};
        try {
            let userData = await userDbHandler.getUserDetailsById(id);

            if (!userData) {
                responseData.msg = `User account does not exist.`;
                return responseHelper.error(res, responseData);
            }

            let updatedObj = {
                activestatus: true
            }
            await userDbHandler.updateUserDetailsById(id, updatedObj);

            responseData.msg = ` User Account Active sucessfully.`;
            return responseHelper.success(res, responseData);

        } catch (error) {
            log.error('failed to update with error::', error);
            responseData.msg = 'failed to update data';
            return responseHelper.error(res, responseData);
        }
    }
};