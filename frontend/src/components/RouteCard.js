import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function RouteCard({ route, onSelect }) {
  const [expanded, setExpanded] = useState(false);

  // Helper colors for badges
  const getCrowdColor = (crowd) => {
    switch(crowd) {
      case 'Low': return 'green';
      case 'Medium': return '#f39c12';
      case 'High': return 'red';
      default: return 'gray';
    }
  };

  const handlePress = () => {
    setExpanded(!expanded);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.8}>
      <View style={styles.header}>
        <Text style={styles.typeText}>{route.type.toUpperCase()}</Text>
        <Text style={{ color: getCrowdColor(route.crowd), fontWeight: 'bold' }}>
          {route.crowd} Crowd
        </Text>
      </View>
      
      <View style={styles.details}>
        <Text style={styles.infoText}>⏱ {route.time} mins</Text>
        <Text style={styles.infoText}>₹ {route.cost}</Text>
      </View>

      {/* Expandable Mini Preview */}
      {expanded && (
        <View style={styles.expandedPreview}>
          <Text style={styles.previewTitle}>Quick Overview</Text>
          <Text style={styles.previewText}>Source: {route.source}</Text>
          <Text style={styles.previewText}>Dest: {route.destination}</Text>
          <Text style={styles.previewHint}>Tap below to view full breakdown and book.</Text>
          
          <TouchableOpacity 
            style={styles.selectButton} 
            onPress={() => onSelect(route)}
          >
            <Text style={styles.selectButtonText}>Select This Route</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  typeText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333'
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoText: {
    fontSize: 18,
    color: '#555',
  },
  expandedPreview: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  previewTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#444'
  },
  previewText: {
    color: '#666',
    marginBottom: 2
  },
  previewHint: {
    fontSize: 12,
    color: '#999',
    marginVertical: 10,
    fontStyle: 'italic'
  },
  selectButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});
