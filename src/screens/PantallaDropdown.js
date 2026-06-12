import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import useCountryPicker from '../hooks/useCountryPicker';
import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';
import TarjetaContenido from '../components/TarjetaContenido';

// CAPA: Presentación (View) — src/screens/PantallaDropdown.js
// PROPÓSITO: Selector de países que muestra la opción elegida en tiempo real.
// ARQUITECTURA / SOLID: Cumple con Inversión de Dependencias (D) y Responsabilidad Única (S).
//   Los datos estáticos provienen de constants/ y el estado lógico está delegado a hooks/useCountryPicker.js.

export default function PantallaDropdown() {
  const { countries, selectedValue, selectedLabel, handleValueChange } = useCountryPicker();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <CabeceraPantalla
        titulo="Parte 3 – Dropdown / Picker"
        subtitulo={`Selecciona un país del menú desplegable.\nFunciona de forma nativa.`}
      />

      <TarjetaContenido>
        <Text style={styles.pickerLabel}>Selecciona un país:</Text>

        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={selectedValue}
            onValueChange={handleValueChange}
            style={styles.picker}
            itemStyle={styles.pickerItem}
          >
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

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>País seleccionado:</Text>
        <Text style={styles.resultValue}>{selectedLabel}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: Colors.background,
    flexGrow: 1,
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
    overflow: 'hidden',
    backgroundColor: Colors.pickerBackground,
  },
  picker: {
    // Ajusta la altura según la visualización nativa de cada sistema operativo (iOS usa rueda, Android usa popup)
    ...Platform.select({
      android: { height: 55 },
      ios:     { height: 180 },
    }),
  },
  pickerItem: {
    // Evita texto invisible (blanco sobre fondo claro) en ruedas iOS
    fontSize: 16,
    color: Colors.textPrimary,
  },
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
    color: Colors.textOnDarkFaint,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textOnDark,
  },
});
