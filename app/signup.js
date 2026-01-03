import { View, Text } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { useState } from 'react';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const insets = useSafeAreaInsets();

  const handleGoogleSignUp = () => {
    // Navigate to Google sign-in screen
    router.push('/google-signin');
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#141326',
      paddingTop: insets.top,
      paddingBottom: insets.bottom
    }}>
      <LinearGradient
        colors={['#141326', '#2a1b4a', '#4a2b5a', '#E84040']}
        locations={[0, 0.6, 0.8, 1]}
        style={{ flex: 1, justifyContent: 'center', padding: 20 }}
      >
        <Text style={{ fontSize: 24, marginBottom: 20, color: 'white' }}>Sign Up</Text>
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={{ marginBottom: 10 }}
        />
        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{ marginBottom: 10 }}
        />
        <TextInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          style={{ marginBottom: 20 }}
        />
        <Button mode="contained" onPress={() => router.push('/home')}>
          Sign Up
        </Button>
        <Button onPress={() => router.push('/login')} style={{ marginTop: 10 }}>
          Already have an account? Login
        </Button>

        {/* Google Sign Up Button */}
        <View style={{ marginTop: 30, alignItems: 'center' }}>
          <Text style={{ color: 'white', marginBottom: 15, fontSize: 16 }}>Or sign up with</Text>
          <Button
            mode="outlined"
            onPress={handleGoogleSignUp}
            style={{
              borderColor: '#4285F4',
              borderWidth: 1,
              backgroundColor: 'white',
              borderRadius: 4,
            }}
            contentStyle={{
              paddingVertical: 12,
              paddingHorizontal: 16,
            }}
          >
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Text style={{
                color: '#4285F4',
                fontSize: 16,
                fontWeight: '500',
                marginLeft: 8,
              }}>
                Sign up with Google
              </Text>
            </View>
          </Button>
        </View>
      </LinearGradient>
    </View>
  );
}