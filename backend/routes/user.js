const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/auth');

router.use(verifyToken);

router.get('/dashboard', userController.getDashboard);
router.post('/progress', userController.updateProgress);
router.post('/logout', userController.logout);

module.exports = router;
