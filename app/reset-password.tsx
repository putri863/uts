import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HalamanReset() {
  const router = useRouter();

  return (
    <View style={styles.wadah}>
      <Text style={styles.judul}>GANTI PASSWORD</Text>
      
      <TextInput 
        style={styles.kotakInput} 
        placeholder="Password Baru" 
        secureTextEntry={true} 
      />
      <TextInput 
        style={styles.kotakInput} 
        placeholder="Ulangi Password Baru" 
        secureTextEntry={true} 
      />
      
      <Button title="SIMPAN PASSWORD" onPress={() => router.replace('/')} />
      
      <View style={{ marginTop: 10 }}>
        <Button title="BATAL" onPress={() => router.back()} />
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