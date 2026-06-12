import { StyleSheet, View } from 'react-native';
import Colors from '../constants/colors';

// CAPA: Componentes Reutilizables — src/components/TarjetaContenido.js
// PROPÓSITO: Tarjeta blanca con sombras y bordes redondeados que sirve como contenedor visual.
// ARQUITECTURA / SOLID: Cumple con la composición. Permite renderizar cualquier estructura
//   de elementos secundarios (children) de forma transparente.

export default function TarjetaContenido({ children, estiloExtra }) {
  return (
    <View style={[styles.tarjeta, estiloExtra]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
});
