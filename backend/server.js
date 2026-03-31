const express = require('express');
const cors = require('cors');

// Routes imports
const routeRoutes = require('./src/routes/routeRoutes');
const journeyRoutes = require('./src/routes/journeyRoutes');
const ticketRoutes = require('./src/routes/ticketRoutes');
const userRoutes = require('./src/routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main Routes
app.use('/routes', routeRoutes);
app.use('/journey', journeyRoutes);
app.use('/ticket', ticketRoutes);
app.use('/user', userRoutes);

// Base route for health check
app.get('/', (req, res) => {
  res.json({ status: 'active', message: 'RideEasy Backend API running 🚀' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
