import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { collection, query, where, onSnapshot, deleteDoc, doc, addDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import { db } from '../../firebaseConfig';
import { useAuth } from '../../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../../components/CustomButton';

interface Order {
  id: string;
  foodName: string;
  quantity: number;
  price: number;
  orderTime: any;
  userId: string;
}

export default function OrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingOrder, setAddingOrder] = useState(false);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid),
      orderBy('orderTime', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedOrders: Order[] = [];
      snapshot.forEach((doc) => {
        fetchedOrders.push({
          id: doc.id,
          ...doc.data()
        } as Order);
      });
      setOrders(fetchedOrders);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching orders:", error);
      Alert.alert("Error", "Could not fetch orders. " + error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addTestOrder = async () => {
    if (!user) return;
    setAddingOrder(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        foodName: "Margherita Pizza (Test)",
        quantity: 1,
        price: 12.99,
        orderTime: serverTimestamp(),
      });
      Alert.alert("Success", "Order added successfully!");
    } catch (error: any) {
      Alert.alert("Error", "Failed to add order: " + error.message);
    } finally {
      setAddingOrder(false);
    }
  };

  const deleteOrder = (id: string) => {
    Alert.alert("Delete Order", "Are you sure you want to delete this order?", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Delete", 
        style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, 'orders', id));
          } catch (error: any) {
            Alert.alert("Error", "Failed to delete order: " + error.message);
          }
        }
      }
    ]);
  };

  const renderOrderItem = ({ item }: { item: Order }) => {
    const timeString = item.orderTime?.toDate 
      ? item.orderTime.toDate().toLocaleString() 
      : "Just now";

    return (
      <View style={styles.orderCard}>
        <View style={styles.orderInfo}>
          <Text style={styles.foodName}>{item.foodName}</Text>
          <Text style={styles.orderDetails}>Qty: {item.quantity} | Total: ${(item.price * item.quantity).toFixed(2)}</Text>
          <Text style={styles.orderTime}>{timeString}</Text>
        </View>
        <TouchableOpacity 
          style={styles.deleteButton} 
          onPress={() => deleteOrder(item.id)}
        >
          <Ionicons name="trash-outline" size={24} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#FF5A5F" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>
        <CustomButton 
          title="Place Test Order" 
          onPress={addTestOrder} 
          loading={addingOrder}
          type="primary"
        />
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={80} color="#ccc" />
          <Text style={styles.emptyText}>You haven't placed any orders yet.</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    gap: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  listContainer: {
    padding: 15,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  orderInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  orderDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  orderTime: {
    fontSize: 12,
    color: '#999',
  },
  deleteButton: {
    padding: 10,
    backgroundColor: '#ffe5e5',
    borderRadius: 10,
    marginLeft: 15,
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
