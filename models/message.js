// const mongoose = require('mongoose');

// const messageSchema = new mongoose.Schema({
//   sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   text: { type: String, required: true },
//   read: { type: Boolean, default: false }
// }, { timestamps: true });

// module.exports = mongoose.model('Message', messageSchema);
//added

// models/message.js
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  senderId: String,     // tenant id
  receiverId: String,   // owner id
  propertyId: String,
  message: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Message", messageSchema);