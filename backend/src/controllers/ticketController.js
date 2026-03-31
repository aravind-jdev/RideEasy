const fs = require('fs');
const path = require('path');
const ticketsData = require('../data/tickets.json');
const journeysData = require('../data/journeys.json');

const TICKETS_FILE = path.join(__dirname, '../data/tickets.json');

const createTicket = (req, res) => {
  const { routeId, userId } = req.body;
  
  const ticketId = `RE${Math.floor(100000 + Math.random() * 900000)}`;
  const validUntil = new Date(Date.now() + 90 * 60000).toISOString(); // +90 mins
  const steps = journeysData[routeId] || [];

  const newTicket = {
    ticketId,
    routeId,
    userId: userId || 'U123',
    qrData: ticketId,
    validUntil,
    steps,
    createdAt: new Date().toISOString()
  };

  ticketsData.push(newTicket);
  
  // Save to file for mock persistence
  fs.writeFileSync(TICKETS_FILE, JSON.stringify(ticketsData, null, 2));

  res.json(newTicket);
};

const validateTicket = (req, res) => {
  const { ticketId } = req.body;
  
  const ticket = ticketsData.find(t => t.ticketId === ticketId);
  
  if (!ticket) {
    return res.status(404).json({ status: 'INVALID', message: 'Ticket not found' });
  }
  
  if (new Date(ticket.validUntil) < new Date()) {
    return res.status(400).json({ status: 'INVALID', message: 'Ticket expired' });
  }

  res.json({ status: 'VALID', message: 'Access Granted', ticket });
};

const getUserTickets = (req, res) => {
  const { userId } = req.params;
  const userTickets = ticketsData.filter(t => t.userId === userId);
  res.json({ tickets: userTickets });
};

module.exports = {
  createTicket,
  validateTicket,
  getUserTickets,
};
