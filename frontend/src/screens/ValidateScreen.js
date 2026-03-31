import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { BASE_URL } from '../services/api'; // Wait, BASE_URL is not exported, let me redefine or use fetch directly.

import { Platform } from 'react-native';

const BASE_URL_LOCAL = Platform.OS === 'android' ? 'http://10.0.2.2:5000' : 'http://localhost:5000';

export default function ValidateScreen({ route, navigation }) {
  const { ticketId } = route.params;
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const validate = async () => {
      try {
        const res = await fetch(`${BASE_URL_LOCAL}/ticket/validate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ticketId })
        });
        const data = await res.json();
        setResult(data);
      } catch (err) {
        setResult({ status: 'ERROR', message: 'Connection Error' });
      } finally {
        setLoading(false);
      }
    };
    
    validate();
  }, [ticketId]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.text}>Scanning Ticket...</Text>
      </View>
    );
  }

  const isValid = result?.status === 'VALID';

  return (
    <View style={styles.container}>
      <View style={[styles.statusBox, isValid ? styles.validBox : styles.invalidBox]}>
        <Text style={styles.icon}>{isValid ? '✅' : '❌'}</Text>
        <Text style={styles.statusText}>{isValid ? 'ACCESS GRANTED' : 'INVALID TICKET'}</Text>
        <Text style={styles.messageText}>{result?.message || 'Error checking ticket'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  text: {
    marginTop: 20,
    fontSize: 18,
    color: '#666',
  },
  statusBox: {
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    borderWidth: 2,
  },
  validBox: {
    borderColor: '#4caf50',
    backgroundColor: '#e8f5e9',
  },
  invalidBox: {
    borderColor: '#f44336',
    backgroundColor: '#ffebee',
  },
  icon: {
    fontSize: 60,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  messageText: {
    fontSize: 16,
    color: '#555',
  }
});
