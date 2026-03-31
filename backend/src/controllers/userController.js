const fs = require('fs');
const path = require('path');
const usersData = require('../data/users.json');

const USERS_FILE = path.join(__dirname, '../data/users.json');

const getProfile = (req, res) => {
  const { userId } = req.params;
  const user = usersData[userId];
  
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({ user });
};

const updateProfile = (req, res) => {
  const { userId } = req.params;
  const updateData = req.body;

  if (!usersData[userId]) {
    return res.status(404).json({ message: 'User not found' });
  }

  usersData[userId] = {
    ...usersData[userId],
    ...updateData
  };

  // Save to file for mock persistence
  fs.writeFileSync(USERS_FILE, JSON.stringify(usersData, null, 2));

  res.json({ message: 'Profile updated successfully', user: usersData[userId] });
};

module.exports = {
  getProfile,
  updateProfile,
};
