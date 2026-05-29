// Importamos React y useState para manejar la opción seleccionada en el Picker.
import React, { useState } from 'react';

// Platform: detecta si la app corre en iOS o Android. Útil para ajustes por plataforma.
import { View, Text, StyleSheet, Platform } from 'react-native';

// Picker: viene de una librería separada (@react-native-picker/picker) porque React Native
// eliminó este componente de su núcleo. Se instala aparte para tener compatibilidad nativa
// tanto en Android (menú desplegable) como en iOS (rueda de selección).
import { Picker } from '@react-native-picker/picker';

// Componente de la Parte 3 del taller: Dropdown / Picker.
export default function DropdownScreen() {
  // Estado que guarda el valor actualmente seleccionado en el Picker.
  // 'colombia' es el valor por defecto (debe coincidir con el value de un Picker.Item).
  const [selectedValue, setSelectedValue] = useState('colombia');

  // Arreglo de opciones del Picker. Cada objeto tiene:
  // - label: el texto que ve el usuario en la lista desplegable
  // - value: el valor interno que se guarda en el estado cuando se selecciona esa opción
  const options = [
    { label: 'Colombia', value: 'colombia' },
    { label: 'México', value: 'mexico' },
    { label: 'Argentina', value: 'argentina' },
    { label: 'Brasil', value: 'brasil' },
    { label: 'Chile', value: 'chile' },
    { label: 'Perú', value: 'peru' },
  ];

  // Buscamos el objeto cuyo 'value' coincida con el estado actual para obtener su 'label'.
  // El operador ?. (optional chaining) evita un error si no se encuentra ningún resultado.
  const selectedLabel = options.find(o => o.value === selectedValue)?.label;

  return (
    <View style={styles.container}>
      {/* Título de la sección */}
      <Text style={styles.title}>Parte 3 - Dropdown / Picker</Text>
      <Text style={styles.subtitle}>
        Selecciona un país del menú desplegable. Funciona de forma nativa en Android e iOS.
      </Text>

      {/* Tarjeta que contiene el Picker */}
      <View style={styles.pickerCard}>
        <Text style={styles.pickerLabel}>Selecciona un país:</Text>

        {/* Contenedor del Picker con borde redondeado */}
        <View style={styles.pickerWrapper}>
          {/* Picker: componente nativo de selección.
              selectedValue: el valor actualmente seleccionado (ligado al estado).
              onValueChange: función que se llama cuando el usuario elige una opción.
              Recibe 'value' (el valor del item seleccionado) y lo guarda en el estado. */}
          <Picker
            selectedValue={selectedValue}
            onValueChange={(value) => setSelectedValue(value)}
            style={styles.picker}
          >
            {/* Recorremos el arreglo 'options' y creamos un Picker.Item por cada opción.
                label: texto visible, value: valor interno, key: identificador para React */}
            {options.map((opt) => (
              <Picker.Item key={opt.value} label={opt.label} value={opt.value} />
            ))}
          </Picker>
        </View>
      </View>

      {/* Tarjeta azul que muestra el resultado de la selección */}
      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>País seleccionado:</Text>
        {/* Muestra el 'label' del país seleccionado usando la variable calculada arriba */}
        <Text style={styles.resultValue}>{selectedLabel}</Text>
        {/* Platform.OS retorna 'ios' o 'android' según el dispositivo. 
            Con el operador ternario mostramos el nombre de la plataforma actual. */}
        <Text style={styles.resultPlatform}>
          Plataforma: {Platform.OS === 'ios' ? 'iOS' : 'Android'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f4f7fb',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f6aa5',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#4b6270',
    marginBottom: 28,
    lineHeight: 20,
  },
  // Tarjeta blanca que envuelve el Picker
  pickerCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
  },
  pickerLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2d3d',
    marginBottom: 10,
  },
  // Contenedor del Picker con borde visible
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#aac4e8',
    borderRadius: 10,
    overflow: 'hidden',        // Para que el borde redondeado aplique al Picker
    backgroundColor: '#f0f6ff',
  },
  picker: {
    height: 55, // Altura mínima para que el Picker sea visible en Android
  },
  // Tarjeta azul que muestra el resultado
  resultCard: {
    backgroundColor: '#1f6aa5',
    borderRadius: 14,
    padding: 22,
    alignItems: 'center',
    elevation: 4,
  },
  resultLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
  },
  resultPlatform: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
  },
});
