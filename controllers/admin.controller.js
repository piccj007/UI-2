// Controller for admin routes

const User = require('../models/user.model');

exports.index = (req, res) => {
  res.render('admin/index', { user: req.user });
};

exports.usersIndex = async (req, res) => {
  const users = await User.find();
  res.render('admin/users/index', { users, user: req.user });
};

exports.createUser = (req, res) => {
  res.render('admin/users/create', { user: req.user });
};

exports.storeUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  const user = new User({ name, email, password, role });
  await user.save();
  res.redirect('/admin/users');
};

exports.editUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render('admin/users/edit', { editUser: user, user: req.user });
};

exports.updateUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  await User.findByIdAndUpdate(req.params.id, { name, email, password, role });
  res.redirect('/admin/users');
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect('/admin/users');
};

exports.settings = (req, res) => {
  res.render('admin/settings', { user: req.user });
};