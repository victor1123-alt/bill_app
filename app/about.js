import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

export default function About() {
  return (
    <View style={styles.container}>
      <Text variant="headlineSmall">About</Text>
      <Text>Simple about page placeholder.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
});
