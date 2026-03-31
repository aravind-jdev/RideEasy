import { Platform } from 'react-native';

// Use 10.0.2.2 for Android Emulator, 127.0.0.1/localhost for iOS Simulator
// Change this to your local IP address if running on a physical device, e.g., 'http://192.168.1.x:5000'
const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:5000' : 'http://localhost:5000';

export const fetchRoutes = async (source, destination) => {
  const res = await fetch(`${BASE_URL}/routes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ source, destination })
  });
  const data = await res.json();
  return data.routes;
};

export const fetchJourney = async (routeId) => {
  const res = await fetch(`${BASE_URL}/journey/${routeId}`);
  return await res.json();
};

export const createTicket = async (routeId, userId) => {
  const res = await fetch(`${BASE_URL}/ticket/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ routeId, userId })
  });
  return await res.json();
};

export const fetchProfile = async (userId) => {
  const res = await fetch(`${BASE_URL}/user/profile/${userId}`);
  return await res.json();
};

export const updateProfile = async (userId, updateData) => {
  const res = await fetch(`${BASE_URL}/user/profile/${userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData)
  });
  return await res.json();
};

export const fetchUserTickets = async (userId) => {
  const res = await fetch(`${BASE_URL}/ticket/user/${userId}`);
  return await res.json();
};
