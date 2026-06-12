
// src/screens/PantallaPerfil.js
// Pantalla de Perfil de Usuario — demuestra el acceso multi-navegador.


// Importamos React, que es necesario para poder escribir y mostrar componentes en pantalla.

// Importamos View (layout), Text (textos) y StyleSheet (creación de estilos) de React Native.
import { StyleSheet, Text, View } from 'react-native';

// Importamos la paleta de colores centralizada para estandarizar el diseño visual.
import Colors from '../constants/colors';

// Definimos y exportamos la función del componente de pantalla en español.
export default function PantallaPerfil() {
  return (
    // Contenedor principal de la vista con alineaciones centradas.
    <View style={styles.container}>

      {/* Título de perfil con estilo destacado en negrita y color azul */}
      <Text style={styles.title}>Perfil de Usuario</Text>

      {/* Texto informativo secundario que explica cómo se accede a esta pantalla */}
      <Text style={styles.subtitle}>
        Pantalla accesible desde el Bottom Tab y el Drawer Menu
      </Text>

    </View>
  );
}

// DECLARACIÓN DE ESTILOS DETALLADOS LÍNEA POR LÍNEA

const styles = StyleSheet.create({
  // Estilo del contenedor principal centrado
  container: {
    flex: 1,                             // Expande la vista para ocupar el 100% de la pantalla
    padding: 20,                         // Añade margen interno de 20dp a todos los costados
    justifyContent: 'center',            // Centra verticalmente los elementos secundarios
    alignItems: 'center',                // Centra horizontalmente los elementos secundarios
    backgroundColor: Colors.background, // Asigna el fondo gris azulado claro definido en colors.js
  },
  // Estilo del título principal
  title: {
    fontSize: 26,                        // Tamaño de letra grande e importante
    fontWeight: '700',                   // Aplica texto en negrita (700 es bold estándar)
    color: Colors.primary,               // Asigna el color azul primario de la paleta centralizada
    marginBottom: 10,                    // Deja separación inferior de 10dp con el subtítulo
  },
  // Estilo del texto secundario
  subtitle: {
    fontSize: 16,                        // Tamaño medio legible
    color: Colors.textSecondary,         // Color gris azulado para textos de menor jerarquía
    textAlign: 'center',                 // Centra las líneas de texto horizontalmente
  },
});
