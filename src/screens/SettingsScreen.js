// SettingsScreen.js
// Pantalla de Configuración. Accesible desde dos lugares:
// 1. La pestaña "Config" del Bottom Tab Navigator (menú inferior).
// 2. El menú Drawer lateral.
// Junto con ProfileScreen, demuestra que el Bottom Tab puede tener
// pantallas completamente independientes del Stack principal.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>
      <Text style={styles.subtitle}>Opciones de la aplicación</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Contenedor centrado para mostrar el título en el medio de la pantalla
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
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
