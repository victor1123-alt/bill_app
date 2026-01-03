import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, FlatList } from 'react-native';
import { Text, Card, TextInput, Button, Appbar } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function AirtimePurchase() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [network, setNetwork] = useState('MTN');
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);
  const [customAmount, setCustomAmount] = useState('');

  const networks = ['MTN', 'Airtel', 'Glo', '9mobile'];

  const airtimeSuggestions = [
    { id: 1, amount: 100, network: 'All' },
    { id: 2, amount: 200, network: 'All' },
    { id: 3, amount: 500, network: 'All' },
    { id: 4, amount: 1000, network: 'All' },
    { id: 5, amount: 2000, network: 'All' },
    { id: 6, amount: 5000, network: 'All' },
  ];

  const detectNetwork = (phoneNumber) => {
    const prefixes = {
      MTN: ['0803', '0806', '0703', '0706', '0813', '0816', '0903', '0906', '0913', '0916'],
      Airtel: ['0802', '0808', '0708', '0812', '0902', '0907', '0912'],
      Glo: ['0805', '0807', '0705', '0815', '0811', '0905', '0915'],
      '9mobile': ['0809', '0817', '0818', '0909', '0908']
    };
    for (const [net, prefs] of Object.entries(prefixes)) {
      if (prefs.some(pref => phoneNumber.startsWith(pref))) {
        return net;
      }
    }
    return '';
  };

  const handlePhoneChange = (text) => {
    setPhone(text);
    if (text.length >= 4) {
      const detected = detectNetwork(text);
      setNetwork(detected);
    } else {
      setNetwork('');
    }
    setSelectedSuggestion(null);
  };

  const handlePurchase = () => {
    const amount = selectedSuggestion ? selectedSuggestion.amount : parseFloat(customAmount);
    if (!phone || phone.length < 11) {
      Alert.alert('Invalid Phone Number', 'Please enter a valid phone number.');
      return;
    }
    if (!network) {
      Alert.alert('Network Not Detected', 'Please enter a valid Nigerian phone number.');
      return;
    }
    if (!amount || amount <= 0) {
      Alert.alert('Invalid Amount', 'Please select a suggestion or enter a valid airtime amount.');
      return;
    }

    Alert.alert('Purchase Successful', `You have purchased ₦${amount} airtime on ${network}.`);
    setPhone('');
    setNetwork('');
    setSelectedSuggestion(null);
    setCustomAmount('');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.mergedInputContainer}>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={network}
              onValueChange={(val) => setNetwork(val)}
              style={{ color: 'white', width: '100%' }}
            >
              {networks.map(n => (
                <Picker.Item key={n} label={n} value={n} />
              ))}
            </Picker>
          </View>

          <TextInput
            label="Phone Number"
            value={phone}
            onChangeText={handlePhoneChange}
            keyboardType="phone-pad"
            style={styles.phoneInput}
            mode="flat"
            textColor="white"
            placeholder="0803xxxxxxxx"
            placeholderTextColor="rgba(255, 255, 255, 1)"
            theme={{ colors: { text: '#ffffff', primary: '#ffffff', placeholder: 'rgba(255,255,255,0.6)' } }}
          />
        </View>

        {network ? <Text style={styles.networkText}>Detected Network: {network}</Text> : null}

        {network ? (
          <View>
            <Text style={styles.sectionTitle}>Suggested Amounts</Text>
            <FlatList
              data={airtimeSuggestions}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => setSelectedSuggestion(item)}
                  style={styles.cardContainer}
                >
                  <Card style={[styles.card, selectedSuggestion?.id === item.id && styles.selectedCard]}>
                    <Card.Content>
                      <Text style={styles.cardTitle}>₦{item.amount}</Text>
                    </Card.Content>
                  </Card>
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.gridContainer}
            />

            <Text style={styles.orText}>Or enter custom amount</Text>
            <TextInput
              label="Custom Amount"
              value={customAmount}
              onChangeText={setCustomAmount}
              keyboardType="numeric"
              style={styles.customInput}
              mode="flat"
              textColor="white"
              placeholder="e.g. 1500"
              placeholderTextColor="rgba(255, 255, 255, 0.6)"
              theme={{ colors: { text: '#ffffff', primary: '#ffffff', placeholder: 'rgba(255,255,255,0.6)' } }}
            />
          </View>
        ) : null}

        <Button mode="contained" onPress={handlePurchase} style={styles.purchaseButton}>Purchase Airtime</Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141326',
  },
  content: {
    padding: 20,
  },
  mergedInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e1e2e',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2a2a3a',
  },
  pickerContainer: {
    width: 110,
    backgroundColor: '#1e1e2e',
    justifyContent: 'center',
  },
  phoneInput: {
    flex: 1,
    backgroundColor: '#1e1e2e',
    paddingHorizontal: 8,
    color: 'white',
  },
  networkText: {
    color: 'white',
    marginBottom: 10,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  gridContainer: {
    paddingBottom: 20,
  },
  cardContainer: {
    flex: 1,
    margin: 5,
  },
  card: {
    backgroundColor: '#2a1e2e',
    borderRadius: 8,
  },
  selectedCard: {
    backgroundColor: '#3b2a56',
    borderWidth: 2,
    borderColor: '#5a4a7a',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  orText: {
    color: 'white',
    textAlign: 'center',
    marginVertical: 10,
  },
  customInput: {
    marginBottom: 10,
    backgroundColor: '#1e1e2e',
  },
  purchaseButton: {
    marginTop: 20,
  },
});