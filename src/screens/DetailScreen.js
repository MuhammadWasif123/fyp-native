import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  const { item } = route.params || {};
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{item?.title || item?.name || 'Detail'}</Text>
      <Text style={styles.body}>{item?.description || JSON.stringify(item, null, 2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex:1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  body: { fontSize: 14, color: '#111827' }
});