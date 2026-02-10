
require('dotenv').config()

/*************************
 * ENVIRONMENT VARIABLES 
 **************************/
module.exports = {

   databaseUrl:'', // local

    BaseUrl: 'https://new.foujiadda.in',
    jwtTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    adminJwtTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    emailTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    mobileTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    passwordResetTokenInfo: {
        secretKey: '',
        issuer: '',
        audience: '',
        algorithm: '',
        expiresIn: ''
    },
    emailServiceInfo: {
        senderEmail: '',
        senderPassword: '',
        service: ''
    },

   
    bcrypt: {
        saltValue: 8
    },
    crypto: {
        secretKey: ''
    },
    aws: {
        accessKeyId: '',
        secretAccessKey: '',
        region: '',
        s3Bucket: '',
        s3AvatarBucket: ''
    },
    socialLogin: {
        google_client_id: '',
        facebook_client_id: '',
        facebook_client_secret: ''
    },
   
    upload_path: 'public/uploads',
    /**
     * Payumoney setup
     * */
};