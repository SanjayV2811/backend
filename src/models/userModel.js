const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
  fullname: { type: String, required: false, minlength: 3,trim: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  cart: { type: Array, default: [] },
  isAdmin: { type: Boolean, default: false },
  orders: { type: Array, default: [] },
  contact: { type: Number, default: null },
  picture: { type: String, default: null },

  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
