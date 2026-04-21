import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function EarningsScreen({ navigation }) {
  const earningsData = {
    today: 425.50,
    week: 2850.00,
    month: 11200.00,
    rideCount: 28,
  };

  const handleViewIncentives = () => {
    navigation.navigate('Incentives');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Earnings Dashboard</Text>

      <View style={styles.earningsCard}>
        <View style={styles.earningsItem}>
          <Text style={styles.earningsLabel}>Today</Text>
          <Text style={styles.earningsAmount}>₹{earningsData.today}</Text>
        </View>
        <View style={styles.earningsDivider} />
        <View style={styles.earningsItem}>
          <Text style={styles.earningsLabel}>This Week</Text>
          <Text style={styles.earningsAmount}>₹{earningsData.week}</Text>
        </View>
        <View style={styles.earningsDivider} />
        <View style={styles.earningsItem}>
          <Text style={styles.earningsLabel}>This Month</Text>
          <Text style={styles.earningsAmount}>₹{earningsData.month}</Text>
        </View>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Today Stats</Text>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Rides Completed</Text>
          <Text style={styles.statValue}>{earningsData.rideCount}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Avg Rating</Text>
          <Text style={styles.statValue}>4.8 ⭐</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Completion Rate</Text>
          <Text style={styles.statValue}>100%</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.incentivesButton} onPress={handleViewIncentives}>
        <Text style={styles.incentivesButtonText}>🎁 View Incentives & Bonuses</Text>
      </TouchableOpacity>

      <View style={styles.breakdownCard}>
        <Text style={styles.breakdownTitle}>Earnings Breakdown (Today)</Text>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Base Fares</Text>
          <Text style={styles.breakdownValue}>₹350.00</Text>
        </View>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Surge Pricing</Text>
          <Text style={styles.breakdownValue}>₹60.00</Text>
        </View>
        <View style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>Incentives</Text>
          <Text style={[styles.breakdownValue, styles.incentiveValue]}>+₹15.50</Text>
        </View>
        <View style={[styles.breakdownRow, styles.breakdownTotal]}>
          <Text style={styles.breakdownLabel}>Total</Text>
          <Text style={styles.breakdownValue}>₹425.50</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  earningsCard: {
    backgroundColor: '#FF6B00',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 15,
  },
  earningsItem: {
    padding: 15,
    alignItems: 'center',
  },
  earningsLabel: {
    color: '#FFF',
    fontSize: 12,
    marginBottom: 5,
  },
  earningsAmount: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  earningsDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  statsCard: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  incentivesButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  incentivesButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  breakdownCard: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 8,
  },
  breakdownTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  breakdownLabel: {
    fontSize: 14,
    color: '#666',
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  incentiveValue: {
    color: '#4CAF50',
  },
  breakdownTotal: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#DDD',
  },
});
