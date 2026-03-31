import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { fetchRoutes } from '../services/api';
import RouteCard from '../components/RouteCard';
import { AppContext } from '../context/AppContext';

export default function RouteResultsScreen({ route, navigation }) {
  const { source, destination } = route.params;
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { setActiveRoute } = useContext(AppContext);

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const data = await fetchRoutes(source, destination);
        setRoutes(data);
      } catch (error) {
        console.error('Error fetching routes:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadRoutes();
  }, [source, destination]);

  const handleSelectRoute = (selectedRoute) => {
    setActiveRoute(selectedRoute);
    navigation.navigate('JourneyDetails', { routeId: selectedRoute.id });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.loadingText}>Finding optimal routes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Displaying routes for</Text>
      <Text style={styles.routeText}>{source} To {destination}</Text>
      
      <FlatList 
        data={routes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RouteCard 
            route={item} 
            onSelect={handleSelectRoute}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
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
  headerTitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  routeText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333'
  },
  loadingText: {
    marginTop: 10,
    color: '#555',
  }
});
