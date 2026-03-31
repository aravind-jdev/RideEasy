import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import RouteResultsScreen from '../screens/RouteResultsScreen';
import JourneyDetailsScreen from '../screens/JourneyDetailsScreen';
import BookingConfirmScreen from '../screens/BookingConfirmScreen';
import TicketScreen from '../screens/TicketScreen';
import ValidateScreen from '../screens/ValidateScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'RideEasy' }} />
      <Stack.Screen name="RouteResults" component={RouteResultsScreen} options={{ title: 'Select Route' }} />
      <Stack.Screen name="JourneyDetails" component={JourneyDetailsScreen} options={{ title: 'Journey Breakdown' }} />
      <Stack.Screen name="BookingConfirm" component={BookingConfirmScreen} options={{ title: 'Confirm Booking' }} />
      <Stack.Screen name="Ticket" component={TicketScreen} options={{ title: 'Your Digital Ticket', headerBackVisible: false }} />
      <Stack.Screen name="Validate" component={ValidateScreen} options={{ title: 'Validate Ticket' }} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'My Profile' }} />
    </Stack.Navigator>
  );
}
