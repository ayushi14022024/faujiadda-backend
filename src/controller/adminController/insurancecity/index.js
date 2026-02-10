'use strict';
const logger = require('../../../services/logger');
const log = new logger('admininsurancecityController').getChildLogger();
const dbService = require('../../../services/db/services');
const responseHelper = require('../../../services/customResponse');
const { query } = require('express');
const { Query } = require('mongoose');
const insurancecityDbHandler = dbService.insurancecity;
const { ObjectId } = require("mongodb");


const isValidinsurancecityActiveDelete = (item) => {
  const isValidRef = (ref) => {
    // Null, undefined, string, or ObjectId → valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === "string" ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    // Otherwise populated object → must be active & not deleted
    return ref.deletestatus === false && ref.activestatus === true;
  };

  const isValidStateArray = (states) => {
    if (!Array.isArray(states)) return true;
    return states.every((s) => isValidRef(s));
  };

  const isValidCityArray = (cities) => {
    if (!Array.isArray(cities)) return true;
    for (const c of cities) {
      if (!isValidRef(c)) return false; // city itself
      if (c?.state_id && !isValidRef(c.state_id)) return false; // city’s state_id
    }
    return true;
  };

  // Extract
  const cities = item?.cities_id ?? [];

  // Final validation
  if (!isValidCityArray(cities)) return false;

  return true;
};

const isValidMyInactive = (item) => {
    if (item.deletestatus === false && item.activestatus === false) return true;
    return false
};

const isValidinsurancecityOnlyDelete = (item) =>{
  const isValidRef = (ref) => {
    // Null, undefined, string, or ObjectId → valid
    if (
      ref === null ||
      ref === undefined ||
      typeof ref === "string" ||
      ref instanceof ObjectId
    ) {
      return true;
    }
    // Otherwise populated object → must be active & not deleted
    return ref.deletestatus === false ;
  };

  const isValidStateArray = (states) => {
    if (!Array.isArray(states)) return true;
    return states.every((s) => isValidRef(s));
  };

  const isValidCityArray = (cities) => {
    if (!Array.isArray(cities)) return true;
    for (const c of cities) {
      if (!isValidRef(c)) return false; // city itself
      if (c?.state_id && !isValidRef(c.state_id)) return false; // city’s state_id
    }
    return true;
  };

  // Extract
  const cities = item?.cities_id ?? [];

  // Final validation
  if (!isValidCityArray(cities)) return false;

  return true;
};

function extractMatchedCityNames(existingRecords, requestedIds) {
  return existingRecords.flatMap(c =>
    c.cities_id
      .filter(ci => requestedIds.includes(ci._id.toString())) // ✅ sirf wahi jo request me bheje gaye the
      .map(ci => ci.city_name)
  );
}
module.exports = {
    get_all_admin_insurancecity: async (req, res) => {
        try {
             const { cities_id ,city_group_name} = req.query;
    const query = { deletestatus: false };
    if (cities_id) query.cities_id = cities_id;
    if (city_group_name) query.city_group_name = city_group_name;
  const rawList = await insurancecityDbHandler.getinsurancecityDetailsByQuery(query);
            const insurancecityList = rawList.filter(isValidinsurancecityActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: insurancecityList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },

    get_all_admin_active_insurancecity: async (req, res) => {
        try {
        
const { cities_id ,city_group_name} = req.query;
            const query = {
                deletestatus: false,
                activestatus: true
            }
              if (cities_id) query.cities_id = cities_id;
    if (city_group_name) query.city_group_name = city_group_name;

            const rawList = await insurancecityDbHandler.getinsurancecityDetailsByQuery(query);
            const insurancecityList = rawList.filter(isValidinsurancecityActiveDelete);

            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: insurancecityList
            });
        } catch (error) {
            log.error('Failed to fetch data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch data' });
        }
    },


    add_admin_insurancecity: async (req, res) => {
        try {
              let responseData = {};
            const { city_group_name ,cities_id} = req.body;
  const newinsurancecity = {city_group_name ,cities_id };
          const query = {
  deletestatus: false,
  city_group_name,
  // cities_id: { $in: cities_id } 
};
            const existing = await insurancecityDbHandler.getinsurancecityDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This City Group Name  already exists for inactive record.";
                return responseHelper.error(res, responseData);
            }
            const insurancecityActiveDeleteFiltered = existing.filter(isValidinsurancecityActiveDelete);
            if (insurancecityActiveDeleteFiltered.length > 0) {
                responseData.msg = "This  City Group Name  already exists.";
                return responseHelper.error(res, responseData);
            }
            const insurancecityDeleteFiltered = existing.filter(isValidinsurancecityOnlyDelete);
            if (insurancecityDeleteFiltered.length > 0) {
                responseData.msg = "This City Group Name already exists  for inactive reference record.";
                return responseHelper.error(res, responseData);
            }

          const cityquery = {
  deletestatus: false,
  cities_id: { $in: cities_id } 
};
            const cityexisting = await insurancecityDbHandler.getinsurancecityDetailsByQuery(cityquery);
          // inactive wali
const MyInactivecityfiltered = cityexisting.filter(isValidMyInactive);
if (MyInactivecityfiltered.length > 0) {
  const names = MyInactivecityfiltered.map(c => c.city_name).join(", ");
  responseData.msg = `These City Names already exist for inactive record: ${names}`;
  return responseHelper.error(res, responseData);
}

// active-delete wali
const cityActiveDeleteFiltered = cityexisting.filter(isValidinsurancecityActiveDelete);
if (cityActiveDeleteFiltered.length > 0) {
  const names = cityActiveDeleteFiltered.map(c => c.city_name).join(", ");
  responseData.msg = `These City Names already exist: ${names}`;
  return responseHelper.error(res, responseData);
}

// only-delete wali
const cityDeleteFiltered = cityexisting.filter(isValidinsurancecityOnlyDelete);
if (cityDeleteFiltered.length > 0) {
  const names = cityDeleteFiltered.map(c => c.city_name).join(", ");
  responseData.msg = `These City Names already exist for inactive reference record: ${names}`;
  return responseHelper.error(res, responseData);
}



          const createdinsurancecity = await insurancecityDbHandler.createinsurancecity(newinsurancecity);
            if (!createdinsurancecity) {
                return responseHelper.error(res, { msg: "Failed to create insurancecity." });
            }

            log.info('insurancecity created:', createdinsurancecity);
            return responseHelper.success(res, { msg: "Insurance City created successfully." });
        } catch (error) {
            log.error('Failed to create insurancecity with error:', error);
            return responseHelper.error(res, { msg: 'Failed to create insurancecity.' });
        }
    },

    update_admin_insurancecity: async (req, res) => {
        try {
              let responseData = {};
            const { _id, city_group_name, cities_id} = req.body;
            const updateinsurancecity = {city_group_name ,cities_id};

            const query = {
                deletestatus: false,
                city_group_name,
                  // cities_id: { $in: cities_id } , 
                _id: { $ne: _id }
            };
            
            const existing = await insurancecityDbHandler.getinsurancecityDetailsByQuery(query);
            const MyInactiveiltered = existing.filter(isValidMyInactive);
            if (MyInactiveiltered.length > 0) {
                responseData.msg = "This City Group Name already exists for inactive record.";
                return responseHelper.error(res, responseData);
            }
            const insurancecityActiveDeleteFiltered = existing.filter(isValidinsurancecityActiveDelete);

            if (insurancecityActiveDeleteFiltered.length > 0) {
                responseData.msg = "This City Group Name already exists.";
                return responseHelper.error(res, responseData);
            }

            const insurancecityDeleteFiltered = existing.filter(isValidinsurancecityOnlyDelete);
            if (insurancecityDeleteFiltered.length > 0) {
                responseData.msg = "This City Group Name already exists for inactive reference record.";
                return responseHelper.error(res, responseData);
            }


                      const cityquery = {
  deletestatus: false,
  cities_id: { $in: cities_id } ,
    _id: { $ne: _id }
};
            const cityexisting = await insurancecityDbHandler.getinsurancecityDetailsByQuery(cityquery);








// Inactive wali
const MyInactivecityfiltered = cityexisting.filter(isValidMyInactive);
if (MyInactivecityfiltered.length > 0) {
  const names = extractMatchedCityNames(MyInactivecityfiltered, cities_id).join(", ");
  responseData.msg = `These City Names already exist for inactive record: ${names}`;
  return responseHelper.error(res, responseData);
}

// Active-delete wali
const cityActiveDeleteFiltered = cityexisting.filter(isValidinsurancecityActiveDelete);
if (cityActiveDeleteFiltered.length > 0) {
  const names = extractMatchedCityNames(cityActiveDeleteFiltered, cities_id).join(", ");
  responseData.msg = `These City Names already exist: ${names}`;
  return responseHelper.error(res, responseData);
}

// Only-delete wali
const cityDeleteFiltered = cityexisting.filter(isValidinsurancecityOnlyDelete);
if (cityDeleteFiltered.length > 0) {
  const names = extractMatchedCityNames(cityDeleteFiltered, cities_id).join(", ");
  responseData.msg = `These City Names already exist for inactive reference record: ${names}`;
  return responseHelper.error(res, responseData);
}





            const updated = await insurancecityDbHandler.updateinsurancecityDetailsById(_id, updateinsurancecity);
            if (!updated) {
                return responseHelper.error(res, { msg: "Insurance City not found" });
            }

            log.info('insurancecity updated:', updated);
            return responseHelper.success(res, { msg: "Insurance City updated successfully." });
        } catch (error) {
            log.error('Failed to update insurancecity with error:', error);
            return responseHelper.error(res, { msg: 'Failed to update insurancecity.' });
        }
    },

    get_admin_single_insurancecity: async (req, res) => {
        try {
            const _id = req.params._id;
            const insurancecity = await insurancecityDbHandler.getinsurancecityDetailsById(_id);


            return responseHelper.success(res, {
                msg: "Data fetched successfully.",
                data: insurancecity
            });
        } catch (error) {
            log.error('Failed to fetch insurancecity data with error::', error);
            return responseHelper.error(res, { msg: 'Failed to fetch insurancecity data' });
        }
    },

    delete_insurancecity_Account: async (req, res) => {
        try {
            const id = req.params._id;
            const existing = await insurancecityDbHandler.getinsurancecityDetailsById(id);

            if (!existing) {
                return responseHelper.error(res, { msg: "Account does not exist." });
            }

            const deleted = await insurancecityDbHandler.updateinsurancecityDetailsById(id, { deletestatus: true });
            if (!deleted) {
                return responseHelper.error(res, { msg: "Error while deleting the insurancecity." });
            }

            return responseHelper.success(res, { msg: "Insurance City deleted successfully." });
        } catch (error) {
            log.error('Failed to delete insurancecity with error::', error);
            return responseHelper.error(res, { msg: 'Failed to delete insurancecity.' });
        }
    },
 multiple_delete_admin_insurancecity: async (req, res) => {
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
  
      const multipledelete = await insurancecityDbHandler.updateinsurancecityByQuery(deleteQuery, updateObj);
  
      if (!multipledelete || multipledelete.modifiedCount === 0) {
        responseData.msg = "No matching records found for deletion.";
        return responseHelper.error(res, responseData);
      }
  
      responseData.msg = "All Selected records deleted successfully.";
      responseData.data = multipledelete;
      return responseHelper.success(res, responseData);
    } catch (error) {
      log.error("Failed to delete insurancecity data with error:", error);
      return responseHelper.error(res, { msg: "Failed to delete data." });
    }
  },

    update_admin_active_inactive_insurancecity: async (req, res) => {
        try {
            const _id = req.body._id;
            const update = { activestatus: req.body.activestatus };

            const result = await insurancecityDbHandler.updateinsurancecityDetailsById(_id, update);
            if (!result) {
                return responseHelper.error(res, { msg: "Insurance City not found" });
            }

            log.info('insurancecity status updated:', result);
            return responseHelper.success(res, { msg: "Insurancecity status updated successfully." });
        } catch (error) {
            log.error('Failed to update insurancecity with error::', error);
            return responseHelper.error(res, { msg: 'Failed to update insurancecity' });
        }
    }
};
