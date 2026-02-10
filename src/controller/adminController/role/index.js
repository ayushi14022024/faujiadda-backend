
'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminroleController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const roleDbHandler = dbService.Role;

module.exports = {

    add_admin_role: async (req, res) => {
        try {
            let responseData = {};
            const { role_name, role_designation } = req.body;
            const newrole = {
                role_name: role_name,
                role_designation: role_designation,
               
            }

            const query = {
                role_name:role_name,
                deletestatus:false
            }
            const getdata = await roleDbHandler.getroleDetailsByQuery(query)
            if (getdata.length === 0) {
                const data = await roleDbHandler.createrole(newrole)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('role created in the database collection', data);
                responseData.msg = "role created Successfully.";
                return responseHelper.success(res, responseData);
            }

            responseData.msg = "Role name already exist."
            return responseHelper.error(res, responseData);



        } catch (error) {
            log.error('failed to create role with error::', error);
            responseData.msg = 'failed to create role';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_allrole: async (req, res) => {
        try {
            let responseData = {};
            const query = {deletestatus:false}
            const role = await roleDbHandler.getroleDetailsByQuery(query)
            if (!role) {
                responseData.msg = "No Such role exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = role;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  role data with error::', error);
            responseData.msg = 'failed to fetch role data'
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_single_role: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const role = await roleDbHandler.getroleDetailsById(_id);
            if (!role) {
                responseData.msg = "No Such role exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = role;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  role data with error::', error);
            responseData.msg = 'failed to fetch role data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_role: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const role = await  roleDbHandler.updateroleDetailsById(_id, {deletestatus:true});
            if (!role) {
                responseData.msg = "No Such role exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = role;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  role data with error::', error);
            responseData.msg = 'failed to Delete role data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_role: async (req, res) => {
        try {
            log.info('Recieved request for add role:', req.body);
            let responseData = {};
            const _id = req.body._id
            const { role_name, role_designation } = req.body;
            const updaterole = {
                role_name: role_name,
                role_designation: role_designation,
               
            }
      
            const data = await roleDbHandler.updateroleDetailsById(_id, updaterole);
            if (!data) {
                responseData.msg = "role not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('role updated in the database collection', data);
            responseData.msg = "role updated Successfully.";
            return responseHelper.success(res, responseData);


        } catch (error) {
            log.error('failed to update role with error::', error);
            responseData.msg = 'failed to update role';
            return responseHelper.error(res, responseData);
        }
    }
};