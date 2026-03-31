import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { AppContext } from '../context/AppContext';
import { createTicket } from '../services/api';

export default function BookingConfirmScreen({ navigation }) {
  const { activeRoute, activeJourney, user, setActiveTicket } = useContext(AppContext);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const ticket = await createTicket(activeRoute.id, user.userId);
      setActiveTicket(ticket);
      // Navigate to Ticket Screen
      navigation.replace('Ticket');
    } catch (error) {
      console.error('Error booking ticket:', error);
      Alert.alert('Booking Failed', 'Could not create ticket. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (!activeRoute || !activeJourney) {
    return <Text>Missing routing information</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Review & Confirm</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Journey Summary</Text>
        <Text style={styles.text}>From: {activeRoute.source}</Text>
        <Text style={styles.text}>To: {activeRoute.destination}</Text>
        <Text style={styles.text}>Mode: Multi-Modal</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.sectionTitle}>Fare Estimate</Text>
        <Text style={styles.fareText}>₹ {activeJourney.totalCost}</Text>
      </View>

      <TouchableOpacity 
        style={styles.payButton} 
        onPress={handleConfirm}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.payButtonText}>Pay & Generate Ticket</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333'
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#555'
  },
  text: {
    fontSize: 16,
    color: '#444',
    marginBottom: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 15,
  },
  fareText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007bff',
  },
  payButton: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
