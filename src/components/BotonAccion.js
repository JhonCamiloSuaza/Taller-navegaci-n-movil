import { Pressable, StyleSheet, Text } from 'react-native';
import Colors from '../constants/colors';

// CAPA: Componentes Reutilizables — src/components/BotonAccion.js
// PROPÓSITO: Botón táctil con color, sombra y texto configurables.
// ARQUITECTURA / SOLID: Cumple con Abierto/Cerrado (O). Es extensible en apariencia y acción
//   a través de props sin necesidad de modificar el código interno del componente.

export default function BotonAccion({ texto, onPress, color, estiloExtra }) {
  return (
    <Pressable
      style={[
        styles.boton,
        { backgroundColor: color },
        { shadowColor: color },
        estiloExtra,
      ]}
      onPress={onPress}
    >
      <Text style={styles.textoBoton}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  textoBoton: {
    color: Colors.textOnDark,
    fontWeight: '700',
    fontSize: 16,
  },
});
