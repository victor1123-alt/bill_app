import { Redirect } from 'expo-router';

export default function Home() {
  console.log("hello");
  
  return <Redirect href="/(tabs)/home" />

}