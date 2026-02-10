const mongoose = require('mongoose');

const Schema = mongoose.Schema;
 
const enquirySchema = new Schema({
  enquiry_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true,
   
  },
  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bikemasters',
    required: true,
  },
  variant_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BikeVariants'
  },
  name: {
    type: String,
    default: '',
    trim: true,
  },
    contact: {
    type: String,
    default: '',
    trim: true,
  },
    city_id: {
  type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Citys'
  },
  activestatus: {
    type: Boolean,
    default: true
  },
  deletestatus: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

module.exports = mongoose.model('Bikeenquiry', enquirySchema);

 