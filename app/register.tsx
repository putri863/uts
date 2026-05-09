import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HalamanDaftar() {
  const router = useRouter();

  return (
    <View style={styles.wadah}>
      <Text style={styles.judul}>PENDAFTARAN</Text>
      
      <TextInput style={styles.kotakInput} placeholder="Nama Lengkap" />
      <TextInput style={styles.kotakInput} placeholder="Email" />
      <TextInput style={styles.kotakInput} placeholder="Password" secureTextEntry={true} />
      
      <Button title="DAFTAR SEKARANG" onPress={() => {}} />
      
      <View style={{ marginTop: 10 }}>
        <Button title="KEMBALI" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wadah: { 
    flex: 1, 
    padding: 20, 
    justifyContent: 'center',
    alignItems: 'center'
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
    width: '100%'
  }
});