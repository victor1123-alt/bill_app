import React from 'react'
import { Text, View, TouchableOpacity } from 'react-native'
import { Icon } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function ActivityBox() {
  const router = useRouter();
  const vtuIcons = ['📱', '↕️', '⚡', '📺', '⚽', '🎓'];

  const serviceDescriptions = ['Airtime', 'Data', 'Electricity', 'TV', 'Bets', 'Education'];

  const [activities, setActivities] = React.useState([
    { id: 1, type: 'Airtime Top-up', provider: 'MTN', amount: 2500, icon: '📱' },
    { id: 2, type: 'Data Purchase', provider: 'Airtel', amount: 1500, icon: '💳' },
    { id: 3, type: 'Electricity Bill', provider: 'PHCN', amount: 5000, icon: '⚡' },
    { id: 4, type: 'TV Subscription', provider: 'DStv', amount: 3000, icon: '📺' },
  ]);
  return (
    <View>
        
        <Text style={{ color: 'white',fontSize: 16, fontWeight: 'bold', marginTop:10 }}>ActivityBox Component</Text>
        <View style={{ height: 200, backgroundColor: '#2a1b4a', borderRadius: 10, marginTop: 10, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', alignItems: 'flex-start', width: '100%', paddingHorizontal: 10 }}>
            {vtuIcons.map((icon, index) => (
              <TouchableOpacity key={index} onPress={() => {
                const routes = ['/airtime-purchase', '/data-purchase', '/electricity', '/tv', '/bets', '/education'];
                router.push(routes[index]);
              }} style={{ width: '22%', aspectRatio: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 10 }}>
                <View style={{ width: '80%', height: '80%', backgroundColor: '#3d2b5c', borderRadius: 10, justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{ fontSize: 32 }}>{icon}</Text>
                  <Text style={{ fontSize: 10, color: '#999', marginTop: 4, textAlign: 'center' }}>{serviceDescriptions[index]}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={{ marginBottom: 15 }}>
        <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold', marginBottom: 10, marginTop:20}}>Recent Activity</Text>
        <View style={{ backgroundColor: '#2a1b4a', borderRadius: 10, padding: 12, marginBottom: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: '900' }}>Transaction</Text>
            </View>
            <Text style={{ color: '#888', fontSize: 12 }}>See all activities</Text>
          </View>
          {activities.map((activity) => (
            <View key={activity.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, backgroundColor: '#3d2b5c', borderRadius: 15, marginBottom: 6, paddingVertical:20, paddingHorizontal:10 }}>
              <View>
                <Text style={{ fontSize: 20 }}>{activity.icon}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={{ color: '#fff', fontSize: 13, fontWeight: '600' }}>{activity.type}</Text>
                <Text style={{ color: '#aaa', fontSize: 12 }}>{activity.provider} - ₦{activity.amount.toLocaleString()}</Text>
              </View>
            </View>
          ))}
        </View>
        </View>
    </View>
  )
}
