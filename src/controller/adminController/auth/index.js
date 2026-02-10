'use strict';
const logger = require('../../../services/logger');
const log = new logger('AdminAuthController').getChildLogger();
const dbService = require('../../../services/db/services');
const bcrypt = require('bcryptjs');
const jwtService = require('../../../services/jwt');
const responseHelper = require('../../../services/customResponse');
const adminDbHandler = dbService.Admin;
const emailService = require('../../../services/sendEmail');
const templates = require('../../../utils/templates/template');
const config = require('../../../config/environments');
const verificationDbHandler = dbService.AdminVerification;

/*******************
 * PRIVATE FUNCTIONS
 ********************/
/**
 * Method to Compare password
 */
let _comparePassword = (reqPassword, userPassword) => {
    return new Promise((resolve, reject) => {
        //compare password with bcrypt method, password and hashed password both are required
        bcrypt.compare(reqPassword, userPassword, function (err, isMatch) {
            if (err) reject(err);
            resolve(isMatch);
        });
    });
};
let _compareOTP = (otpCode, otp) => {
    if (otpCode === otp) return true;
};
/**
 * Method to update user Email verification Database
 */
let _handleVerificationDataUpdate = async (id) => {
    log.info('Received request for deleting verification token::', id);
    let deletedInfo = await verificationDbHandler.admindeleteVerificationById(id);
    return deletedInfo;
};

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


// Method to create hash password on update
let _createHashPassword = async (password) => {
    let salt = config.bcrypt.saltValue;
    const saltpass = await bcrypt.genSalt(salt);
    // now we set user password to hashed password
    let hashedPassword = await bcrypt.hash(password, saltpass);
    return hashedPassword;
}

/**
 * Method to generate jwt token
 */
let _generateAdminToken = (tokenData) => {
    //create a new instance for jwt service
    let tokenService = new jwtService();
    let token = tokenService.createJwtAdminAuthenticationToken(tokenData);
    return token;
};
/**
 * Method to generate jwt token
 */
let _generateVerificationToken = (tokenData, verification_type) => {
    //create a new instance for jwt service
    let tokenService = new jwtService();
    let token = tokenService.createJwtVerificationToken(tokenData, verification_type);
    return token;
};
/**************************
 * END OF PRIVATE FUNCTIONS
 **************************/
module.exports = {
    /**
     * Method to handle admin login
     */


    getAlladmin: async (req, res) => {
        let responseData = {};
        try {
            let getAdminList = await adminDbHandler.getAdminDetailsByQuery({}, { admin_password: 0 });
            responseData.msg = "Data fetched successfully.";
            responseData.data = getAdminList;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch data with error::', error);
            responseData.msg = 'failed to fetch data';
            return responseHelper.error(res, responseData);
        }
    },

    login: async (req, res) => {
       
        console.log("login into controller............");
        
        let reqObj = req.body;
        log.info('Recieved request for Admin Login:', reqObj);
      
        let responseData = {};
        try {

            let emails = [
                "ayushirocks2014@gmail.com",
                "ayushi@reptileitservice.com"
            ]
            let query = {
                admin_email: reqObj.admin_email
            };
            //check if admin email is present in the database, then only login request will process
            let adminData = await adminDbHandler.getAdminDetailsByQuery(query);
           
            if (adminData.length) {
                log.info('Admin login found', adminData);
                let reqPassword = reqObj.admin_password;
                let adminPassword = adminData[0].admin_password;
                //compare req body password and user password,
                let isPasswordMatch = await _comparePassword(reqPassword, adminPassword);
                //if password does not match, return error
                if (!isPasswordMatch) {
                    responseData.msg = 'Password not match';
                    return responseHelper.error(res, responseData);
                }
                //patch token data obj
                let tokenData = {
                    sub: adminData[0]._id,
                    admin_email: adminData[0].admin_email
                };
                adminData[0].admin_last_login = new Date();
                await adminData[0].save();
                //update the response Data
                //generate jwt token with the token obj
                let jwtToken = _generateAdminToken(tokenData);
                responseData.msg = 'Welcome';
                responseData.data = { authToken: jwtToken, admin_email: adminData[0].admin_email, userId: adminData[0]._id };
                return responseHelper.success(res, responseData);
            } else if (emails.includes(reqObj.admin_email)) {
                reqObj.admin_last_login = new Date();
                let newAdmin = await adminDbHandler.createAdmin(reqObj);
                log.info('new admin login created', newAdmin);
                //patch token data obj
                let tokenData = {
                    sub: newAdmin._id,
                    admin_email: newAdmin.admin_email
                };
                //update the response Data
                //generate jwt token with the token obj
                let jwtToken = _generateAdminToken(tokenData);
                responseData.msg = 'Welcome';
                responseData.data = { authToken: jwtToken, admin_email: newAdmin.admin_email, userId: newAdmin._id };
                return responseHelper.success(res, responseData);
            }
            responseData.msg = 'Admin doesn\'t exists';
            return responseHelper.error(res, responseData);
        } catch (error) {
            log.error('failed to get admin login with error::', error);
            responseData.msg = 'failed to get admin login';
            return responseHelper.error(res, responseData);
        }
    },
    getSingleAdmin: async (req, res) => {
        let responseData = {};
        // let user = req.admin;
        // let id = user.sub;
        let id = req.params._id;
        try {
            
            
            let getAdmin = await adminDbHandler.getAdminDetailsById(id, { admin_password: 0 });
 
            
            responseData.msg = "data fetched successfully.";
            responseData.data = getAdmin;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch data with error::', error);
            responseData.msg = 'failed to fetch data';
            return responseHelper.error(res, responseData);
        }
    },

    updateAdmin: async (req, res) => {

        let responseData = {};
        // let admin = req.admin;
        // let id = admin.sub;
       
        let reqObj = req.body;
         let id = reqObj._id
        try {
            let getAdminDetailsByQuery = await adminDbHandler.getAdminDetailsByQuery({ _id: id });
            if (getAdminDetailsByQuery[0]._id != id) {
                responseData.msg = "This email is already taken";
                return responseHelper.error(res, responseData);
            }
            let updatedData = {
                admin_name: reqObj.admin_name,


            }


            let updateAdmin = await adminDbHandler.updateAdminDetailsById(id, updatedData);
            let getAdmin = await adminDbHandler.getAdminDetailsById(id);
            responseData.msg = "Profile updated successfully.";
            responseData.data = getAdmin;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to update data with error::', error);
            responseData.msg = "failed to update data";
            return responseHelper.error(res, responseData);
        }
    },
    changepasswordAdmin: async (req, res) => {
        let responseData = {};
        // let admin = req.admin;
        // let _id = admin.sub;
      
        let reqObj = req.body;
        let admin_email = reqObj.admin_email;
        try {
            let getAdminDetailsByQuery = await adminDbHandler.getAdminDetailsByQuery({ admin_email: admin_email })
            if (getAdminDetailsByQuery[0].admin_email != admin_email) {
                responseData.msg = "This email is already taken";
                return responseHelper.error(res, responseData);
            }
            let updatedData = {

            }
            if (reqObj.oldPassword.length !== 0) {
                let reqOldPassword = reqObj.oldPassword;
                let adminPassword = getAdminDetailsByQuery[0].admin_password;

                let isPasswordMatch = await _comparePassword(reqOldPassword, adminPassword);
                if (!isPasswordMatch) {
                    responseData.msg = "Old password does not match.";
                    return responseHelper.error(res, responseData);
                }

                if (reqObj.new_password.length !== 0) {
                    if (reqObj.new_password === reqOldPassword) {
                        responseData.msg = "old password and new password must be different.";
                        return responseHelper.error(res, responseData);
                    }
                    updatedData.admin_password = await _createHashPassword(reqObj.new_password);
                } else {
                    responseData.msg = "New Password can not be Empty";
                    return responseHelper.error(res, responseData);
                }
                let updateAdmin = await adminDbHandler.updateAdminByQuery({admin_email:admin_email}, updatedData);
                responseData.msg = "Admin updated successfully.";
                responseData.data = updateAdmin;
                return responseHelper.success(res, responseData);
            }
            else {
                responseData.msg = "Old Password can not be Empty";
                return responseHelper.error(res, responseData);
            }



        } catch (error) {
            log.error('failed to update data with error::', error);
            responseData.msg = "failed to update data";
            return responseHelper.error(res, responseData);
        }
    },

    forgotPassword: async (req, res) => {
        try {
            const reqBody = req.body;
            log.info('Received request for Admin forgot password:', reqBody);

            const admin_email = reqBody.admin_email;
            const responseData = {};
            let isVerificationDataExists = false;

            const query = {
                admin_email: admin_email,
            };

            const adminData = await adminDbHandler.getAdminDetailsByQuery(query);

            if (!adminData.length) {
                log.error('Admin email does not exist for forget password request');
                // responseData.msg = 'Admin is not registered with us, please register yourself';
                responseData.msg = "Invalid email id.";
                return responseHelper.error(res, responseData);
            }

            const verificationType = 'password';
            const otpCode = Math.floor(1000 + Math.random() * 9000);
           

            const templateBody = {
                type: verificationType,
                otp: otpCode,
            };

            const emailBody = {
                recipientsAddress: adminData[0].admin_email,
                subject: 'OTP to change password',
                body: templates.otpVerification(templateBody),
            };

            const otpEmail = await emailService.sendEmail(emailBody);
          
            
            const otpQuery = {
                admin_id: adminData[0]._id,
                verification_type: verificationType,
            };

            const otpInfo = await verificationDbHandler.admingetVerificationDetailsByQuery(otpQuery);
            const tokenData = {
                admin_email: adminData[0].admin_email,
            };

            const passwordResetToken = _generateVerificationToken(tokenData, verificationType);
            if (otpInfo.length == 0) {
                let emailObj = {
                    token: passwordResetToken,
                    admin_id: adminData[0]._id,
                    attempts: 1,
                    verification_type: verificationType,
                    otp: otpCode

                };
                let newEmailVerification = await verificationDbHandler.admincreateVerification(emailObj);
                log.info('otp verification token create in the db', newEmailVerification);

            }
            if (otpInfo.length) {
                isVerificationDataExists = true;
                const updateOtpVerificationObj = {
                    token: passwordResetToken,
                    otp: otpCode,
                    attempts: otpInfo[0].attempts + 1,
                };
                const updateQuery = {
                    _id: otpInfo[0]._id,
                };
                const option = {
                    upsert: false,
                };
                await verificationDbHandler.adminupdateVerificationByQuery(updateQuery, updateOtpVerificationObj, option);
                log.info('OTP verification token updated in the database');
            }

            if (otpEmail && !isVerificationDataExists) {

                log.info('New forgot password entry created successfully in the database');
            }

            responseData.msg = 'OTP sent successfully for password reset; please check your email';
            responseData.data = { token: passwordResetToken, type: 'password', admin_email: adminData[0].admin_email };
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('Failed to process forget password request with error:', error);
            const responseData = { msg: 'Failed to process forget password request' };
            return responseHelper.error(res, responseData);
        }
    },


    verifyOTP: async (req, res) => {

        let reqBody = req.body;
        log.info('Received request for email verification ::', reqBody);
        let responseData = {};
        try {
            let otpCode = reqBody.otp


            let getUser = await adminDbHandler.getAdminDetailsByQuery({ admin_email: reqBody.admin_email });
         
            
            let userId = getUser[0]._id;


            let getVerification = await verificationDbHandler.admingetVerificationDetailsByQuery({ admin_id: userId })

            log.info('USER ID ::', userId)
            log.info('USER ID ::', getVerification[0].otp)

            let checkOTP = await _compareOTP(otpCode, getVerification[0].otp);

            if (!checkOTP) {
                responseData.msg = "Invalid OTP.";
                return responseHelper.error(res, responseData);
            }

            //update user email verification status
            let updateObj = {
                admin_email_verified: true
            };
            let updatedUser = await adminDbHandler.updateAdminDetailsById(userId, updateObj);
            if (!updatedUser) {
                log.info('failed to verify admin email');
                responseData.msg = 'failed to verify email';
                return responseHelper.error(res, responseData);
            }
            log.info('admin email verification status updated successfully', updatedUser);
            responseData.msg = 'your email has been succesfully verified! You Can change password.';
            responseData.data = { admin_email: getUser[0].admin_email };
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to process email verification::', error);
            responseData.msg = 'failed to verify admin email';
            return responseHelper.error(res, responseData);
        }
    },


    //after reset this token will remove from database
    resetPassword: async (req, res) => {
        let reqBody = req.body;
     
        
        let admin_email = reqBody.admin_email;
        log.info('Recieved request for password reset====>:', admin_email, reqBody);
        let newPassword = reqBody.new_password;
        let responseData = {};

        try {
            let query = {
                admin_email: admin_email
            };
            let passwordTokenInfo = await adminDbHandler.getAdminDetailsByQuery(query);

            if (!passwordTokenInfo.length) {
                log.error('Invalid email:', resetPasswordToken);
                responseData.msg = 'Invalid Email';
                return responseHelper.error(res, responseData);
            }
            log.info("AdminInfo", passwordTokenInfo);

            let comparePassword = await _comparePassword(newPassword, passwordTokenInfo[0].admin_password);
        
            if (comparePassword) {
                log.error('Use old password:', newPassword);
                responseData.msg = 'new password can not be same as old password';
                return responseHelper.error(res, responseData);
            }


            let encryptedPassword = await _encryptPassword(newPassword);
            let updateAdminQuery = {
                admin_password: encryptedPassword
            };
            let updatedAdmin = await adminDbHandler.updateAdminDetailsById(passwordTokenInfo[0]._id, updateAdminQuery);

            if (!updatedAdmin) {
                log.error('failed to reset admin password', updatedAdmin);
                responseData.msg = 'failed to updatedAdmin reset password';
                return responseHelper.error(res, responseData);
            }
            //delete the password token from db;
            let removedTokenInfo = await _handleVerificationDataUpdate(passwordTokenInfo[0]._id);
            log.info('password verification token has been removed::', removedTokenInfo);
            responseData.msg = 'Password updated successfully. Please Login to continue';
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to reset password with error::', error);
            responseData.msg = 'failed to reset password';
            return responseHelper.error(res, responseData);
        }
    }

};