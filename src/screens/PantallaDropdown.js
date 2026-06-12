// CAPA: Presentación (View) — src/screens/PantallaDropdown.js
// QUÉ HACE: Muestra un selector de países. Al elegir uno, lo muestra en la tarjeta azul.
// ARQUITECTURA por capas:
//   - Los DATOS (lista de países) están en src/constants/countries.js
//   - La LÓGICA (qué país está seleccionado) está en src/hooks/useCountryPicker.js
//   - Esta pantalla SOLO muestra la interfaz (no sabe nada de lógica ni datos)
// PRINCIPIO SOLID: S (Responsabilidad Única) — cada archivo hace UNA sola cosa.
// COMPATIBILIDAD: Android → dropdown (lista que cae). iOS → rueda giratoria (wheel).

import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
// Platform: detecta si corre en Android o iOS para aplicar estilos distintos al Picker.

import { Picker } from '@react-native-picker/picker';
// Picker: componente de selección NATIVO.
//   En Android → menú desplegable.
//   En iOS     → rueda giratoria (igual a la del reloj/alarma del iPhone).

import useCountryPicker from '../hooks/useCountryPicker';
// Este hook contiene TODA la lógica: qué país está seleccionado, cómo actualizarlo.
// Al usarlo aquí, la pantalla no necesita saber CÓMO funciona, solo usa los resultados.

import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';
import TarjetaContenido from '../components/TarjetaContenido';

export default function PantallaDropdown() {

  // Desestructuramos lo que necesitamos del hook:
  //   countries       → arreglo de países para generar los Picker.Item
  //   selectedValue   → el 'value' del país actualmente elegido (ej: 'colombia')
  //   selectedLabel   → el texto legible para el usuario (ej: 'Colombia')
  //   handleValueChange → función que se llama cada vez que el usuario elige un país
  const { countries, selectedValue, selectedLabel, handleValueChange } = useCountryPicker();

  return (
    // ScrollView: garantiza que si la pantalla es pequeña, el usuario pueda hacer scroll
    <ScrollView contentContainerStyle={styles.container}>

      {/* Encabezado reutilizable: mismo componente en todas las pantallas del taller */}
      <CabeceraPantalla
        titulo="Parte 3 – Dropdown / Picker"
        subtitulo={`Selecciona un país del menú desplegable.\nFunciona de forma nativa.`}
      />

      {/* TarjetaContenido: caja blanca con sombra que envuelve el Picker */}
      <TarjetaContenido>

        <Text style={styles.pickerLabel}>Selecciona un país:</Text>

        {/* pickerWrapper: le da bordes redondeados y fondo azul pálido al área del Picker.
            overflow:'hidden' es OBLIGATORIO: sin esto, el Picker ignoraría el borderRadius
            y sus esquinas quedarían cuadradas aunque el contenedor las tenga redondeadas. */}
        <View style={styles.pickerWrapper}>

          {/* selectedValue: le dice al Picker cuál opción está marcada actualmente */}
          {/* onValueChange: se ejecuta cuando el usuario elige un país → actualiza el estado */}
          {/* itemStyle: FIX para iOS — sin color explícito, el texto de la rueda puede
              aparecer blanco sobre fondo claro (invisible). En Android no tiene efecto. */}
          <Picker
            selectedValue={selectedValue}
            onValueChange={handleValueChange}
            style={styles.picker}
            itemStyle={styles.pickerItem}
          >
            {/* .map() genera un Picker.Item por cada país del arreglo.
                key → identificador único requerido por React.
                label → texto que el usuario ve.
                value → valor interno que se guarda en el estado al seleccionar. */}
            {countries.map((country) => (
              <Picker.Item
                key={country.value}
                label={country.label}
                value={country.value}
              />
            ))}
          </Picker>

        </View>
      </TarjetaContenido>

      {/* Tarjeta azul de resultado: muestra el nombre del país seleccionado */}
      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>País seleccionado:</Text>
        {/* selectedLabel se actualiza automáticamente al cambiar el estado en el hook */}
        <Text style={styles.resultValue}>{selectedLabel}</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 24,
    backgroundColor: Colors.background,
    flexGrow: 1, // Permite que el ScrollView ocupe toda la pantalla aunque el contenido sea corto
  },

  pickerLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 10,
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    overflow: 'hidden',               // CRÍTICO: sin esto el Picker ignora el borderRadius
    backgroundColor: Colors.pickerBackground,
  },

  picker: {
    // Platform.select(): aplica el valor correcto según el sistema operativo
    // Android necesita altura fija de 55dp para que el dropdown sea visible
    // iOS necesita 180dp porque la rueda muestra 3 opciones simultáneamente
    ...Platform.select({
      android: { height: 55 },
      ios:     { height: 180 },
    }),
  },

  pickerItem: {
    // Solo tiene efecto en iOS: define el estilo del texto dentro de la rueda.
    // Sin 'color' explícito → texto blanco invisible sobre fondo claro en iPhone.
    fontSize: 16,
    color: Colors.textPrimary,
  },

  // Tarjeta azul que muestra el resultado de la selección
  resultCard: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 22,
    alignItems: 'center',
    elevation: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },

  resultLabel: {
    fontSize: 13,
    color: Colors.textOnDarkFaint,  // Blanco semitransparente: jerarquía visual secundaria
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },

  resultValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textOnDark,       // Blanco puro: destacado sobre el fondo azul
  },
});
