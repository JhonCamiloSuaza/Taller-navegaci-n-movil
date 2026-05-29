// ProfileScreen.js
// Pantalla de Perfil. Es accesible desde dos lugares:
// 1. La pestaña "Perfil" del Bottom Tab Navigator (menú inferior).
// 2. El menú lateral Drawer (si se navega desde ahí).
// Demuestra que una misma pantalla puede ser accesible desde múltiples puntos de la app.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil de Usuario</Text>
      <Text style={styles.subtitle}>Pantalla accesible desde el Bottom Tab y el Drawer Menu</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Contenedor centrado tanto vertical como horizontalmente
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',   // Centra verticalmente
    alignItems: 'center',       // Centra horizontalmente
    backgroundColor: '#f4f7fb',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1f6aa5',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
