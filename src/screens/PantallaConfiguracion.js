
// src/screens/PantallaConfiguracion.js
// Pantalla de Configuración — demuestra la independencia del Tab Bar del Stack.

// Importamos React, que es necesario para poder escribir y mostrar componentes en pantalla.

// Importamos View, Text y la API de estilos StyleSheet de React Native.
import { StyleSheet, Text, View } from 'react-native';

// Importamos la paleta de colores global para coordinar el color de fondo y textos.
import Colors from '../constants/colors';

// Definimos y exportamos la función del componente de pantalla en español.
export default function PantallaConfiguracion() {
  return (
    // Contenedor principal alineado al centro de la pantalla.
    <View style={styles.container}>

      {/* Título de la pantalla en negrita */}
      <Text style={styles.title}>Configuración</Text>

      {/* Subtítulo informativo */}
      <Text style={styles.subtitle}>Opciones de la aplicación</Text>

    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DECLARACIÓN DE ESTILOS DETALLADOS LÍNEA POR LÍNEA
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // Estilo del contenedor centrado
  container: {
    flex: 1,                             // Hace que ocupe todo el espacio de pantalla
    padding: 20,                         // Margen interno de 20dp a todos los lados
    justifyContent: 'center',            // Centra verticalmente los elementos internos
    alignItems: 'center',                // Centra horizontalmente los elementos internos
    backgroundColor: Colors.background, // Fondo gris azulado claro definido en colors.js
  },
  // Estilo del título principal
  title: {
    fontSize: 26,                        // Tamaño de letra prominente
    fontWeight: '700',                   // Aplica texto en negrita (700 es bold estándar)
    color: Colors.primary,               // Asigna el color azul primario de la paleta centralizada
    marginBottom: 10,                    // Deja separación inferior de 10dp con el subtítulo
  },
  // Estilo del texto descriptivo secundario
  subtitle: {
    fontSize: 16,                        // Tamaño de letra medio
    color: Colors.textSecondary,         // Color gris azulado para textos de menor jerarquía
    textAlign: 'center',                 // Centra el texto en la pantalla
  },
});
