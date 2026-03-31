const express = require('express');
const { getRoutes } = require('../controllers/routeController');

const router = express.Router();

router.post('/', getRoutes);

module.exports = router;
