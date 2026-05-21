import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import CustomButton from '../../components/CustomButton';

export default function DashboardScreen() {
  const { user, signOut } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      
      <View style={styles.card}>
        <Text style={styles.welcomeText}>Welcome to QuickBite!</Text>
        <Text style={styles.emailText}>Logged in as: {user?.email}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>Your Favorite Foods will appear here.</Text>
      </View>

      <View style={styles.footer}>
        <CustomButton 
          title="Sign Out" 
          onPress={signOut} 
          type="secondary" 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  emailText: {
    fontSize: 14,
    color: '#666',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
  },
  footer: {
    paddingBottom: 20,
  },
});
