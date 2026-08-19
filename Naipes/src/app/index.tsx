import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, Href } from 'expo-router';

interface Naipe {
  id: string;
  nome: string;
  simbolo: string;
  cor: string;
  rota: Href;
}

const NAIPES: Naipe[] = [
  { id: '1', nome: 'Espadas', simbolo: '♠', cor: '#1C1C1E', rota: '/espada' },
  { id: '2', nome: 'Paus',    simbolo: '♣', cor: '#1C1C1E', rota: '/paus' },
  { id: '3', nome: 'Copas',   simbolo: '♥', cor: '#D32F2F', rota: '/copas' },
  { id: '4', nome: 'Ouros',   simbolo: '♦', cor: '#D32F2F', rota: '/ouro' },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎴 Clique em um Naipe</Text>

      <View style={styles.grid}>
        {NAIPES.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => router.push(item.rota)}
          >
            <Text style={[styles.simbolo, { color: item.cor }]}>
              {item.simbolo}
            </Text>
            <Text style={styles.nome}>{item.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#1C1C1E',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: 130,
    height: 140,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  simbolo: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  nome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3A3A3C',
    marginTop: 8,
  },
});