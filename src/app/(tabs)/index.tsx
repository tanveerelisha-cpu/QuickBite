import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import FoodCard from '../../components/FoodCard';
import SearchBar from '../../components/SearchBar';
import { Ionicons } from '@expo/vector-icons';

interface FoodItem {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  instructions: string;
}

interface Restaurant {
  id: string;
  name: string;
  address: string;
  rating: number;
  openingHours: string;
}

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loadingFoods, setLoadingFoods] = useState(true);
  const [loadingRestaurants, setLoadingRestaurants] = useState(true);

  useEffect(() => {
    fetchFoods();
    fetchRestaurants();
  }, []);

  const fetchFoods = async (query: string = '') => {
    setLoadingFoods(true);
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      const data = await response.json();
      
      if (data.meals) {
        const mappedFoods: FoodItem[] = data.meals.map((meal: any) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          category: meal.strCategory,
          image: meal.strMealThumb,
          price: Math.floor(Math.random() * 15) + 5.99, // MealDB doesn't have prices
          instructions: meal.strInstructions,
        }));
        setFoods(mappedFoods);
      } else {
        setFoods([]);
      }
    } catch (error) {
      console.error("Error fetching foods:", error);
      Alert.alert('Error', 'Failed to fetch food items.');
    } finally {
      setLoadingFoods(false);
    }
  };

  const fetchRestaurants = async () => {
    setLoadingRestaurants(true);
    try {
      const response = await fetch('https://randomuser.me/api/?results=5');
      const data = await response.json();
      
      if (data.results) {
        const mappedRestaurants: Restaurant[] = data.results.map((user: any) => ({
          id: user.login.uuid,
          name: `${user.name.last}'s Kitchen`,
          address: `${user.location.street.number} ${user.location.street.name}, ${user.location.city}`,
          rating: (Math.random() * 2 + 3).toFixed(1), // Random rating between 3.0 and 5.0
          openingHours: '10:00 AM - 11:00 PM'
        }));
        setRestaurants(mappedRestaurants);
      }
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    } finally {
      setLoadingRestaurants(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchFoods(searchQuery);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <View style={styles.restaurantCard}>
      <Ionicons name="restaurant-outline" size={24} color="#FF5A5F" />
      <View style={styles.restaurantInfo}>
        <Text style={styles.restaurantName}>{item.name}</Text>
        <Text style={styles.restaurantAddress}>{item.address}</Text>
        <View style={styles.restaurantFooter}>
          <Text style={styles.restaurantRating}>⭐ {item.rating}</Text>
          <Text style={styles.restaurantHours}>{item.openingHours}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>Find your favorite food</Text>
        <SearchBar 
          value={searchQuery} 
          onChangeText={setSearchQuery} 
          placeholder="Search for meals..." 
        />
      </View>

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Featured Restaurants</Text>
            </View>
            {loadingRestaurants ? (
              <ActivityIndicator size="small" color="#FF5A5F" style={{ margin: 20 }} />
            ) : (
              <FlatList
                horizontal
                data={restaurants}
                keyExtractor={(item) => item.id}
                renderItem={renderRestaurant}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              />
            )}

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Popular Meals</Text>
            </View>
            {loadingFoods && <ActivityIndicator size="large" color="#FF5A5F" style={{ margin: 20 }} />}
            {!loadingFoods && foods.length === 0 && (
              <Text style={styles.noResults}>No meals found for "{searchQuery}"</Text>
            )}
          </>
        }
        renderItem={({ item }) => (
          <FoodCard
            item={item as any}
            onPress={() => {
              router.push({
                pathname: '/details',
                params: { 
                  id: item.id, 
                  name: item.name, 
                  image: item.image, 
                  category: item.category, 
                  price: item.price, 
                  instructions: item.instructions 
                }
              });
            }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  listContainer: {
    padding: 15,
    paddingBottom: 30,
  },
  sectionHeader: {
    marginVertical: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  horizontalList: {
    paddingBottom: 15,
  },
  restaurantCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginRight: 15,
    width: 250,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  restaurantInfo: {
    marginLeft: 15,
    flex: 1,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  restaurantAddress: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  restaurantFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  restaurantRating: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FF5A5F',
  },
  restaurantHours: {
    fontSize: 12,
    color: '#999',
  },
  noResults: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666',
    fontSize: 16,
  },
});
