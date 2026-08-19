import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function EspadasScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Ícone e Título do Naipe */}
      <Text style={[styles.simbolo, { color: '#1C1C1E' }]}>♠</Text>
      <Text style={styles.title}>Espadas</Text>

      {/* Descrição da tela */}
      <Text style={styles.description}>
        Esta é a tela exclusiva do naipe de Espadas.
      </Text>

      {/* Botão para voltar à tela anterior */}
      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    padding: 20,
  },
  simbolo: {
    fontSize: 96,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#636366',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});