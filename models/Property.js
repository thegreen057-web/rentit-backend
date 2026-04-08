const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String, required: true },
  rent: { type: Number, required: true },

  bedrooms: Number,
  bathrooms: Number,
  amenities: [String],
  images: [String],

  available: {
    type: Boolean,
    default: true
  },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  interestedTenants: [
  {
    tenantId: { type: String },
    name: { type: String },
    phone: { type: String },
     offerPrice: Number,
      status: {
    type: String,
    default: "Pending"
  }
  }
]

}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);
