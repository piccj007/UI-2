// Checks role===admin, blocks non-admins from /admin/*

const adminMiddleware = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.redirect('/dashboard?error=access_denied');
  }
  next();
};

module.exports = adminMiddleware;