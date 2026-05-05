// Controller for dashboard routes

exports.index = (req, res) => {
  res.render('dashboard/index', { user: req.user });
};

exports.profile = (req, res) => {
  res.render('dashboard/profile', { user: req.user });
};

exports.settings = (req, res) => {
  res.render('dashboard/settings', { user: req.user });
};