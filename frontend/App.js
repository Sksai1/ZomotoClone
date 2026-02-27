import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import IntroScreen from './src/screens/IntroScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ItemCards from './src/Components/ItemCards';
import ItemScreen from './src/screens/ItemsScreen';
import MapScreen from './src/screens/MapScreen';
import AppNavigation from './src/navigation/AppNavigation';

export default function App() {
  return (
   <>
   <AppNavigation />
   </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
