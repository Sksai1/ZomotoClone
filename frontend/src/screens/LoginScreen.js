import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
function LoginScreen({navigation}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin(){

    try{
      const userCredentails = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    )

    const user = userCredentails.user

    Alert.alert('login success')
    navigation.replace('itemScreen')
    }
    catch(error){
      Alert.alert('login failed' , error.mesage)
    }
    
  }
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>zomato</Text>
        <Text style={styles.tagline}>Food you love, delivered fast</Text>
      </View>

      {/* Login Card */}
      <View style={styles.card}>
        {/* Email */}
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={22} color="#ff2e63" />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password */}
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={22} color="#ff2e63" />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#999"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Sign In */}
        <TouchableOpacity style={styles.signInBtn} onPress={handleLogin}>
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>

        {/* Divider */}
        <Text style={styles.newUserText}>New user?</Text>

        {/* Create Account */}
        <TouchableOpacity style={styles.createBtn} onPress={ () => navigation.navigate('register') }>
          <Text style={styles.createText}>Create New Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff5f7',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },

  logoText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ff2e63', // Zomato red vibe
    letterSpacing: 1,
  },

  tagline: {
    marginTop: 6,
    fontSize: 14,
    color: '#777',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 22,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff0f3',
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ffe3ea',
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#333',
    paddingVertical: 12,
  },

  signInBtn: {
    backgroundColor: '#ff2e63',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#ff2e63',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  signInText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  newUserText: {
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 6,
    color: '#777',
  },

  createBtn: {
    borderWidth: 1.5,
    borderColor: '#ff2e63',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },

  createText: {
    color: '#ff2e63',
    fontSize: 15,
    fontWeight: '600',
  },
});