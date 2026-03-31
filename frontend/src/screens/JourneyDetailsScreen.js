import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { fetchJourney } from '../services/api';
import Timeline from '../components/Timeline';
import { AppContext } from '../context/AppContext';

export default function JourneyDetailsScreen({ route, navigation }) {
  const { routeId } = route.params;
  const { activeRoute, setActiveJourney } = useContext(AppContext);
  
  const [journeyData, setJourneyData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJourney = async () => {
      try {
        const data = await fetchJourney(routeId);
        setJourneyData(data);
        setActiveJourney(data);
      } catch (error) {
        console.error('Error fetching journey:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadJourney();
  }, [routeId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Loading Journey Details...</Text>
      </View>
    );
  }

  if (!journeyData) {
    return (
      <View style={styles.center}>
        <Text>Journey details not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>Route {routeId} Summary</Text>
        <Text style={styles.infoText}>⏱ Total Time: {journeyData.totalTime} mins</Text>
        <Text style={styles.infoText}>₹ Total Cost: {journeyData.totalCost}</Text>
      </View>

      <Text style={styles.sectionTitle}>Journey Breakdown</Text>
      
      <Timeline steps={journeyData.steps} />

      <TouchableOpacity 
        style={styles.bookButton}
        onPress={() => navigation.navigate('BookingConfirm')}
      >
        <Text style={styles.bookButtonText}>Proceed to Book (₹{journeyData.totalCost})</Text>
      </TouchableOpacity>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333'
  },
  infoText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#444'
  },
  bookButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
