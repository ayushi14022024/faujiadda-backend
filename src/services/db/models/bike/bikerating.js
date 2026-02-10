const mongoose = require('mongoose');

const Schema = mongoose.Schema;
 
const ratingSchema = new Schema({
  rating_user_id: {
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
  rating: {
    type: Number,
    required: true,
  
  },
  title: {
    type: String,
    default: '',
  },
  comment: {
    type: String,
    default: '',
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

module.exports = mongoose.model('Bikerating', ratingSchema);

 