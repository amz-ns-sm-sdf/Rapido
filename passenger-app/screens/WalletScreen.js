import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';

export default function WalletScreen() {
  const [amount, setAmount] = useState('');
  const [transactions] = useState([
    { id: '1', type: 'Ride Payment', amount: '-₹75.50', date: 'Today', time: '3:45 PM' },
    { id: '2', type: 'Top-up', amount: '+₹500', date: 'Yesterday', time: '10:20 AM' },
    { id: '3', type: 'Referral Bonus', amount: '+₹100', date: 'Apr 19', time: '8:15 PM' },
  ]);

  const handleAddMoney = () => {
    // Handle wallet top-up
  };

  return (
    <View style={styles.container}>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Wallet Balance</Text>
        <Text style={styles.balanceAmount}>₹500.00</Text>
      </View>

      <View style={styles.topupSection}>
        <Text style={styles.sectionTitle}>Add Money</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.amountInput}
            placeholder="Enter amount"
            keyboardType="number-pad"
            value={amount}
            onChangeText={setAmount}
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAddMoney}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickAmounts}>
          {[100, 200, 500, 1000].map((amt) => (
            <TouchableOpacity
              key={amt}
              style={styles.quickAmountButton}
              onPress={() => setAmount(amt.toString())}
            >
              <Text style={styles.quickAmountText}>₹{amt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.transactionsSection}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.transactionItem}>
              <View>
                <Text style={styles.transactionType}>{item.type}</Text>
                <Text style={styles.transactionDate}>{item.date} • {item.time}</Text>
              </View>
              <Text style={[styles.transactionAmount, item.amount.includes('+') ? styles.credit : styles.debit]}>
                {item.amount}
              </Text>
            </View>
          )}
          scrollEnabled={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  balanceCard: {
    backgroundColor: '#FF6B00',
    padding: 20,
    borderRadius: 8,
    marginBottom: 25,
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#FFF',
    fontSize: 14,
    marginBottom: 5,
  },
  balanceAmount: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  topupSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  amountInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    padding: 10,
  },
  addButton: {
    backgroundColor: '#FF6B00',
    paddingHorizontal: 20,
    borderRadius: 6,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  quickAmounts: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  quickAmountButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  quickAmountText: {
    fontWeight: 'bold',
  },
  transactionsSection: {
    flex: 1,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  transactionType: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 3,
  },
  transactionDate: {
    fontSize: 12,
    color: '#999',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  credit: {
    color: '#4CAF50',
  },
  debit: {
    color: '#FF6B00',
  },
});
