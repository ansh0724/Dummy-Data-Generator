const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: String,
  language: String,
  city: String,
  salary: Number
});
module.exports = mongoose.model('User', userSchema);