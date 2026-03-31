const express = require('express');
const { createTicket, validateTicket, getUserTickets } = require('../controllers/ticketController');

const router = express.Router();

router.post('/create', createTicket);
router.post('/validate', validateTicket);
router.get('/user/:userId', getUserTickets); // Fetch tickets for a user

module.exports = router;
