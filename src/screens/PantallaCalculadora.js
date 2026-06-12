// CAPA: Presentación (View) — src/screens/PantallaCalculadora.js
// QUÉ HACE: Muestra dos campos de texto numéricos y 4 botones de operación.
//   Al presionar un operador, calcula el resultado y lo muestra abajo.
// COMPATIBILIDAD teclado:
//   iOS     → KeyboardAvoidingView behavior="padding" sube el contenido para que el teclado no tape los campos.
//   Android → El sistema operativo lo maneja solo (behavior=undefined).

import { useState } from 'react';
// useState: guarda los dos números ingresados y el resultado calculado.

import {
  KeyboardAvoidingView, Platform,
  Pressable,
  StyleSheet, Text, TextInput,
  View,
} from 'react-native';
// KeyboardAvoidingView: cuando el teclado aparece en pantalla, sube el contenido automáticamente.
// Platform: detecta el SO para aplicar el comportamiento correcto a KeyboardAvoidingView.
// TextInput: campo de texto nativo que abre el teclado al tocarlo.
// Pressable: botón táctil para los 4 operadores matemáticos.

import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';

export default function PantallaCalculadora() {

  const [valueA, setValueA] = useState('');  // Primer número (empieza vacío)
  const [valueB, setValueB] = useState('');  // Segundo número (empieza vacío)
  const [result, setResult] = useState('0'); // Resultado mostrado (empieza en '0')

  // calculate(): recibe el operador como string ('+', '-', '*', '/') y actualiza 'result'.
  const calculate = (operator) => {

    // .replace(',', '.'): permite usar coma como separador decimal (estilo colombiano)
    // parseFloat(): convierte el texto del campo a número con decimales
    const a = parseFloat(valueA.replace(',', '.'));
    const b = parseFloat(valueB.replace(',', '.'));

    // Si algún campo está vacío o tiene texto no numérico, parseFloat devuelve NaN
    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Ingresa números válidos');
      return; // Salimos sin calcular nada
    }

    let resultValue = 0;

    // switch evalúa qué botón presionó el usuario y ejecuta la operación correcta
    switch (operator) {
      case '+': resultValue = a + b; break;
      case '-': resultValue = a - b; break;
      case '*': resultValue = a * b; break;
      case '/':
        // Caso especial: dividir por cero no está definido matemáticamente
        resultValue = b === 0 ? 'No se puede dividir por cero' : a / b;
        break;
    }

    setResult(String(resultValue)); // String(): convierte el número a texto para mostrarlo
  };

  return (
    // behavior="padding" en iOS: agrega espacio debajo del contenido cuando aparece el teclado
    // behavior=undefined en Android: el sistema lo maneja sin necesitar ayuda de React Native
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      {/* Encabezado reutilizable: mismo componente en todas las pantallas del taller */}
      <CabeceraPantalla
        titulo="Parte 4 – Calculadora Básica"
        subtitulo="Introduce dos valores y elige la operación."
      />

      {/* Fila con los dos campos de texto uno al lado del otro */}
      <View style={styles.inputRow}>

        {/* keyboardType="numeric": abre directamente el teclado numérico del celular */}
        {/* value + onChangeText: "controlled input" — React controla el texto del campo */}
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Número A"
          placeholderTextColor="#aaa"
          value={valueA}
          onChangeText={setValueA}
        />

        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Número B"
          placeholderTextColor="#aaa"
          value={valueB}
          onChangeText={setValueB}
        />

      </View>

      {/* .map() genera los 4 botones de operación sin repetir JSX 4 veces */}
      <View style={styles.operatorRow}>
        {['+', '-', '*', '/'].map((op) => (
          // key={op}: cada operador es único → sirve como identificador para React
          <Pressable key={op} style={styles.operatorButton} onPress={() => calculate(op)}>
            <Text style={styles.operatorText}>{op}</Text>
          </Pressable>
        ))}
      </View>

      {/* Muestra el estado 'result' que se actualiza cada vez que se presiona un operador */}
      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Resultado:</Text>
        <Text style={styles.resultValue}>{result}</Text>
      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
  },

  // Los dos campos de texto en la misma fila horizontal
  inputRow: {
    flexDirection: 'row',           // Acomoda los hijos en horizontal
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  // Estilo compartido de los dos campos de texto
  input: {
    flex: 1,                        // Cada campo ocupa la mitad del ancho disponible
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.cardBackground,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 4,
    fontSize: 16,
    color: Colors.textPrimary,
  },

  // Los 4 botones de operador en la misma fila horizontal
  operatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-around', // Distribuye espacio uniformemente entre botones
    marginBottom: 24,
  },

  operatorButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 10,
    minWidth: 64,                   // Área táctil mínima para que sea fácil de presionar
    alignItems: 'center',
    elevation: 3,
    shadowColor: Colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  operatorText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textOnDark,
  },

  // Caja donde aparece el resultado numérico
  resultBox: {
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d7dee7',
    backgroundColor: Colors.cardBackground,
  },

  resultLabel: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 8,
  },

  resultValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary, // Azul para destacar el resultado visualmente
  },
});
