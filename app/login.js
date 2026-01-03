import { View, Text } from 'react-native';
import { TextInput, Button, Icon } from 'react-native-paper';
import { useState } from 'react';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const insets = useSafeAreaInsets();

  const handleGoogleSignIn = () => {
    // Navigate to Google sign-in screen
    router.push('/google-signin');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#141326',color:"white", paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <LinearGradient
      colors={['#141326', '#2a1b4a', '#4a2b5a']}
      locations={[0, 0.6, 0.8]}
      style={{ flex: 1, justifyContent: 'center', padding: 20, }}
    >
      <Text style={{ fontSize: 24, marginBottom: 20, color: 'white' }}>Login</Text>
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
        style={{ marginBottom: 20 }}
      />
      <Button mode="contained" style={{ padding: 5 }} onPress={() => router.push('/home')}>
        Login
      </Button>
      <Button onPress={() => router.push('/signup')} style={{ marginTop: 10 }}>
        Don't have an account? Sign Up
      </Button>
      
      {/* Google Sign In Button */}
      <View style={{ marginTop: 10, alignItems: 'center' }}>
        <Text style={{ color: 'white', marginBottom: 15, fontSize: 16 }}>Or sign in with</Text>
        <Button
          mode="contained"
          onPress={handleGoogleSignIn}
          style={{
            borderColor: '#4285F4',
            borderWidth: 1,
            backgroundColor: 'white',
            borderRadius: 10,
            width: '99%',
            justifyContent: 'center',
          }}
          contentStyle={{
            paddingVertical: 5,
            paddingHorizontal: 10,
          }}
        >
          {/* <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}> */}
            <Icon source="google" size={20} color="red" />
            <Text style={{
              color: 'green',
              fontSize: 16,
              fontWeight: '500',
              marginLeft: 8,
            }}>
              Sign in with Google
            </Text>
          {/* </View> */}
        </Button>
      </View>
    </LinearGradient>
    </View>
  );
}