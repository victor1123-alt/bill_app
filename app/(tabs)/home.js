import { View, Text } from 'react-native';
import { Button, Card, Icon } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DashCard from '../../components/DashCard';
import ActivityBox from '../../components/ActivityBox';

export default function Home() {
  const insets = useSafeAreaInsets()
  return (
    <View style={{ flex: 1, backgroundColor: '#141326', padding: 20 }}>
    {/* <LinearGradient
      colors={['#141326', '#2a1b4a', '#4a2b5a']}
      locations={[0, 0.6, 0.8]}
      style={{ flex: 1, padding: 20 }}
    > */}
    {/* <View style={{padding:10, display:"flex",flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
      <Icon source="menu" size={20} color='white'></Icon>
       <Text style={{ fontSize: 24, marginBottom: 20, color: 'white',paddingTop:10 }}>VTU Services</Text>

    </View> */}
      <DashCard title="Available balance" action={() => {}} />
      <ActivityBox />
    {/* </LinearGradient> */}
    </View>
  );
}