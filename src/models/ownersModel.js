const mongoose = require('mongoose');

const ownerSchema = new mongoose.Schema({
  fullname: { type: String, required: false, minlength: 3,trim: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  products: { type: Array, default: [] },
  picture: { type: String, default: null },
gstin : { type: String, required: false, unique: true },
  createdAt: { type: Date, default: Date.now },
});  

const Owner = mongoose.model('Owner', ownerSchema);
module.exports = Owner;