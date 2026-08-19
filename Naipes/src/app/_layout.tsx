import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTintColor: '#1C1C1E',          // Cor do título no topo
        tabBarActiveTintColor: '#007AFF',    // Cor da aba selecionada
        tabBarInactiveTintColor: '#8E8E93',  // Cor das abas inativas
      }}
    >
      {/* Item Home / Início */}
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: 'Início',
          title: '🎴 Início',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Item Naipe de Espadas */}
      <Tabs.Screen
        name="espadas"
        options={{
          tabBarLabel: 'Espadas',
          title: 'Naipe de Espadas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="shield-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Item Naipe de Paus */}
      <Tabs.Screen
        name="paus"
        options={{
          tabBarLabel: 'Paus',
          title: 'Naipe de Paus',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="leaf-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Item Naipe de Copas */}
      <Tabs.Screen
        name="copas"
        options={{
          tabBarLabel: 'Copas',
          title: 'Naipe de Copas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Item Naipe de Ouros */}
      <Tabs.Screen
        name="ouros"
        options={{
          tabBarLabel: 'Ouros',
          title: 'Naipe de Ouros',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="diamond-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}