const express = require('express');
const { getProfile, updateProfile } = require('../controllers/userController');

const router = express.Router();

router.get('/profile/:userId', getProfile);
router.put('/profile/:userId', updateProfile);

module.exports = router;
