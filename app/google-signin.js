import { View, Text, Alert } from 'react-native';
import { Button } from 'react-native-paper';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

export default function GoogleSignIn() {
  const insets = useSafeAreaInsets();

  const handleGoogleSignIn = async () => {
    try {
      // For now, show a placeholder alert
      // In a real implementation, you would configure Google OAuth
      Alert.alert(
        'Google Sign In',
        'Google OAuth integration would be implemented here.\n\nThis would typically:\n• Redirect to Google OAuth\n• Handle the authentication response\n• Store user tokens\n• Navigate to the main app',
        [
          { text: 'OK', onPress: () => router.push('/home') },
          { text: 'Skip for now', style: 'cancel' }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Google');
    }
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#141326',
      paddingTop: insets.top,
      paddingBottom: insets.bottom
    }}>
      <LinearGradient
        colors={['#141326', '#2a1b4a', '#4a2b5a']}
        locations={[0, 0.6, 0.8]}
        style={{ flex: 1, justifyContent: 'center', padding: 20 }}
      >
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <Text style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: 'white',
            marginBottom: 10
          }}>
            Sign in with Google
          </Text>
          <Text style={{
            fontSize: 16,
            color: '#ccc',
            textAlign: 'center',
            lineHeight: 24
          }}>
            Continue with your Google account to access VTU services
          </Text>
        </View>

        <Button
          mode="outlined"
          onPress={handleGoogleSignIn}
          style={{
            borderColor: '#4285F4',
            borderWidth: 1,
            backgroundColor: 'white',
            borderRadius: 4,
            marginBottom: 20,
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
              Continue with Google
            </Text>
          </View>
        </Button>

        <Button
          mode="text"
          onPress={() => router.back()}
          style={{ marginTop: 10 }}
          labelStyle={{ color: '#ccc' }}
        >
          Back to Login
        </Button>
      </LinearGradient>
    </View>
  );
}
