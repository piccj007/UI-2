// /admin/* — authMiddleware + adminMiddleware applied here

const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const adminMiddleware = require('../middleware/adminMiddleware');

const adminController = require('../controllers/admin.controller');

router.use(authMiddleware);

router.use(adminMiddleware);

router.get('/', adminController.index);

router.get('/users', adminController.usersIndex);

router.get('/users/create', adminController.createUser);

router.post('/users', adminController.storeUser);

router.get('/users/:id/edit', adminController.editUser);

router.put('/users/:id', adminController.updateUser);

router.delete('/users/:id', adminController.deleteUser);

router.get('/settings', adminController.settings);

module.exports = router;