// Importamos React y el hook useState.
// useState es necesario porque el componente tiene un estado variable:
// el mensaje de texto que cambia cada vez que se presiona un botón.
import React, { useState } from 'react';

// Importamos los componentes necesarios de React Native:
// - View: contenedor genérico para agrupar elementos.
// - Text: componente para mostrar texto.
// - Pressable: botón moderno que detecta el evento "presionar" (onPress).
// - StyleSheet: para definir estilos de forma organizada.
import { View, Text, Pressable, StyleSheet } from 'react-native';

// Exportamos el componente. Representa la Parte 1 del taller: Uso de Botones.
export default function ButtonsScreen() {
  // Declaramos el estado 'message'. Empieza con el texto inicial.
  // setMessage es la función que usamos para cambiarlo.
  const [message, setMessage] = useState('Presiona un botón para ver el mensaje aquí.');

  return (
    // View principal que envuelve todo el contenido de la pantalla
    <View style={styles.container}>
      {/* Título principal de la pantalla */}
      <Text style={styles.title}>Parte 1 - Uso de Botones</Text>

      {/* Descripción breve de qué hace esta pantalla */}
      <Text style={styles.subtitle}>Cada botón tiene un estilo diferente y cambia el mensaje al presionarse.</Text>

      {/* ---- BOTÓN 1: Azul (estilo primario) ---- */}
      {/* onPress recibe una función flecha que llama a setMessage con el texto nuevo */}
      <Pressable
        style={styles.buttonPrimary}
        onPress={() => setMessage('Botón azul presionado')}
      >
        <Text style={styles.buttonText}>Botón Azul</Text>
      </Pressable>

      {/* ---- BOTÓN 2: Verde (estilo secundario) ---- */}
      {/* Mismo principio pero con diferente color de fondo y diferente mensaje */}
      <Pressable
        style={styles.buttonSecondary}
        onPress={() => setMessage('Botón verde presionado')}
      >
        <Text style={styles.buttonText}>Botón Verde</Text>
      </Pressable>

      {/* ---- BOTÓN 3: Rojo (estilo de alerta o peligro) ---- */}
      {/* Mismo principio. Los tres botones usan onPress para cambiar el mismo estado. */}
      <Pressable
        style={styles.buttonDanger}
        onPress={() => setMessage('Botón rojo presionado')}
      >
        <Text style={styles.buttonText}>Botón Rojo</Text>
      </Pressable>

      {/* Caja que muestra el mensaje. Su contenido cambia según el botón presionado. */}
      <View style={styles.messageBox}>
        <Text style={styles.messageLabel}>Resultado del evento onPress:</Text>
        {/* El texto entre llaves {} interpola el valor actual del estado 'message' */}
        <Text style={styles.message}>{message}</Text>
      </View>
    </View>
  );
}

// Estilos del componente organizados con StyleSheet.create()
const styles = StyleSheet.create({
  // Contenedor principal: ocupa toda la pantalla con padding para los bordes
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f4f7fb',
  },
  // Estilo del título principal
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f6aa5',
    marginBottom: 8,
  },
  // Estilo del texto descriptivo debajo del título
  subtitle: {
    fontSize: 14,
    color: '#4b6270',
    marginBottom: 28,
    lineHeight: 20,
  },
  // Botón 1: fondo azul para acción principal
  buttonPrimary: {
    backgroundColor: '#1f6aa5', // Azul corporativo
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,           // Sombra en Android
    shadowColor: '#1f6aa5',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  // Botón 2: fondo verde para acción secundaria o confirmación
  buttonSecondary: {
    backgroundColor: '#2e7d32', // Verde oscuro
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#2e7d32',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  // Botón 3: fondo rojo para acciones de alerta o peligro
  buttonDanger: {
    backgroundColor: '#c62828', // Rojo oscuro
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 28,
    elevation: 3,
    shadowColor: '#c62828',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  // Texto blanco que va dentro de cualquiera de los tres botones
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  // Tarjeta blanca donde se muestra el resultado del onPress
  messageBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 2,
  },
  // Etiqueta pequeña encima del mensaje dinámico
  messageLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // El texto del mensaje que cambia al presionar los botones
  message: {
    fontSize: 16,
    color: '#1f2d3d',
    lineHeight: 22,
  },
});
