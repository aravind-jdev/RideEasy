const routesData = require('../data/routes.json');

const getRoutes = (req, res) => {
  const { source, destination } = req.body;
  
  // Minimal filter logic or just returning all mock routes for now
  res.json({ routes: routesData });
};

module.exports = {
  getRoutes,
};
