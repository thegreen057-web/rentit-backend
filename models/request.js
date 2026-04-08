const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  tenant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Property",
    required: true
  },

  message: { type: String, required: true },
  moveInDate: { type: Date, required: true },

  rentalDuration: { type: String, required: true },
  numberOfOccupants: { type: Number, required: true },
  contactPhone: { type: String, required: true },

  employmentStatus: { type: String },
  monthlyIncome: { type: Number },

  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending"
  },

  seenByOwner: { type: Boolean, default: false },
  seenByTenant: { type: Boolean, default: true }

}, { timestamps: true });

module.exports = mongoose.model("Request", requestSchema);