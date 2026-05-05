// Validates token/session, blocks unauthenticated users

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.redirect('/login');
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    // Try refresh if possible, but for simplicity, redirect
    res.redirect('/login?error=session_expired');
  }
};

module.exports = authMiddleware;