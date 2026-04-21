import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function HistoryScreen() {
  const rides = [
    {
      id: '1',
      passenger: 'Arjun Singh',
      fare: '₹75.50',
      distance: '8.5 km',
      date: 'Today, 3:45 PM',
      rating: 5,
    },
    {
      id: '2',
      passenger: 'Priya Sharma',
      fare: '₹92.00',
      distance: '12.2 km',
      date: 'Today, 2:15 PM',
      rating: 4,
    },
    {
      id: '3',
      passenger: 'Raj Kumar',
      fare: '₹65.00',
      distance: '6.8 km',
      date: 'Yesterday, 6:20 PM',
      rating: 5,
    },
  ];

  const renderRideItem = ({ item }) => (
    <View style={styles.rideCard}>
      <View style={styles.rideInfo}>
        <Text style={styles.passengerName}>{item.passenger}</Text>
        <Text style={styles.rideDetails}>{item.distance} • {item.date}</Text>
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
    padding: 15,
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
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  rideInfo: {
    flex: 1,
  },
  passengerName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  rideDetails: {
    fontSize: 12,
    color: '#999',
  },
  rideRight: {
    alignItems: 'flex-end',
  },
  fare: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B00',
    marginBottom: 4,
  },
  rating: {
    fontSize: 11,
  },
});
