// Root router, mounts all sub-routes

const express = require('express');

const router = express.Router();

const authRoutes = require('./auth.routes');

const dashboardRoutes = require('./dashboard.routes');

const adminRoutes = require('./admin.routes');

router.use('/auth', authRoutes);

router.use('/dashboard', dashboardRoutes);

router.use('/admin', adminRoutes);

module.exports = router;