// CAPA: Componentes Reutilizables — src/components/BotonAccion.js
// QUÉ HACE: Botón táctil con color personalizable, sombra y texto blanco.
// POR QUÉ EXISTE: El mismo patrón de botón (color + sombra + texto blanco) se usa
//   en PantallaBotones, PantallaModal y PantallaCalculadora.
//   Sin este componente, ese código JSX se copiaría 5+ veces.
//   Con él, cualquier pantalla crea un botón con UNA sola línea de JSX.
// PRINCIPIO SOLID: O (Abierto/Cerrado) — el componente está cerrado para modificación
//   pero abierto para extensión: cambiar el color, texto o acción no requiere
//   editar este archivo; se hace desde la pantalla que lo usa, via props.

import { Pressable, StyleSheet, Text } from 'react-native';
// Pressable: componente táctil moderno de React Native.
//   Detecta el evento onPress y lo ejecuta al soltar el dedo.

import Colors from '../constants/colors';

// Props:
//   texto       → texto visible del botón (ej: "Abrir Modal")
//   onPress     → función que se ejecuta al presionar (ej: () => setVisible(true))
//   color       → color de fondo (ej: '#c62828' para rojo)
//   estiloExtra → estilos adicionales opcionales (ej: { marginBottom: 16 })
export default function BotonAccion({ texto, onPress, color, estiloExtra }) {
  return (
    // Los arreglos de estilos en React Native se fusionan de izquierda a derecha.
    // El último puede sobreescribir al anterior si tienen la misma propiedad.
    <Pressable
      style={[
        styles.boton,               // Estilo base: padding, borderRadius, alineación
        { backgroundColor: color }, // Color dinámico: viene de la prop 'color'
        { shadowColor: color },     // La sombra tiene el mismo color del botón (efecto glow)
        estiloExtra,                // Estilos extra opcionales del padre (ej: marginBottom)
      ]}
      onPress={onPress}
    >
      {/* Texto siempre blanco: contrasta con cualquier color de fondo oscuro */}
      <Text style={styles.textoBoton}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  boton: {
    paddingVertical: 16,                    // Altura cómoda del área táctil
    borderRadius: 12,
    alignItems: 'center',                   // Centra el texto horizontalmente
    elevation: 3,                           // Sombra en Android
    shadowOpacity: 0.3,                     // Intensidad de la sombra en iOS
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  textoBoton: {
    color: Colors.textOnDark, // Blanco puro de la paleta centralizada
    fontWeight: '700',
    fontSize: 16,
  },
});
