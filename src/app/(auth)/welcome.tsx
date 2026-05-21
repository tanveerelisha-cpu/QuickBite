import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import CustomButton from '../../components/CustomButton';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3143/3143643.png' }} 
          style={styles.logo} 
        />
        <Text style={styles.title}>QuickBite</Text>
        <Text style={styles.subtitle}>Fast, fresh food delivery at your doorsteps.</Text>
      </View>

      <View style={styles.footer}>
        <CustomButton 
          title="Login" 
          onPress={() => router.push('/(auth)/login' as any)} 
        />
        <CustomButton 
          title="Create an Account" 
          type="secondary"
          onPress={() => router.push('/(auth)/signup' as any)} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 30,
    paddingBottom: 50,
  },
});
