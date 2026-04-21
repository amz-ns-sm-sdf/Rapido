import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function RideDetailsScreen({ route, navigation }) {
  const rideData = {
    passengerName: 'Arjun Singh',
    passengerRating: 4.8,
    pickupAddress: '123 Main Street, Bangalore',
    dropoffAddress: '456 Park Avenue, Bangalore',
    estimatedFare: '₹85',
    distance: '8.5 km',
    eta: '23 min',
  };

  const handleStartNavigation = () => {
    navigation.navigate('Navigation');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.passengerCard}>
        <Text style={styles.cardTitle}>Passenger Details</Text>
        <View style={styles.passengerInfo}>
          <Text style={styles.passengerAvatar}>👤</Text>
          <View style={styles.passengerDetails}>
            <Text style={styles.passengerName}>{rideData.passengerName}</Text>
            <Text style={styles.passengerRating}>⭐ {rideData.passengerRating}</Text>
          </View>
        </View>
      </View>

      <View style={styles.locationCard}>
        <Text style={styles.cardTitle}>Route Details</Text>
        
        <View style={styles.locationRow}>
          <View style={styles.locationIcon}>
            <Text>🟢</Text>
          </View>
          <View style={styles.locationInfo}>
            <Text style={styles.locationLabel}>Pickup</Text>
            <Text style={styles.locationAddress}>{rideData.pickupAddress}</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <View style={styles.locationIcon}>
            <Text>🔴</Text>
          </View>
          <View style={styles.locationInfo}>
            <Text style={styles.locationLabel}>Dropoff</Text>
            <Text style={styles.locationAddress}>{rideData.dropoffAddress}</Text>
          </View>
        </View>
      </View>

      <View style={styles.fareCard}>
        <View style={styles.fareRow}>
          <Text style={styles.fareLabel}>Estimated Fare</Text>
          <Text style={styles.fareAmount}>{rideData.estimatedFare}</Text>
        </View>
        <View style={styles.fareRow}>
          <Text style={styles.fareLabel}>Distance</Text>
          <Text style={styles.fareValue}>{rideData.distance}</Text>
        </View>
        <View style={styles.fareRow}>
          <Text style={styles.fareLabel}>Estimated Time</Text>
          <Text style={styles.fareValue}>{rideData.eta}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.callButton}>
        <Text style={styles.callButtonText}>📞 Call Passenger</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.startButton} onPress={handleStartNavigation}>
        <Text style={styles.startButtonText}>Start Navigation 🗺️</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 15,
  },
  passengerCard: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  passengerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passengerAvatar: {
    fontSize: 40,
    marginRight: 12,
  },
  passengerDetails: {
    flex: 1,
  },
  passengerName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  passengerRating: {
    fontSize: 13,
    color: '#666',
  },
  locationCard: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  locationInfo: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  locationAddress: {
    fontSize: 14,
    fontWeight: '600',
  },
  fareCard: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  fareLabel: {
    fontSize: 14,
    color: '#666',
  },
  fareAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  fareValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  callButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  callButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  startButton: {
    backgroundColor: '#FF6B00',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
