import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function HalamanLogin() {
  return (
    <View style={styles.wadah}>
      <Text style={styles.judul}>LOGIN</Text>
      
      <TextInput 
        style={styles.kotakInput} 
        placeholder="Email" 
      />
      <TextInput 
        style={styles.kotakInput} 
        placeholder="Password" 
        secureTextEntry={true} 
      />
      
      <Button title="MASUK" onPress={() => {}} />

      <View style={styles.pilihan}>
        <Link href="/register">Daftar Akun Baru</Link>
        <Link href="/reset-password">Lupa Password</Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wadah: { 
    flex: 1, 
    padding: 20, 
    justifyContent: 'center',
    alignItems: 'center' // Ini untuk membuat semua ke tengah
  },
  judul: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  kotakInput: { 
    borderWidth: 1, 
    padding: 10, 
    marginBottom: 10,
    width: '100%' // Agar kotak input tetap lebar
  },
  pilihan: { 
    marginTop: 20, 
    gap: 10,
    alignItems: 'center' 
  }
});