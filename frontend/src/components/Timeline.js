import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Timeline({ steps }) {
  if (!steps || steps.length === 0) return null;

  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <View key={step.id || index} style={styles.stepContainer}>
          <View style={styles.indicatorContainer}>
            <View style={styles.dot} />
            {index < steps.length - 1 && <View style={styles.line} />}
          </View>
          
          <View style={styles.contentContainer}>
            <Text style={styles.modeText}>{step.mode} {step.line ? `- ${step.line}` : ''} {step.route ? `- Route ${step.route}` : ''}</Text>
            <Text style={styles.descText}>{step.description}</Text>
            <Text style={styles.durationText}>⏱ {step.duration} mins</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  indicatorContainer: {
    alignItems: 'center',
    marginRight: 15,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#007bff',
    zIndex: 1,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: '#007bff',
    position: 'absolute',
    top: 14,
    bottom: -20,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  modeText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  descText: {
    color: '#666',
    marginVertical: 4,
  },
  durationText: {
    color: '#888',
    fontSize: 12,
  }
});
