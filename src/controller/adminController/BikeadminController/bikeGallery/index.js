

'use strict';
const logger = require('../../../../services/logger');
const log = new logger('adminBikeGalleryController').getChildLogger();
const dbService = require('../../../../services/db/services');
const responseHelper = require('../../../../services/customResponse');
const BikeGalleryDbHandler = dbService.BikeGallery;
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

  const Bike = item.vehicle_id ?? null;

  if (!isValidRef(Bike)) return false;
  if (!isValidRef(Bike?.brand_id)) return false;
  if (!isValidRef(Bike?.body_type_id)) return false;
  if (!isValidModelArray(Bike?.similar_model)) return false;
  if (!isValidModelArray(Bike?.compair_model)) return false;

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

  const Bike = item.vehicle_id ?? null;

  if (!isValidRef(Bike)) return false;
  if (!isValidRef(Bike?.brand_id)) return false;
  if (!isValidRef(Bike?.body_type_id)) return false;
  if (!isValidModelArray(Bike?.similar_model)) return false;
  if (!isValidModelArray(Bike?.compair_model)) return false;

  if (!isValidRef(item.brand_id)) return false;
  if (!isValidRef(item.image_type_id)) return false;

  return true;
};

module.exports = {

    add_admin_BikeGallery: async (req, res) => {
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

     const existing = await BikeGalleryDbHandler.getBikeGalleryDetailsByQuery(viewquery);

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
                                    


            const newBikeGallery = {
                vehicle_id: vehicle_id,
                image_type_id: image_type_id
            }
            if (brand_id) {
        newBikeGallery.brand_id = brand_id;
      }

         if (image_url) {
        newBikeGallery.image_url = image_url;
      }
        if (image_size) {
        newBikeGallery.image_size = image_size;
      }
        if (image_path) {
        newBikeGallery.image_path = image_path;
      }
        if (image_alt_text) {
        newBikeGallery.image_alt_text = image_alt_text;
      }
        if (image_prefix) {
        newBikeGallery.image_prefix = image_prefix;
      }


const data = await BikeGalleryDbHandler.createBikeGallery(newBikeGallery)
            if (!data) {
                responseData.msg = "Some error"
                return responseHelper.error(res, responseData);

            }
            log.info('BikeGallery created in the database collection', data);
            responseData.msg = "BikeGallery created Successfully.";
            return responseHelper.success(res, responseData);


        } catch (error) {
            log.error('failed to create BikeGallery with error::', error);
            responseData.msg = 'failed to create BikeGallery';
            return responseHelper.error(res, responseData);
        }
    },

get_admin_allBikeGallery: async (req, res) => {
  try {
    let responseData = {};

    const { vehicle_id, brand_id, image_type_id } = req.query;
    const query = { deletestatus: false };

    if (vehicle_id) query.vehicle_id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;
    if (image_type_id) query.image_type_id = image_type_id;

    const BikeGalleryRaw = await BikeGalleryDbHandler.getBikeGalleryDetailsByQuery(query);



    const BikeGallery = BikeGalleryRaw.filter(isValidGalleryActiveDelete);


    if (BikeGallery.length === 0) {
      responseData.msg = "No matching Bike gallery found.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data fetched successfully.";
    responseData.data = BikeGallery;
    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error("Failed to fetch Bike gallery data:", error);
    return responseHelper.error(res, { msg: "Failed to fetch Bike gallery data." });
  }
}
,

get_admin_all_active_BikeGallery: async (req, res) => {
  try {
    let responseData = {};

    const { vehicle_id, brand_id, image_type_id } = req.query;
    const query = {activestatus : true, deletestatus: false };

    if (vehicle_id) query.vehicle_id = vehicle_id;
    if (brand_id) query.brand_id = brand_id;
    if (image_type_id) query.image_type_id = image_type_id;

    const BikeGalleryRaw = await BikeGalleryDbHandler.getBikeGalleryDetailsByQuery(query);

  const BikeGallery = BikeGalleryRaw.filter(isValidGalleryActiveDelete);


    if (BikeGallery.length === 0) {
      responseData.msg = "No matching Bike gallery found.";
      return responseHelper.error(res, responseData);
    }

    responseData.msg = "Data fetched successfully.";
    responseData.data = BikeGallery;
    return responseHelper.success(res, responseData);
  } catch (error) {
    log.error("Failed to fetch Bike gallery data:", error);
    return responseHelper.error(res, { msg: "Failed to fetch Bike gallery data." });
  }
}
,
    get_admin_single_BikeGallery: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const BikeGallery = await BikeGalleryDbHandler.getBikeGalleryDetailsById(_id);
            if (!BikeGallery) {
                responseData.msg = "No Such BikeGallery exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Fetched Successfully.";
            responseData.data = BikeGallery;
            return responseHelper.success(res, responseData);
        } catch (error) {
            log.error('failed to fetch  BikeGallery data with error::', error);
            responseData.msg = 'failed to fetch BikeGallery data'
            return responseHelper.error(res, responseData);
        }
    },

    delete_admin_BikeGallery: async (req, res) => {
        try {
            let responseData = {};
            const _id = req.params._id;
            const BikeGallery = await BikeGalleryDbHandler.updateBikeGalleryDetailsById(_id, { deletestatus: true });
            if (!BikeGallery) {
                responseData.msg = "No Such BikeGallery exists"
                return responseHelper.error(res, responseData);
            }
            responseData.msg = "Data Deleted Successfully.";
            responseData.data = BikeGallery;
            return responseHelper.success(res, responseData);



        } catch (error) {
            log.error('failed to Deleted  BikeGallery data with error::', error);
            responseData.msg = 'failed to Delete BikeGallery data'
            return responseHelper.error(res, responseData);
        }
    },
 multiple_delete_admin_Bikegallery: async (req, res) => {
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
  
      const multipledelete = await BikeGalleryDbHandler.updateBikeGalleryByQuery(deleteQuery, updateObj);
  
      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }
  
      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete Bike pricing data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },
    update_admin_BikeGallery: async (req, res) => {
        try {
            log.info('Recieved request for add BikeGallery:', req.body);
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

     const existing = await BikeGalleryDbHandler.getBikeGalleryDetailsByQuery(viewquery);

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
                                    

            const updateBikeGallery = {
                vehicle_id: vehicle_id,
                image_type_id: image_type_id,
               image_alt_text:image_alt_text,
             image_prefix:image_prefix
            }
         if (brand_id=='') {
              
    updateBikeGallery.brand_id = null;
   }
     if (brand_id) {
        updateBikeGallery.brand_id = brand_id;
   } 
     if (image_url) {
        updateBikeGallery.image_url = image_url;
   } 
      if (image_size) {
        updateBikeGallery.image_size = image_size;
      }
        if (image_path) {
        updateBikeGallery.image_path = image_path;
      }
      //   if (image_alt_text) {
      //   updateBikeGallery.image_alt_text = image_alt_text;
      // }
      //   if (image_prefix) {
      //   updateBikeGallery.image_prefix = image_prefix;
      // }

 
            const data = await BikeGalleryDbHandler.updateBikeGalleryDetailsById(_id, updateBikeGallery);
            if (!data) {
                responseData.msg = "BikeGallery not Exist"
                return responseHelper.error(res, responseData);
            }
            log.info('BikeGallery updated in the database collection', data);
            responseData.msg = "BikeGallery updated Successfully.";
            return responseHelper.success(res, responseData);


        } catch (error) {
            log.error('failed to update BikeGallery with error::', error);
            responseData.msg = 'failed to update BikeGallery';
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
          
                const data = await BikeGalleryDbHandler.updateBikeGalleryDetailsById(_id, updateactive);
                if (!data) {
                  responseData.msg = "BikeGallery not Exist"
                  return responseHelper.error(res, responseData);
                }
                log.info('BikeGallery updated in the database collection', data);
                responseData.msg = "BikeGallery updated Successfully.";
                return responseHelper.success(res, responseData);
              } catch (error) {
                log.error('failed to update BikeGallery with error::', error);
                responseData.msg = 'failed to update BikeGallery';
                return responseHelper.error(res, responseData);
              }
            }
};