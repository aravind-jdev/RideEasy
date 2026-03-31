import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, ScrollView, Alert, Image } from 'react-native';
import { AppContext } from '../context/AppContext';
import { fetchProfile, updateProfile, fetchUserTickets } from '../services/api';

export default function ProfileScreen() {
  const { user, setUser } = useContext(AppContext);
  const [formData, setFormData] = useState({
    name: user.name,
    gender: user.gender,
    age: String(user.age),
    mobile: user.mobile,
    email: user.email,
    pfp: user.pfp
  });
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    // Load fresh data
    const loadData = async () => {
      try {
        const profileData = await fetchProfile(user.userId);
        if (profileData.user) {
          setUser({ ...profileData.user, userId: user.userId });
        }
        
        const ticketsData = await fetchUserTickets(user.userId);
        if (ticketsData.tickets) {
          setTickets(ticketsData.tickets);
        }
      } catch (err) {
        console.error('Error loading profile data:', err);
      }
    };
    loadData();
  }, []);

  const handleSave = async () => {
    try {
      const dataToUpdate = {
        ...formData,
        age: parseInt(formData.age, 10)
      };
      const res = await updateProfile(user.userId, dataToUpdate);
      setUser({ ...res.user, userId: user.userId });
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (err) {
      console.error('Update failed:', err);
      Alert.alert('Error', 'Could not update profile');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <Image source={{ uri: formData.pfp }} style={styles.avatar} />
      </View>

      <View style={styles.formCard}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={formData.name} onChangeText={t => setFormData({...formData, name: t})} />
        
        <Text style={styles.label}>Gender</Text>
        <TextInput style={styles.input} value={formData.gender} onChangeText={t => setFormData({...formData, gender: t})} />
        
        <Text style={styles.label}>Age</Text>
        <TextInput style={styles.input} value={formData.age} onChangeText={t => setFormData({...formData, age: t})} keyboardType="numeric" />
        
        <Text style={styles.label}>Mobile</Text>
        <TextInput style={styles.input} value={formData.mobile} onChangeText={t => setFormData({...formData, mobile: t})} />
        
        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={formData.email} onChangeText={t => setFormData({...formData, email: t})} keyboardType="email-address" />
        
        <Button title="Save Profile" onPress={handleSave} />
      </View>

      <Text style={styles.sectionHeader}>Booking History</Text>
      {tickets.length === 0 ? (
        <Text style={styles.noTickets}>No recent bookings found.</Text>
      ) : (
        tickets.map((t, idx) => (
          <View key={idx} style={styles.ticketCard}>
            <Text style={styles.ticketId}>Ticket #{t.ticketId}</Text>
            <Text>Route: {t.routeId}</Text>
            <Text>Status: {new Date(t.validUntil) > new Date() ? '🟢 Active' : '🔴 Expired'}</Text>
          </View>
        ))
      )}
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f4f6f8'
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#007bff'
  },
  formCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    marginBottom: 30,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#444'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333'
  },
  ticketCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#007bff',
    marginBottom: 10,
    elevation: 2,
  },
  ticketId: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  noTickets: {
    color: '#888',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10,
  }
});
