'use strict';
const logger = require('../../../services/logger');
const log = new logger('UserApplicationAuthController').getChildLogger();
const dbService = require('../../../services/db/services');
const bcrypt = require('bcryptjs');
const jwtService = require('../../../services/jwt');
const responseHelper = require('../../../services/customResponse');
const verificationDbHandler = dbService.Verification;
const userDbHandler = dbService.User;
const jwt = require('jsonwebtoken'); // Use this directly for now
const { ObjectId } = require("mongodb");
/*******************
 * PRIVATE FUNCTIONS
 ********************/


let _generateUserToken = (tokenData) => {
    //create a new instance for jwt service
    let tokenService = new jwtService();
    let token = tokenService.createJwtAuthenticationToken(tokenData);
    return token;
};
function get_current_date() {
    return new Date();
}

function refer_code_string() {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
}

function refer_code_user_phone_number() {
    return Math.floor(1000 + Math.random() * 9000).toString();
}

async function free_trial(userId, planId) {
    console.log("Free trial assigned:", userId, planId);
}

async function send_otp(user_phone_number, otp, country_code) {
    const request = require('request');
    const options = {
        method: 'POST',
        url: 'https://api.msg91.com/api/v5/flow/',
        headers: {
            authkey: '',
            'content-type': 'application/JSON',
        },
        body: JSON.stringify({
            flow_id: '',
            sender: 'CCTREP',
            mobiles: `${country_code}${user_phone_number}`,
            otp: otp,
        })
    };

    request(options, function (error, response) {
        if (error) console.error(error);
        else console.log('OTP sent:', response.body);
    });
}

function validateProfile(profile) {
  // Helper: check if ref is a populated object
  const isPopulatedObject = (ref) => {
    return (
      ref &&
      typeof ref === "object" &&
      !(ref instanceof ObjectId) &&
      !Array.isArray(ref)
    );
  };

  // --- Top-level state_id ---
  if (isPopulatedObject(profile?.address?.state_id)) {
    const state = profile.address.state_id;
    if (state.deletestatus || !state.activestatus) {
      // ❌ Invalid → remove it
      profile.address.state_id = null;
    }
  }

  // --- City level ---
  if (isPopulatedObject(profile?.address?.city_id)) {
    const city = profile.address.city_id;
    if (city.deletestatus || !city.activestatus) {
      // ❌ Invalid → remove it
      profile.address.city_id = null;
    }
    //  else if (isPopulatedObject(city?.state_id)) {
    //   const nestedState = city.state_id;
    //   if (nestedState.deletestatus || !nestedState.activestatus) {
    //     // ❌ Invalid nested → remove it
    //     profile.address.city_id.state_id = null;
    //   }
    // }
  }

  return profile;
}

/**************************
 * END OF PRIVATE FUNCTIONS
 **************************/

module.exports = {
    login: async (req, res) => {
        const {
            user_phone_number = "",
            otp = "",
            country_code = "",
            deviceType = "",
            deviceID = "",
            deviceToken = "",
           
        } = req.body;

        

        if (!user_phone_number) {
            return res.status(400).json({
                status: false,
                message: "User phone number is required!",
                results: null,
            });
        }

        try {
            // ✅ 1. SEND OTP FLOW
            if (!otp) {
                const otpCode = "123456"; // Replace with dynamic OTP generation

                const existingOtp = await verificationDbHandler.getVerificationDetailsByQuery({ user_phone_number });

                const dataToSave = {
                    user_phone_number,
                    otp: otpCode,
                  
                };


                if (!existingOtp || existingOtp.length === 0) {
             
                    await verificationDbHandler.createVerification(dataToSave);
                } else {
                 
                    await verificationDbHandler.updateVerificationByQuery(
                        { user_phone_number },
                        { otp: otpCode }
                    );
                }

                await send_otp(user_phone_number, otpCode, country_code);

                return res.status(200).json({
                    status: true,
                    message: "OTP sent successfully",
                    results: null,
                });
            }

            // ✅ 2. VERIFY OTP FLOW
            const matchedOtp = await verificationDbHandler.getVerificationDetailsByQuery({ user_phone_number, otp });

            if (!matchedOtp || matchedOtp.length === 0) {
                return res.status(200).json({
                    status: false,
                    message: "OTP not matched!",
                    results: null,
                });
            }

            // ✅ 3. Check if user exists
    const Inactiveuser = await userDbHandler.getUserDetailsByQuery({ 
                user_phone_number,
                activestatus:false,
                deletestatus: false
             });
    if (Inactiveuser.length > 0) {
      responseData.msg = "You Can't login.. Your Profile is InActive by Admin.";
      return responseHelper.error(res, responseData);
    }

      const deleteuser = await userDbHandler.getUserDetailsByQuery({ 
                user_phone_number,
                deletestatus: true
             });
    if (deleteuser.length > 0) {
      responseData.msg = "You Can't login.. Your Profile is Deleted by Admin.";
      return responseHelper.error(res, responseData);
    }

            const user = await userDbHandler.getUserDetailsByQuery({ 
                user_phone_number,
                deletestatus: false
             });
            const userInfo = user[0];

            if (!userInfo) {
                // ➕ Create new user
                const Created_date = get_current_date();
                const refer_code = refer_code_string() + refer_code_user_phone_number();

                const newUser = {
                    user_phone_number,
                    user_email: "",
                    refer_code,
                    Created_date,
                    deviceType,
                    deviceID,
                    deviceToken
                };

                const createdUser = await userDbHandler.createUser(newUser);
// ----------------------------------------------------------------------------
          let tokenData = {
                    sub: createdUser._id,
                    user_email: createdUser.user_email
                };
             
                  let token = _generateUserToken(tokenData);
                 
//----------------------------------------------------------------
                // const token = jwt.sign({ user_id: createdUser._id, is_token_valide: 1 }, 'test');
          
                let getProfile = await userDbHandler.getUserDetailsById(createdUser._id);
                return res.status(200).json({
                    status: true,
                    message: "Login Successfully",
                    token,
                    results: getProfile,
                });

            } else {
                // 🔄 Existing user- Update
                await userDbHandler.updateUserDetailsById(userInfo._id, {
                    deviceType,
                    deviceID,
                    deviceToken
                });

          let tokenData = {
                    sub: userInfo._id,
                    user_email: userInfo.user_email
                };
            
                  let token = _generateUserToken(tokenData);

                // const token = jwt.sign({ user_id: userInfo._id, is_token_valide: 1 }, 'test');

            
                 let getProfile = await userDbHandler.getUserDetailsById(userInfo._id);
                return res.status(200).json({
                    status: true,
                    message: "Login Successfully",
                    token,
                    results: getProfile,
                });
            }

        } catch (err) {
            console.error("Login Error:", err);
            return res.status(500).json({
                status: false,
                message: "Something went wrong!",
                results: null,
            });
        }
    },
    
  getProfile: async (req, res) => {
  let responseData = {};
  let id = req.params._id;

  try {
    let getProfile = await userDbHandler.getUserDetailsById(id);
    // Clean profile (invalid refs removed)
    const cleanProfile = validateProfile(getProfile);

    responseData.msg = "data fetched successfully.";
    responseData.data = cleanProfile;
    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error("failed to fetch data with error::", error);
    responseData.msg = "failed to fetch data";
    return responseHelper.error(res, responseData);
  }
},


    updateProfile: async (req, res) => {
    let responseData = {};
    let reqObj = req.body;
    let id = req.params._id;

    try {
        const user = await userDbHandler.getUserDetailsById(id);
        if (!user) {
            responseData.msg = "User not found";
            return responseHelper.error(res, responseData);
        }

        // Initialize empty update object
        let updatedData = {};

        // Top-level fields
        if (reqObj.first_name) updatedData.first_name = reqObj.first_name;
        if (reqObj.last_name) updatedData.last_name = reqObj.last_name;
        if (reqObj.user_email) updatedData.user_email = reqObj.user_email;
  if (req.file) {
            updatedData.profile_pic = `https://new.foujiadda.in/uploads/${req.file.filename}`;
        }

        // Address fields (nested)
        let addressFields = {};
        if (reqObj.city_id ) addressFields.city_id = reqObj.city_id;
        if (reqObj.country ) addressFields.country = reqObj.country;
        if (reqObj.street ) addressFields.street = reqObj.street;
        if (reqObj.state_id) addressFields.state_id = reqObj.state_id;
        if (reqObj.pin ) addressFields.pin = reqObj.pin;

        if (Object.keys(addressFields).length > 0) {
            updatedData.address = { ...user.address, ...addressFields };
        }

        // Perform update
        await userDbHandler.updateUserDetailsById(id, updatedData);

        const updatedProfile = await userDbHandler.getUserDetailsById(id);
        responseData.msg = "Profile updated successfully.";
        responseData.data = updatedProfile;
        return responseHelper.success(res, responseData);
    } catch (error) {
        log.error('Failed to update profile:', error);
        responseData.msg = "Failed to update profile.";
        return responseHelper.error(res, responseData);
    }
}

};
