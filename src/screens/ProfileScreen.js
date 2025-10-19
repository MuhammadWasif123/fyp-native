import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useAuth } from '@context/AuthContext';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.line}>Name: {user?.name || '-'}</Text>
      <Text style={styles.line}>Email: {user?.email || '-'}</Text>
      <Pressable style={styles.button} onPress={logout}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:{ flex:1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  line: { marginBottom: 6 },
  button: { marginTop: 20, backgroundColor: '#ef4444', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' }
});