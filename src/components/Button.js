import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function Button({ title, onPress, disabled }) {
  return (
    <Pressable style={[styles.btn, disabled && { opacity: 0.6 }]} onPress={onPress} disabled={disabled}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: '#111827', padding: 12, borderRadius: 8, alignItems: 'center' },
  text: { color: 'white', fontWeight: '600' }
});