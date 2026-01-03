import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native"
import { Button, Card } from "react-native-paper"
import { useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';


const DashCard = ({ title, action }) => {
    const [isVisible, setIsVisible] = useState(false);
    const router = useRouter();
    return (
        <View style={{ marginBottom: 10, backgroundColor: '#141326', shadowColor: 'red', borderRadius: 10, elevation: 50 }}>

            <Card style={{ backgroundColor: '#7e66abc0', color: 'white', borderRadius: 10 }}>
                <LinearGradient
                    colors={[ '#2a1b4a', '#4a2b5a']}
                    locations={[0, 0.6, 0.8]}
                    style={{borderRadius: 10 ,elevation:10}}
                >
                  
                    <Card.Title 
                        title={title} 
                        
                        subtitle={
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                <Text style={{ color: 'white',marginRight:20 }}>{isVisible ? "$2000" : "••••"}</Text>
                                <MaterialCommunityIcons 
                                    name={isVisible ? "eye" : "eye-off"} 
                                    size={16} 
                                    color="white" 
                                    onPress={() => setIsVisible(!isVisible)}
                                />
                            </View>
                        }
                        titleStyle={{ color: 'white', fontWeight: '900', margin: 0, padding: 0 }} 
                        subtitleStyle={{ color: 'white' }} 
                    />
                    
                   <View style={{ padding: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ color: 'white', fontSize: 14 }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Text>
                     <Card.Actions>
                        <Button onPress={() => router.push('/(tabs)/wallet')} style={{color: 'white'}}><Text style={{color: 'white'}}>View Details</Text></Button>
                    </Card.Actions>
                   </View>
                    
                </LinearGradient>
            </Card>

        </View>
    )
}

export default DashCard;