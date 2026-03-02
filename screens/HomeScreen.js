import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [donations, setDonations] = useState([]);

  async function loadDonations() {
    const stored = await AsyncStorage.getItem('donations');
    if (stored) setDonations(JSON.parse(stored));
  }

  async function updateStatus(id) {
    const updated = donations.map(d =>
      d.id === id
        ? { ...d, status: d.status === 'Disponível' ? 'Entregue' : 'Disponível' }
        : d
    );
    setDonations(updated);
    await AsyncStorage.setItem('donations', JSON.stringify(updated));
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadDonations);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Button title="Nova Doação" onPress={() => navigation.navigate('Nova Doação')} />

      <FlatList
        data={donations}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => updateStatus(item.id)}>
            <View style={styles.card}>
              <Text>{item.item}</Text>
              <Text>Status: {item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: {
    padding: 15,
    marginVertical: 8,
    backgroundColor: '#f2f2f2',
    borderRadius: 5
  }
});
