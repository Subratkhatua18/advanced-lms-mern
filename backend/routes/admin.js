const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const { getUsers, deleteUser, getAnalytics } = require('../controllers/adminController');

router.use(authMiddleware, authorizeRoles('admin'));

router.get('/users', getUsers);
router.delete('/user/:id', deleteUser);
router.get('/analytics', getAnalytics);

module.exports = router;
