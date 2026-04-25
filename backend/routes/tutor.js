const express = require('express');
const router = express.Router();
const tutorController = require('../controllers/tutorController');

// Routes mapped to controllers
router.post('/onboard', tutorController.onboard);
router.post('/learn', tutorController.learn);
router.post('/evaluate', tutorController.evaluate);
router.post('/quiz', tutorController.quiz);

module.exports = router;
