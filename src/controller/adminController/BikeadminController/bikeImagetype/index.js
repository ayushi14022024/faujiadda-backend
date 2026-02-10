
'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeimagetypeController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const imagetypeDbHandler = dbService.BikeImageType;
const isValidMyInactive = (item) => {
if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isConflict = (item) => {
if (item.deletestatus === false && item.activestatus === true) return true;
return false
};
module.exports = {

    add_admin_imagetype: async (req, res) => {
        try {
            let responseData = {};
            const { image_type_name ,order} = req.body;



              const orderquery = {
                order:order,
                deletestatus:false,
            }
            const ordergetdata = await imagetypeDbHandler.getimagetypeDetailsByQuery(orderquery)
               const conflicts = ordergetdata.filter(isConflict);
                       const Inactiveconflicts = ordergetdata.filter(isValidMyInactive); 
                      if (conflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Order already exists." });
                                  }
                                  if (Inactiveconflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Order already exists for inactive recore." });
                                  }


              const namequery = {
                image_type_name:image_type_name,
                deletestatus:false,
            }
            const getnamedata = await imagetypeDbHandler.getimagetypeDetailsByQuery(namequery)
     
               const nameconflicts = getnamedata.filter(isConflict);
                       const nameInactiveconflicts = getnamedata.filter(isValidMyInactive); 
                      if (nameconflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Image Type name already exists." });
                                  }
                                  if (nameInactiveconflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Image Type name already exists for inactive recore." });
                                  }



            const newimagetype = {
                image_type_name: image_type_name,
                order:order
              
            }

                const data = await imagetypeDbHandler.createimagetype(newimagetype)
                if (!data) {
                    responseData.msg = "Some error"
                    return responseHelper.error(res, responseData);

                }
                log.info('imagetype created in the database collection', data);
                responseData.msg = "imagetype created Successfully.";
                return responseHelper.success(res, responseData);
            

        } catch (error) {
            log.error('failed to create imagetype with error::', error);
            responseData.msg = 'failed to create imagetype';
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_allimagetype: async (req, res) => {
        try {
            let responseData = {};
            const query = {deletestatus:false}
            const imagetype = await imagetypeDbHandler.getimagetypeDetailsByQuery(query)
            if (!imagetype) {
                responseData.msg = "No Such imagetype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = imagetype;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  imagetype data with error::', error);
            responseData.msg = 'failed to fetch imagetype data'
            return responseHelper.error(res, responseData);
        }
    },
 get_admin_all_active_imagetype: async (req, res) => {
        try {
            let responseData = {};
            const query = {activestatus : true,deletestatus:false}
            const imagetype = await imagetypeDbHandler.getimagetypeDetailsByQuery(query)
            if (!imagetype) {
                responseData.msg = "No Such imagetype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = imagetype;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  imagetype data with error::', error);
            responseData.msg = 'failed to fetch imagetype data'
            return responseHelper.error(res, responseData);
        }
    },

    get_admin_single_imagetype: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const imagetype = await imagetypeDbHandler.getimagetypeDetailsById(_id);
            if (!imagetype) {
                responseData.msg = "No Such imagetype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = imagetype;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  imagetype data with error::', error);
            responseData.msg = 'failed to fetch imagetype data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_imagetype: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
           
            const imagetype = await  imagetypeDbHandler.updateimagetypeDetailsById(_id, {deletestatus:true});
            if (!imagetype) {
                responseData.msg = "No Such imagetype exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = imagetype;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  imagetype data with error::', error);
            responseData.msg = 'failed to Delete imagetype data'
            return responseHelper.error(res, responseData);
        }
    },

    update_admin_imagetype: async (req, res) => {
        try {
            log.info('Recieved request for add imagetype:', req.body);
            let responseData = {};
            // const _id = req.params._id
            const { image_type_name ,_id ,order} = req.body;

   
              const orderquery = {
                order:order,
                deletestatus:false,
                    _id: { $ne: _id }
            }
            const ordergetdata = await imagetypeDbHandler.getimagetypeDetailsByQuery(orderquery)
               const conflicts = ordergetdata.filter(isConflict);
                       const Inactiveconflicts = ordergetdata.filter(isValidMyInactive); 
                      if (conflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Order already exists." });
                                  }
                                  if (Inactiveconflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Order already exists for inactive recore." });
                                  }


              const namequery = {
                image_type_name:image_type_name,
                deletestatus:false,
                    _id: { $ne: _id }
            }
            const getnamedata = await imagetypeDbHandler.getimagetypeDetailsByQuery(namequery)
     
               const nameconflicts = getnamedata.filter(isConflict);
                       const nameInactiveconflicts = getnamedata.filter(isValidMyInactive); 
                      if (nameconflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Image name already exists." });
                                  }
                                  if (nameInactiveconflicts.length > 0) {
                                      return responseHelper.error(res, { msg: "Image name already exists for inactive recore." });
                                  }

            const updateimagetype = {
                image_type_name: image_type_name,
                order:order
             
                
            }
      
    const data = await imagetypeDbHandler.updateimagetypeDetailsById(_id, updateimagetype);
            if (!data) {
                responseData.msg = "imagetype not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('imagetype updated in the database collection', data);
            responseData.msg = "imagetype updated Successfully.";
            return responseHelper.success(res, responseData);
          


        } catch (error) {
            log.error('failed to update imagetype with error::', error);
            responseData.msg = 'failed to update imagetype';
            return responseHelper.error(res, responseData);
        }
    },

      update_admin_active_inactive: async (req, res) => {
                  try {
              
                    let responseData = {};
                    const _id = req.body._id
              
                    const updateactive = {
                      activestatus: req.body.activestatus
                    }
              
                    const data = await imagetypeDbHandler.updateimagetypeDetailsById(_id, updateactive);
                    if (!data) {
                      responseData.msg = "imagetype not Exist"
                      return responseHelper.error(res, responseData);
                    }
                    log.info('imagetype updated in the database collection', data);
                    responseData.msg = "imagetype updated Successfully.";
                    return responseHelper.success(res, responseData);
                  } catch (error) {
                    log.error('failed to update imagetype with error::', error);
                    responseData.msg = 'failed to update imagetype';
                    return responseHelper.error(res, responseData);
                  }
                }
};