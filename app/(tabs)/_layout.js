import React, { use, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { PaperProvider, Appbar, Portal, Modal, Drawer } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const router = useRouter();

  function openDrawer() {
    setDrawerVisible(true);
  }
  function closeDrawer() {
    setDrawerVisible(false);
  }
  function navigateTo(path) {
    closeDrawer();
    router.push(path);
  }

  const insets = useSafeAreaInsets();
  return (
    <PaperProvider>
      <Appbar.Header style={[styles.appbar,{ display:"flex",flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingLeft:10,}]}>
        <Appbar.Action icon="menu" color="white" onPress={openDrawer} />
        <Appbar.Content title="Welcome Victormk" titleStyle={styles.appbarTitle} />
      </Appbar.Header>
     
      <Portal>
        <Modal
          visible={drawerVisible}
          onDismiss={closeDrawer}
          contentContainerStyle={styles.drawerContainer}
        >
          <View style={styles.drawerInner}>
            <Drawer.Section>
              <Drawer.Item
                label="Home"
                icon="home-outline"
                style={{ backgroundColor: '#141326' }}
                labelStyle={{ color: 'white' }}
                onPress={() => navigateTo('/(tabs)/home')}
              />
              <Drawer.Item
                label="Activities"
                icon="run"
                style={{ backgroundColor: '#141326', color: 'white' }}
                labelStyle={{ color: 'white' }}
                onPress={() => navigateTo('/activities')}
              />
              <Drawer.Item
                label="About"
                icon="information-outline"
                style={{ backgroundColor: '#141326' }}
                labelStyle={{ color: 'white' }}
                onPress={() => navigateTo('/about')}
              />
              <Drawer.Item
                label="Settings"
                icon="cog-outline"
                style={{ backgroundColor: '#141326' }}
                labelStyle={{ color: 'white' }}
                onPress={() => navigateTo('/settings')}
              />
              <Drawer.Item
                label="Profile"
                icon="account-outline"
                style={{ backgroundColor: '#141326' }}
                labelStyle={{ color: 'white' }}
                onPress={() => navigateTo('/(tabs)/profile')}
              />
            </Drawer.Section>
          </View>
        </Modal>
      </Portal>

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#141326',
            borderTopColor: '#2a1b4a',
          },
          tabBarActiveTintColor: '#e84040',
          tabBarInactiveTintColor: 'white',
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="home" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="account" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="wallet"
          options={{
            title: 'Wallet',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="wallet" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="transactionStat"
          options={{
            title: 'transactions',
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="chart-line" color={color} size={size} />
            ),
          }}
        />
        
      </Tabs>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  appbar: {
    backgroundColor: '#141320',
  },
  appbarTitle: {
    color: 'white',
  },
  drawerContainer: {
    backgroundColor: '#141326',
    width: 280,
    height: '100%',
    paddingTop: 20,
  },
  drawerInner: {
    flex: 1,
  },
});