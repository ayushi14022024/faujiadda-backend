

'use strict';
const logger = require('../../../services/logger');
const log = new logger('adminvehicleGalleryController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const vehicleGalleryDbHandler = dbService.VehicleGallery;
const { ObjectId } = require("mongodb");

const isValidGalleryActiveDelete = (item) => {
  const isValidRef = (ref) => {
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true; // ✅ Accept null, undefined, raw ID, or ObjectId
    }
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m.brand_id)) return false;
      if (!isValidRef(m.body_type_id)) return false;
    }
    return true;
  };

  const vehicle = item.vehicle_id ?? null;

  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle?.brand_id)) return false;
  if (!isValidRef(vehicle?.body_type_id)) return false;
  if (!isValidModelArray(vehicle?.similar_model)) return false;
  if (!isValidModelArray(vehicle?.compair_model)) return false;

  if (!isValidRef(item.brand_id)) return false;
  if (!isValidRef(item.image_type_id)) return false;

  return true;
};
const isValidMyInactive = (item) => {
  if (item.deletestatus === false && item.activestatus === false) return true;
return false
};
const isValidGalleryOnlyDelete = (item) => {
  const isValidRef = (ref) => {
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === 'string' ||
      ref instanceof ObjectId
    ) {
      return true; // ✅ Accept null, undefined, raw ID, or ObjectId
    }
    return ref.deletestatus === false;
  };

  const isValidModelArray = (models) => {
    if (!Array.isArray(models)) return true;
    for (const m of models) {
      if (!isValidRef(m)) return false;
      if (!isValidRef(m.brand_id)) return false;
      if (!isValidRef(m.body_type_id)) return false;
    }
    return true;
  };

  const vehicle = item.vehicle_id ?? null;

  if (!isValidRef(vehicle)) return false;
  if (!isValidRef(vehicle?.brand_id)) return false;
  if (!isValidRef(vehicle?.body_type_id)) return false;
  if (!isValidModelArray(vehicle?.similar_model)) return false;
  if (!isValidModelArray(vehicle?.compair_model)) return false;

  if (!isValidRef(item.brand_id)) return false;
  if (!isValidRef(item.image_type_id)) return false;

  return true;
};

module.exports = {

    add_admin_vehicleGallery: async (req, res) => {
        try {
            let responseData = {};
            const { vehicle_id,brand_id, image_type_id ,image_alt_text, image_prefix ,image_size} = req.body;
           let image_url = '';
          
            let image_path = '';
            // if (req.file && req.file.location) {
            //     image_url = req.file.location;

            // }
            if (req.file) {
                image_url = `https://new.foujiadda.in/uploads/${req.file.filename}`;
                   
                  image_path = image_url;
            }

  // ⬇️ Check for duplicate view
    const viewquery = {
      vehicle_id: vehicle_id, 
      image_type_id: image_type_id,
      deletestatus: false,
    };

     const existing = await vehicleGalleryDbHandler.getvehicleGalleryDetailsByQuery(viewquery);

             const MyInactiveiltered = existing.filter(isValidMyInactive);
                              if(MyInactiveiltered.length>0){
                                        responseData.msg = "This View already exists for inactive record.";
                                          return responseHelper.error(res, responseData);
                                        }
                                         const galleryActiveDeleteFiltered = existing.filter(isValidGalleryActiveDelete);
                                    
                                        if (galleryActiveDeleteFiltered.length > 0) {
                                          responseData.msg = "This View already exists";
                                          return responseHelper.error(res, responseData);
                                        }
                                    
                                      const galleryDeleteFiltered = existing.filter(isValidGalleryOnlyDelete);
                                      if (galleryDeleteFiltered.length > 0) {
                                          responseData.msg = "This View already exists  for inactive reference record.";
                                          return responseHelper.error(res, responseData);
                                        }
                                    


            const newvehicleGallery = {
                vehicle_id: vehicle_id,
                image_type_id: image_type_id
            }
            if (brand_id) {
        newvehicleGallery.brand_id = brand_id;
      }

         if (image_url) {
        newvehicleGallery.image_url = image_url;
      }
        if (image_size) {
        newvehicleGallery.image_size = image_size;
      }
        if (image_path) {
        newvehicleGallery.image_path = image_path;
      }
        if (image_alt_text) {
        newvehicleGallery.image_alt_text = image_alt_text;
      }
        if (image_prefix) {
        newvehicleGallery.image_prefix = image_prefix;
      }


const data = await vehicleGalleryDbHandler.createvehicleGallery(newvehicleGallery)
            if (!data) {
                responseData.msg = "Some error"
                return responseHelper.error(res, responseData);

            }
            log.info('vehicleGallery created in the database collection', data);
            responseData.msg = "vehicleGallery created Successfully.";
            return responseHelper.success(res, responseData);


        } catch (error) {
            log.error('failed to create vehicleGallery with error::', error);
            responseData.msg = 'failed to create vehicleGallery';
            return responseHelper.error(res, responseData);
        }
    },

get_admin_allvehicleGallery: async (req, res) => {
  try {
    let responseData = {};

    const { vehicle_id, brand_id, image_type_id } = req.query;
    const query = { deletestatus: false };

    if (vehicle_id) query.vehicle_id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;
    if (image_type_id) query.image_type_id = image_type_id;

    const vehicleGalleryRaw = await vehicleGalleryDbHandler.getvehicleGalleryDetailsByQuery(query);



    const vehicleGallery = vehicleGalleryRaw.filter(isValidGalleryActiveDelete);


    if (vehicleGallery.length === 0) {
      responseData.msg = "No matching vehicle gallery found.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data fetched successfully.";
    responseData.data = vehicleGallery;
    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error("Failed to fetch vehicle gallery data:", error);
    return responseHelper.error(res, { msg: "Failed to fetch vehicle gallery data." });
  }
}
,

get_admin_all_active_vehicleGallery: async (req, res) => {
  try {
    let responseData = {};

    const { vehicle_id, brand_id, image_type_id } = req.query;
    const query = {activestatus : true, deletestatus: false };

    if (vehicle_id) query.vehicle_id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;
    if (image_type_id) query.image_type_id = image_type_id;

    const vehicleGalleryRaw = await vehicleGalleryDbHandler.getvehicleGalleryDetailsByQuery(query);

  const vehicleGallery = vehicleGalleryRaw.filter(isValidGalleryActiveDelete);


    if (vehicleGallery.length === 0) {
      responseData.msg = "No matching vehicle gallery found.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data fetched successfully.";
    responseData.data = vehicleGallery;
    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error("Failed to fetch vehicle gallery data:", error);
    return responseHelper.error(res, { msg: "Failed to fetch vehicle gallery data." });
  }
}
,
    get_admin_single_vehicleGallery: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleGallery = await vehicleGalleryDbHandler.getvehicleGalleryDetailsById(_id);
            if (!vehicleGallery) {
                responseData.msg = "No Such vehicleGallery exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = vehicleGallery;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  vehicleGallery data with error::', error);
            responseData.msg = 'failed to fetch vehicleGallery data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_vehicleGallery: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const vehicleGallery = await vehicleGalleryDbHandler.updatevehicleGalleryDetailsById(_id, { deletestatus: true });
            if (!vehicleGallery) {
                responseData.msg = "No Such vehicleGallery exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = vehicleGallery;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  vehicleGallery data with error::', error);
            responseData.msg = 'failed to Delete vehicleGallery data'
            return responseHelper.error(res, responseData);
        }
    },
 multiple_delete_admin_vehiclegallery: async (req, res) => {
    try {
      let responseData = {};
      const _ids = req.body.ids;
  
   
      if (!Array.isArray(_ids) || _ids.length === 0) {
        responseData.msg = "Please provide an array of IDs in the 'ids' body param.";
        return responseHelper.error(res, responseData);
      }
  
      const deleteQuery = {
        _id: { $in: _ids },
      };
  
      const updateObj = {
        deletestatus: true,
      };
  
      const multipledelete = await vehicleGalleryDbHandler.updatevehicleGalleryByQuery(deleteQuery, updateObj);
  
      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }
  
      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete vehicle pricing data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },
    update_admin_vehicleGallery: async (req, res) => {
        try {
            log.info('Recieved request for add vehicleGallery:', req.body);
            let responseData = {};
            const _id = req.body._id
            const { vehicle_id, brand_id, image_type_id ,image_alt_text, image_prefix,image_size } = req.body;
          let image_url = '';
            let image_path = '';
            // if (req.file && req.file.location) {
            //     image_url = req.file.location;
            // }
            if (req.file) {
                image_url = `https://new.foujiadda.in/uploads/${req.file.filename}`;
                 image_path = image_url;
            }
          

 // ⬇️ Check for duplicate view
    const viewquery = {
      vehicle_id: vehicle_id, 
      image_type_id: image_type_id,
      deletestatus: false,
        _id: { $ne: _id }
    };

     const existing = await vehicleGalleryDbHandler.getvehicleGalleryDetailsByQuery(viewquery);

             const MyInactiveiltered = existing.filter(isValidMyInactive);
                              if(MyInactiveiltered.length>0){
                                        responseData.msg = "This View already exists for inactive record.";
                                          return responseHelper.error(res, responseData);
                                        }
                                         const galleryActiveDeleteFiltered = existing.filter(isValidGalleryActiveDelete);
                                    
                                        if (galleryActiveDeleteFiltered.length > 0) {
                                          responseData.msg = "This View already exists";
                                          return responseHelper.error(res, responseData);
                                        }
                                    
                                      const galleryDeleteFiltered = existing.filter(isValidGalleryOnlyDelete);
                                      if (galleryDeleteFiltered.length > 0) {
                                          responseData.msg = "This View already exists  for inactive reference record.";
                                          return responseHelper.error(res, responseData);
                                        }
                                    

            const updatevehicleGallery = {
                vehicle_id: vehicle_id,
                image_type_id: image_type_id,
               image_alt_text:image_alt_text,
             image_prefix:image_prefix
            }
         if (brand_id=='') {
              
    updatevehicleGallery.brand_id = null;
   }
     if (brand_id) {
        updatevehicleGallery.brand_id = brand_id;
   } 
     if (image_url) {
        updatevehicleGallery.image_url = image_url;
   } 
      if (image_size) {
        updatevehicleGallery.image_size = image_size;
      }
        if (image_path) {
        updatevehicleGallery.image_path = image_path;
      }
      //   if (image_alt_text) {
      //   updatevehicleGallery.image_alt_text = image_alt_text;
      // }
      //   if (image_prefix) {
      //   updatevehicleGallery.image_prefix = image_prefix;
      // }

 
            const data = await vehicleGalleryDbHandler.updatevehicleGalleryDetailsById(_id, updatevehicleGallery);
            if (!data) {
                responseData.msg = "vehicleGallery not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('vehicleGallery updated in the database collection', data);
            responseData.msg = "vehicleGallery updated Successfully.";
            return responseHelper.success(res, responseData);


        } catch (error) {
            log.error('failed to update vehicleGallery with error::', error);
            responseData.msg = 'failed to update vehicleGallery';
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
          
                const data = await vehicleGalleryDbHandler.updatevehicleGalleryDetailsById(_id, updateactive);
                if (!data) {
                  responseData.msg = "vehicleGallery not Exist"
                  return responseHelper.error(res, responseData);
                }
                log.info('vehicleGallery updated in the database collection', data);
                responseData.msg = "vehicleGallery updated Successfully.";
                return responseHelper.success(res, responseData);
              } catch (error) {
                log.error('failed to update vehicleGallery with error::', error);
                responseData.msg = 'failed to update vehicleGallery';
                return responseHelper.error(res, responseData);
              }
            }
};