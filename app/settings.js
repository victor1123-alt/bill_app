import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

export default function Settings() {
  return (
    <View style={styles.container}>
      <Text variant="headlineSmall">Settings</Text>
      <Text>Settings placeholder page.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
});
