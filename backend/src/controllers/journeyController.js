const journeysData = require('../data/journeys.json');
const routesData = require('../data/routes.json');

const getJourney = (req, res) => {
  const { routeId } = req.params;
  
  const steps = journeysData[routeId];
  const routeInfo = routesData.find(r => r.id === routeId);

  if (!steps || !routeInfo) {
    return res.status(404).json({ message: 'Journey not found' });
  }

  res.json({
    routeId,
    steps,
    totalTime: routeInfo.time,
    totalCost: routeInfo.cost
  });
};

module.exports = {
  getJourney,
};
