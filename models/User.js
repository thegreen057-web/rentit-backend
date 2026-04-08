const mongoose = require("mongoose");
// UserSchema.index({ email: 1, role: 1 }, { unique: true });
const userSchema = new mongoose.Schema(
  
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true, // 🔥 one email = one account
    },

    password: {
      type: String,
      required: true,
    },
    phone: {
  type: String,
  required: true,
  match: /^[0-9]{10}$/
},

    role: {
      type: String,
      enum: ["owner", "tenant"], // 🔥 only these two allowed
      
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);