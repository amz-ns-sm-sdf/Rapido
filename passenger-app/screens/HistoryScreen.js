import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function HistoryScreen() {
  const rides = [
    {
      id: '1',
      destination: 'Koramangala',
      date: 'Today, 3:45 PM',
      fare: '₹75.50',
      rating: 5,
    },
    {
      id: '2',
      destination: 'Indranagar',
      date: 'Yesterday, 6:20 PM',
      fare: '₹92.00',
      rating: 4,
    },
    {
      id: '3',
      destination: 'MG Road',
      date: 'Apr 19, 10:15 AM',
      fare: '₹65.00',
      rating: 5,
    },
  ];

  const renderRideItem = ({ item }) => (
    <View style={styles.rideCard}>
      <View style={styles.rideInfo}>
        <Text style={styles.destination}>{item.destination}</Text>
        <Text style={styles.dateTime}>{item.date}</Text>
      </View>
      <View style={styles.rideRight}>
        <Text style={styles.fare}>{item.fare}</Text>
        <Text style={styles.rating}>{'⭐'.repeat(item.rating)}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ride History</Text>
      <FlatList
        data={rides}
        keyExtractor={(item) => item.id}
        renderItem={renderRideItem}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  rideCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  rideInfo: {
    flex: 1,
  },
  destination: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  dateTime: {
    fontSize: 12,
    color: '#999',
  },
  rideRight: {
    alignItems: 'flex-end',
  },
  fare: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B00',
    marginBottom: 5,
  },
  rating: {
    fontSize: 12,
  },
});
