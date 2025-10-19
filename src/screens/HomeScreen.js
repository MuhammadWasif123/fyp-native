import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import api from '@api/client';

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    try {
      // Adjust endpoint to match your backend (e.g., '/posts' or '/products')
      const { data } = await api.get('/items');
      setItems(Array.isArray(data) ? data : (data?.items || []));
    } catch (e) {
      console.warn(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={items}
        keyExtractor={(item, idx) => String(item.id ?? idx)}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => navigation.navigate('Detail', { item })}>
            <Text style={styles.title}>{item.title || item.name || 'Untitled'}</Text>
            <Text numberOfLines={2} style={styles.sub}>{item.description || ''}</Text>
          </Pressable>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        contentContainerStyle={{ padding: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  row: { padding: 12, backgroundColor: '#fff', borderRadius: 10, elevation: 1 },
  sep: { height: 8 },
  title: { fontSize: 16, fontWeight: '600' },
  sub: { color: '#4b5563', marginTop: 4 }
});