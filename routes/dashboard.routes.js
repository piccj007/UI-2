// /dashboard/* — authMiddleware applied here

const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const dashboardController = require('../controllers/dashboard.controller');

router.use(authMiddleware);

router.get('/', dashboardController.index);

router.get('/profile', dashboardController.profile);

router.get('/settings', dashboardController.settings);

module.exports = router;