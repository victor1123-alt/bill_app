import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Profile() {
  const insets = useSafeAreaInsets();
  const [userData, setUserData] = useState({
    name: 'Alice Smith',
    email: 'alice.smith@email.com',
    phone: '+1987654321',
    address: '456 Elm St, Town, State',
  });

  const [editing, setEditing] = useState(false);
  const [tempData, setTempData] = useState({ ...userData });

  const handleSave = () => {
    setUserData({ ...tempData });
    setEditing(false);
  };

  const handleCancel = () => {
    setTempData({ ...userData });
    setEditing(false);
  };

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <Card style={styles.card}>
        <Card.Title title="Profile Information" titleStyle={styles.title} />
        <Card.Content>
          <Text style={styles.label}>Name</Text>
          {editing ? (
            <TextInput
              value={tempData.name}
              onChangeText={(text) => setTempData({ ...tempData, name: text })}
              style={styles.input}
              mode="outlined"
              textColor="white"
              labelStyle={{ color: 'white' }}
              outlineColor="white"
              placeholderTextColor="white"
            />
          ) : (
            <Text style={styles.displayText}>{userData.name}</Text>
          )}
          <Text style={styles.label}>Email</Text>
          {editing ? (
            <TextInput
              value={tempData.email}
              onChangeText={(text) => setTempData({ ...tempData, email: text })}
              style={styles.input}
              mode="outlined"
              keyboardType="email-address"
              textColor="white"
              labelStyle={{ color: 'white' }}
              outlineColor="white"
              placeholderTextColor="white"
            />
          ) : (
            <Text style={styles.displayText}>{userData.email}</Text>
          )}
          <Text style={styles.label}>Phone</Text>
          {editing ? (
            <TextInput
              value={tempData.phone}
              onChangeText={(text) => setTempData({ ...tempData, phone: text })}
              style={styles.input}
              mode="outlined"
              keyboardType="phone-pad"
              textColor="white"
              labelStyle={{ color: 'white' }}
              outlineColor="white"
              placeholderTextColor="white"
            />
          ) : (
            <Text style={styles.displayText}>{userData.phone}</Text>
          )}
          <Text style={styles.label}>Address</Text>
          {editing ? (
            <TextInput
              value={tempData.address}
              onChangeText={(text) => setTempData({ ...tempData, address: text })}
              style={styles.input}
              mode="outlined"
              multiline
              textColor="white"
              labelStyle={{ color: 'white' }}
              outlineColor="white"
              placeholderTextColor="white"
            />
          ) : (
            <Text style={styles.displayText}>{userData.address}</Text>
          )}
          <View style={styles.buttonContainer}>
            {editing ? (
              <>
                <Button mode="contained" onPress={handleSave} style={styles.button}>
                  Save
                </Button>
                <Button mode="outlined" onPress={handleCancel} style={styles.button}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button mode="contained" onPress={() => setEditing(true)} style={styles.button}>
                Edit Profile
              </Button>
            )}
          </View>
        </Card.Content>
      </Card>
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
  },
  title: {
    color: 'white',
  },
  label: {
    color: 'white',
    fontSize: 16,
    marginBottom: 8,
  },
  displayText: {
    color: 'white',
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#2a1b4a',
    borderRadius: 4,
    marginBottom: 16,
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#2a1b4a',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
  },
});