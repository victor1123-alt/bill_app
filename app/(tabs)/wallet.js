import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, List, Button, TextInput, Portal, Modal } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Wallet() {
  const insets = useSafeAreaInsets();
  const [balance, setBalance] = useState(1500.00); // Dummy balance
  const [history, setHistory] = useState([
    { id: 1, date: '2023-12-01', amount: 500, type: 'credit', description: 'Initial deposit' },
    { id: 2, date: '2023-12-05', amount: -200, type: 'debit', description: 'Purchase' },
    { id: 3, date: '2023-12-10', amount: 300, type: 'credit', description: 'Refund' },
  ]);
  const [fundModalVisible, setFundModalVisible] = useState(false);
  const [fundAmount, setFundAmount] = useState('');

  const handleFundAccount = () => {
    const amount = parseFloat(fundAmount);
    if (isNaN(amount) || amount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid positive number.');
      return;
    }
    setBalance(prev => prev + amount);
    setHistory(prev => [
      { id: Date.now(), date: new Date().toISOString().split('T')[0], amount, type: 'credit', description: 'Manual funding' },
      ...prev,
    ]);
    setFundAmount('');
    setFundModalVisible(false);
    Alert.alert('Success', `Added $${amount.toFixed(2)} to your balance.`);
  };

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <Card style={styles.card}>
        <Card.Title title="Wallet Balance" titleStyle={styles.title} />
        <Card.Content>
          <Text style={styles.balance}>${balance.toFixed(2)}</Text>
          <Button mode="contained" onPress={() => setFundModalVisible(true)} style={styles.fundButton}>
            Fund Account
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Funding History" titleStyle={styles.title} />
        <Card.Content>
          {history.length === 0 ? (
            <Text style={styles.noHistory}>No transactions yet.</Text>
          ) : (
            history.map(item => (
              <List.Item
                key={item.id}
                title={item.description}
                description={item.date}
                right={() => (
                  <Text style={[styles.amount, item.type === 'credit' ? styles.credit : styles.debit]}>
                    {item.type === 'credit' ? '+' : '-'}${Math.abs(item.amount).toFixed(2)}
                  </Text>
                )}
                titleStyle={{ color: 'white' }}
                descriptionStyle={{ color: 'gray' }}
              />
            ))
          )}
        </Card.Content>
      </Card>

      <Portal>
        <Modal visible={fundModalVisible} onDismiss={() => setFundModalVisible(false)} contentContainerStyle={styles.modal}>
          <Text style={styles.modalTitle}>Fund Your Account</Text>
          <TextInput
            label="Amount"
            value={fundAmount}
            onChangeText={setFundAmount}
            keyboardType="numeric"
            style={styles.input}
            mode="outlined"
            textColor="white"
            labelStyle={{ color: 'white' }}
            outlineColor="white"
            placeholderTextColor="white"
          />
          <View style={styles.modalButtons}>
            <Button onPress={() => setFundModalVisible(false)} style={styles.modalButton}>
              Cancel
            </Button>
            <Button mode="contained" onPress={handleFundAccount} style={styles.modalButton}>
              Add Funds
            </Button>
          </View>
        </Modal>
      </Portal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141326',
    padding: 20,
  },
  card: {
    backgroundColor: '#1e1e2e',
    marginBottom: 20,
  },
  title: {
    color: 'white',
  },
  balance: {
    fontSize: 32,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  fundButton: {
    alignSelf: 'center',
  },
  noHistory: {
    color: 'white',
    textAlign: 'center',
  },
  amount: {
    fontSize: 16,
    color: 'white',
  },
  credit: {
    color: 'green',
  },
  debit: {
    color: 'red',
  },
  modal: {
    backgroundColor: '#1e1e2e',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 20,
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 20,
    backgroundColor: '#2a1b4a',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 5,
  },
});