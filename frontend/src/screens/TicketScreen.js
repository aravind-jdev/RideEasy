import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { AppContext } from '../context/AppContext';

export default function TicketScreen({ navigation }) {
  const { activeTicket } = useContext(AppContext);

  if (!activeTicket) {
    return <Text>No active ticket available.</Text>;
  }

  const handleValidateTest = () => {
    navigation.navigate('Validate', { ticketId: activeTicket.ticketId });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Unified Ticket</Text>

      <View style={styles.ticketCard}>
        <Text style={styles.ticketId}>ID: {activeTicket.ticketId}</Text>
        <Text style={styles.statusText}>🟢 Active</Text>
        
        <View style={styles.qrContainer}>
          <QRCode
            value={activeTicket.qrData}
            size={200}
            color="black"
            backgroundColor="white"
          />
        </View>

        <Text style={styles.validText}>Valid until:</Text>
        <Text style={styles.timeText}>{new Date(activeTicket.validUntil).toLocaleTimeString()}</Text>

        <TouchableOpacity style={styles.validateSimulateBtn} onPress={handleValidateTest}>
          <Text style={styles.validateSimulateText}>[Simulate Scan at Turnstile]</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.homeBtnText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    justifyContent: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  ticketCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '100%',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    marginBottom: 30,
  },
  ticketId: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  statusText: {
    color: '#28a745',
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 5,
  },
  qrContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#eee',
  },
  validText: {
    color: '#888',
    fontSize: 14,
  },
  timeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d9534f'
  },
  validateSimulateBtn: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#eef',
    borderRadius: 5,
  },
  validateSimulateText: {
    color: '#007bff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  homeBtn: {
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007bff',
    width: '100%',
    alignItems: 'center',
  },
  homeBtnText: {
    color: '#007bff',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
