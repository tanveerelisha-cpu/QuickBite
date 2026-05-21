import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useFavorites } from '../../context/FavoritesContext';
import FoodCard from '../../components/FoodCard';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import CustomButton from '../../components/CustomButton';

export default function FavoritesScreen() {
  const { favorites, removeFavorite, clearFavorites } = useFavorites();
  const router = useRouter();

  const handleClearAll = () => {
    Alert.alert(
      "Clear Favorites",
      "Are you sure you want to remove all favorite foods?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Clear All", 
          style: "destructive",
          onPress: clearFavorites 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Favorites</Text>
        {favorites.length > 0 && (
          <TouchableOpacity onPress={handleClearAll} style={styles.clearBtn}>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={80} color="#ccc" />
          <Text style={styles.emptyText}>You haven't added any favorites yet.</Text>
          <CustomButton 
            title="Explore Food" 
            onPress={() => router.push('/(tabs)/dashboard' as any)} // To be updated to API tab later
            style={{ marginTop: 20 }}
          />
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <FoodCard
              item={item}
              isFavorite={true}
              onToggleFavorite={() => removeFavorite(item.id)}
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
      )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  clearBtn: {
    padding: 8,
    backgroundColor: '#ffe5e5',
    borderRadius: 8,
  },
  clearText: {
    color: '#FF3B30',
    fontWeight: '600',
  },
  listContainer: {
    padding: 15,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emptyText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
