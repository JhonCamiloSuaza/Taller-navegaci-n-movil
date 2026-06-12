// src/screens/PantallaDetalle.js
// Pantalla de Detalle — demuestra la navegación tipo Stack (pila).


// Importamos React, que es necesario para poder escribir y mostrar componentes en pantalla.

// Importamos View (contenedor), Text (etiqueta de texto) y StyleSheet (estilos).
import { StyleSheet, Text, View } from 'react-native';

// Importamos la paleta de colores global centralizada para mantener la coherencia visual.
import Colors from '../constants/colors';

// Definimos y exportamos la función del componente de pantalla en español.
export default function PantallaDetalle() {
  return (
    // Contenedor principal con flex 1 para ocupar toda la pantalla y estilos aplicados.
    <View style={styles.container}>

      {/* Título de la sección con estilo destacado en negrita y color azul */}
      <Text style={styles.title}>Pantalla de Detalle</Text>

      {/* Texto de explicación detallada sobre el funcionamiento del Stack Navigator */}
      <Text style={styles.text}>
        Esta pantalla demuestra la navegación Stack (pila). Puedes regresar a la
        pantalla anterior usando el botón de retroceso (←) que aparece automáticamente
        en el header generado por el Stack Navigator.
      </Text>

    </View>
  );
}


// DECLARACIÓN DE ESTILOS DETALLADOS LÍNEA POR LÍNEA

const styles = StyleSheet.create({
  // Estilo del contenedor principal
  container: {
    flex: 1,                             // Hace que el contenedor ocupe el 100% de la pantalla
    padding: 20,                         // Añade un margen interno de 20dp a todos los lados
    backgroundColor: Colors.background, // Asigna el fondo gris azulado claro definido en colors.js
  },
  // Estilo del título principal
  title: {
    fontSize: 24,                        // Define el tamaño de letra grande
    fontWeight: '700',                   // Aplica texto en negrita (700 es bold estándar)
    color: Colors.primary,               // Asigna el color azul primario de la paleta centralizada
    marginBottom: 12,                    // Genera separación inferior de 12dp con el texto
  },
  // Estilo del párrafo descriptivo
  text: {
    fontSize: 16,                        // Define un tamaño de letra estándar y legible
    color: Colors.textSecondary,         // Asigna el color gris azulado secundario de colors.js
    lineHeight: 24,                      // Define altura de línea de 24dp para facilitar la lectura
  },
});
