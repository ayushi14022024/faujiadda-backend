const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const likeUnlikeSchema = new Schema({
  likeunlike_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true
  },
  rating_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bikerating',
    required: true
  },
  reaction: {
    type: String,
    enum: ['like', 'unlike'],
    required: true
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

module.exports = mongoose.model('Bikelikeunlike', likeUnlikeSchema);

