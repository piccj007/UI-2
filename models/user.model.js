// User model

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, default: 'user' },
});

userSchema.methods.comparePassword = function(password) {
  return this.password === password; // In real, use bcrypt
};

module.exports = mongoose.model('User', userSchema);