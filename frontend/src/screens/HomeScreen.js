import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [source, setSource] = useState('Anna Nagar');
  const [destination, setDestination] = useState('T Nagar');

  const handleSearch = () => {
    // Navigate to RouteResults, passing down params if needed
    // The data fetch will happen inside RouteResults or AppContext
    navigation.navigate('RouteResults', { source, destination });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Where to?</Text>
      
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          value={source} 
          onChangeText={setSource}
          placeholder="Enter Source" 
        />
        <TextInput 
          style={styles.input} 
          value={destination} 
          onChangeText={setDestination}
          placeholder="Enter Destination" 
        />
      </View>

      <Button title="Find Routes" onPress={handleSearch} />
      
      <View style={{ marginTop: 20 }}>
        <Button 
          title="Go to Profile" 
          color="#888" 
          onPress={() => navigation.navigate('Profile')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 16,
  }
});
