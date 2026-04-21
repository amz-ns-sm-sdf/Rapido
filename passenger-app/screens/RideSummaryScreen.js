import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function RideSummaryScreen({ route, navigation }) {
  const { rideType } = route.params;

  const handleProceedToRating = () => {
    navigation.navigate('Rating');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Ride Summary</Text>

      <View style={styles.summaryCard}>
        <View style={styles.row}>
          <Text style={styles.label}>Ride Type</Text>
          <Text style={styles.value}>{rideType || 'Bike Taxi'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Distance</Text>
          <Text style={styles.value}>8.5 km</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Duration</Text>
          <Text style={styles.value}>23 min</Text>
        </View>
        <View style={[styles.row, styles.rowDivider]}>
          <Text style={styles.label}>Base Fare</Text>
          <Text style={styles.value}>₹60</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Distance Charge</Text>
          <Text style={styles.value}>₹25.50</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Discount (Promo)</Text>
          <Text style={[styles.value, styles.discount]}>-₹10</Text>
        </View>

        <View style={[styles.row, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total Fare</Text>
          <Text style={styles.totalValue}>₹75.50</Text>
        </View>
      </View>

      <View style={styles.paymentCard}>
        <Text style={styles.cardTitle}>Payment Method</Text>
        <View style={styles.paymentMethod}>
          <Text style={styles.paymentText}>💳 Wallet</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.rateButton} onPress={handleProceedToRating}>
        <Text style={styles.rateButtonText}>Rate Your Ride ⭐</Text>
      </TouchableOpacity>
    </ScrollView>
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
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
    paddingBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
  discount: {
    color: '#4CAF50',
  },
  totalRow: {
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#DDD',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B00',
  },
  paymentCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  paymentMethod: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  paymentText: {
    fontSize: 14,
  },
  rateButton: {
    backgroundColor: '#FF6B00',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  rateButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
