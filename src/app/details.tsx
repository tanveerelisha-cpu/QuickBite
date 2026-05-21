import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export default function DetailsScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  
  const [loading, setLoading] = useState(false);

  const id = Number(params.id) || 0;
  const price = Number(params.price) || 0;
  
  const foodItem = {
    id,
    name: params.name as string,
    image: params.image as string,
    category: params.category as string,
    price,
    instructions: params.instructions as string,
  };

  const isFav = isFavorite(id);

  const toggleFavorite = () => {
    if (isFav) {
      removeFavorite(id);
    } else {
      addFavorite(foodItem);
    }
  };

  const handleOrder = async () => {
    if (!user) {
      Alert.alert('Authentication Required', 'Please login to place an order.');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        foodName: foodItem.name || 'Unknown Food',
        quantity: 1, // Defaulting to 1 for simplicity
        price: foodItem.price || 0,
        orderTime: serverTimestamp(),
      });
      Alert.alert('Order Placed', `${foodItem.name || 'Food'} has been added to your orders!`, [
        { text: 'View Orders', onPress: () => router.push('/(tabs)/orders' as any) },
        { text: 'Continue Exploring' }
      ]);
    } catch (error: any) {
      Alert.alert("Error", "Failed to place order: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: foodItem.image }} style={styles.image} />
        
        <View style={styles.detailsContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{foodItem.name}</Text>
            <TouchableOpacity onPress={toggleFavorite} style={styles.favBtn}>
              <Ionicons 
                name={isFav ? "heart" : "heart-outline"} 
                size={32} 
                color="#FF5A5F" 
              />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.category}>{foodItem.category}</Text>
          <Text style={styles.price}>${foodItem.price.toFixed(2)}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructions}>{foodItem.instructions || 'No instructions provided.'}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.bottomPrice}>${foodItem.price.toFixed(2)}</Text>
        </View>
        <CustomButton 
          title="Place Order" 
          onPress={handleOrder}
          loading={loading}
          style={styles.orderBtn}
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
  scrollContent: {
    paddingBottom: 100, // Space for bottom bar
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  detailsContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30, // Pull up over the image
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 10,
  },
  favBtn: {
    padding: 5,
  },
  category: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    marginBottom: 10,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF5A5F',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  instructions: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 35, // For safe area
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },
  priceContainer: {
    flex: 1,
  },
  totalText: {
    fontSize: 14,
    color: '#666',
  },
  bottomPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  orderBtn: {
    flex: 1.5,
    marginBottom: 0, // Override default margin
  },
});
