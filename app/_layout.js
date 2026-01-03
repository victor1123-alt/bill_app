import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';

export default function Layout() {
  return (
    <PaperProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
        <Stack.Screen name="home" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="data-purchase" options={{ headerShown: true, headerStyle: { backgroundColor: '#141320' }, headerTintColor: 'white' }} />
        <Stack.Screen name="airtime-purchase" options={{ headerShown: true, headerStyle: { backgroundColor: '#141320' }, headerTintColor: 'white' }} />
      </Stack>
    </PaperProvider>
  );
}