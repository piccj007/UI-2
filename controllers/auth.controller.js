// Controller for auth routes

const jwt = require('jsonwebtoken');

const User = require('../models/user.model');

exports.showLogin = (req, res) => {
  res.render('auth/login');
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || user.password !== password) { // In real, use bcrypt
    return res.render('auth/login', { error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
  res.cookie('token', token, { httpOnly: true });
  res.redirect('/dashboard');
};

exports.showRegister = (req, res) => {
  res.render('auth/register');
};

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const user = new User({ name, email, password });
  await user.save();
  res.redirect('/login');
};

exports.logout = (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
};