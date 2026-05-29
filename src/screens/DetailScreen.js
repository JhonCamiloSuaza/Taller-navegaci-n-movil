// DetailScreen.js
// Esta pantalla demuestra la navegación tipo Stack.
// Solo es accesible navegando desde HomeScreen con navigation.navigate('Detail').
// El botón de retroceso que aparece en el header (la flecha ←) es automático del Stack Navigator.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de Detalle</Text>
      {/* Texto explicativo del propósito de esta pantalla dentro del taller */}
      <Text style={styles.text}>
        Esta pantalla demuestra la navegación Stack. Puedes regresar a la pantalla anterior usando el botón de retroceso en el header.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f7fb',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f6aa5',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#3b4d63',
    lineHeight: 24,
  },
});
