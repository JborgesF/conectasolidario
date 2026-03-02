import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddDonationScreen({ navigation }) {
  const [item, setItem] = useState('');

  async function saveDonation() {
    const stored = await AsyncStorage.getItem('donations');
    const donations = stored ? JSON.parse(stored) : [];

    const newDonation = {
      id: Date.now().toString(),
      item,
      status: 'Disponível'
    };

    donations.push(newDonation);
    await AsyncStorage.setItem('donations', JSON.stringify(donations));

    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Ex: Casaco tamanho M"
        style={styles.input}
        onChangeText={setItem}
      />
      <Button title="Salvar Doação" onPress={saveDonation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10 }
});
