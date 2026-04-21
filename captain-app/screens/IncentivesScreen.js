import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

export default function IncentivesScreen() {
  const incentives = [
    {
      id: '1',
      type: 'Daily Bonus',
      amount: 200,
      description: '10+ rides completed today',
      status: 'earned',
      earned: true,
    },
    {
      id: '2',
      type: 'Rain Bonus',
      amount: 100,
      description: 'Extra earnings during heavy rain',
      status: 'pending',
      earned: false,
    },
    {
      id: '3',
      type: 'Long Pickup Bonus',
      amount: 50,
      description: 'Completed 1 ride with 2km+ pickup',
      status: 'earned',
      earned: true,
    },
    {
      id: '4',
      type: 'Weekly Challenge',
      amount: 500,
      description: '50 rides in a week',
      status: 'in_progress',
      progress: '32/50',
      earned: false,
    },
  ];

  const renderIncentive = ({ item }) => (
    <View style={[styles.incentiveCard, item.earned && styles.earnedCard]}>
      <View style={styles.incentiveContent}>
        <View style={styles.incentiveIcon}>
          <Text style={styles.icon}>
            {item.status === 'earned' ? '✓' : item.status === 'pending' ? '⏳' : '🎯'}
          </Text>
        </View>
        <View style={styles.incentiveDetails}>
          <Text style={styles.incentiveTitle}>{item.type}</Text>
          <Text style={styles.incentiveDescription}>{item.description}</Text>
          {item.progress && <Text style={styles.progress}>Progress: {item.progress}</Text>}
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.amount}>+₹{item.amount}</Text>
          {item.earned && <Text style={styles.claimStatus}>Claimed</Text>}
          {item.status === 'in_progress' && <Text style={styles.claimStatus}>In Progress</Text>}
        </View>
      </View>
    </View>
  );

  const totalEarned = incentives
    .filter((i) => i.earned)
    .reduce((sum, i) => sum + i.amount, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Incentives & Bonuses</Text>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Earned from Incentives</Text>
        <Text style={styles.totalAmount}>₹{totalEarned}</Text>
      </View>

      <FlatList
        data={incentives}
        keyExtractor={(item) => item.id}
        renderItem={renderIncentive}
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
  totalCard: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  totalLabel: {
    color: '#FFF',
    fontSize: 12,
    marginBottom: 5,
  },
  totalAmount: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  incentiveCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B00',
  },
  earnedCard: {
    borderLeftColor: '#4CAF50',
  },
  incentiveContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  incentiveIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  incentiveDetails: {
    flex: 1,
  },
  incentiveTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  incentiveDescription: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  progress: {
    fontSize: 11,
    color: '#666',
    fontWeight: '600',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 3,
  },
  claimStatus: {
    fontSize: 11,
    color: '#999',
  },
});
