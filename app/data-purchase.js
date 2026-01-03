import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, FlatList } from 'react-native';
import { Text, Card, TextInput, Button, Appbar } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function DataPurchase() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [phone, setPhone] = useState('');
  const [network, setNetwork] = useState('MTN');
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState('All');

  const networks = ['MTN', 'Airtel', 'Glo', '9mobile'];
  const durations = ['All', '1 day', '3 days', '7 days', '30 days'];

  const dataOffers = [
    { id: 1, name: '500MB', price: 200, validity: '1 day', network: 'MTN' },
    { id: 2, name: '1GB', price: 500, validity: '3 days', network: 'MTN' },
    { id: 3, name: '2GB', price: 1000, validity: '7 days', network: 'MTN' },
    { id: 4, name: '5GB', price: 2000, validity: '30 days', network: 'MTN' },
    { id: 5, name: '500MB', price: 250, validity: '1 day', network: 'Airtel' },
    { id: 6, name: '1GB', price: 600, validity: '3 days', network: 'Airtel' },
    { id: 7, name: '2GB', price: 1200, validity: '7 days', network: 'Airtel' },
    { id: 8, name: '5GB', price: 2500, validity: '30 days', network: 'Airtel' },
    // Add more for other networks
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
    setSelectedOffer(null);
  };

  const filteredOffers = dataOffers.filter(offer => 
    offer.network === network && (selectedDuration === 'All' || offer.validity === selectedDuration)
  );

  const handlePurchase = () => {
    if (!phone || phone.length < 11) {
      Alert.alert('Invalid Phone Number', 'Please enter a valid phone number.');
      return;
    }
    if (!network) {
      Alert.alert('Network Not Detected', 'Please enter a valid Nigerian phone number.');
      return;
    }
    if (!selectedOffer) {
      Alert.alert('No Data Plan Selected', 'Please select a data plan to purchase.');
      return;
    }

    Alert.alert('Purchase Successful', `You have purchased ${selectedOffer.name} for ₦${selectedOffer.price} on ${network}.`);
    setPhone('');
    setNetwork('');
    setSelectedOffer(null);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* <Appbar.Header style={{ backgroundColor: '#5a4a7a' }}>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Data Purchase" titleStyle={{ color: 'white' }} />
      </Appbar.Header> */}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.mergedInputContainer}>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={network}
              onValueChange={(val) => setNetwork(val)}
              style={{ color: 'white', width: '100%' }}
            >
              {networks.map(n => (
                <Picker.Item key={n} label={n} value={n} color={n === network ? '#fff' : undefined} />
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
          <View style={styles.filterContainer}>
            <Text style={styles.filterLabel}>Filter by Duration:</Text>
            <Picker
              selectedValue={selectedDuration}
              onValueChange={(val) => setSelectedDuration(val)}
              style={{ color: 'white', width: 150 }}
            >
              {durations.map(d => (
                <Picker.Item key={d} label={d} value={d} />
              ))}
            </Picker>
          </View>
        ) : null}

        {network ? (
          <FlatList
            data={filteredOffers}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => setSelectedOffer(item)}
                style={styles.cardContainer}
              >
                <Card style={[styles.card, selectedOffer?.id === item.id && styles.selectedCard]}>
                  <Card.Content>
                    <Text style={styles.cardTitle}>{item.name}</Text>
                    <Text style={styles.cardPrice}>₦{item.price}</Text>
                    <Text style={styles.cardValidity}>{item.validity}</Text>
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.gridContainer}
          />
        ) : null}
        <Button mode="contained" onPress={handlePurchase} style={styles.purchaseButton}>Purchase Data</Button>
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
  input: {
    marginBottom: 10,
    backgroundColor: '#1e1e2e',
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
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  filterLabel: {
    color: 'white',
    marginRight: 10,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  cardPrice: {
    fontSize: 16,
    color: '#ffffff',
  },
  cardValidity: {
    fontSize: 14,
    color: '#cccccc',
  },
  purchaseButton: {
    marginTop: 20,
  },
}); 