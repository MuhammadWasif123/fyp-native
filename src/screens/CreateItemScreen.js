import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import api from '@api/client';

export default function CreateItemScreen({ navigation }) {
  const [form, setForm] = useState({ title: '', description: '' });
  const onSubmit = async () => {
    try {
      // Adjust endpoint to match your backend create route
      const { data } = await api.post('/items', form);
      Alert.alert('Success', 'Created successfully');
      navigation.navigate('Home'); // will show under Tabs->Home
    } catch (e) {
      Alert.alert('Error', e?.response?.data?.message || e.message);
    }
  };
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Create Item</Text>
      <TextInput style={styles.input} placeholder="Title" value={form.title} onChangeText={(t)=>setForm(s=>({...s,title:t}))} />
      <TextInput style={[styles.input, {height: 120}]} multiline placeholder="Description" value={form.description} onChangeText={(t)=>setForm(s=>({...s,description:t}))} />
      <Pressable style={styles.button} onPress={onSubmit}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex:1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 12 },
  button: { backgroundColor: '#111827', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' }
});