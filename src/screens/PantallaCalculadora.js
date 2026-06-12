import { useState } from 'react';
import {
  KeyboardAvoidingView, Platform,
  Pressable,
  StyleSheet, Text, TextInput,
  View,
} from 'react-native';
import Colors from '../constants/colors';
import CabeceraPantalla from '../components/CabeceraPantalla';

// CAPA: Presentación (View) — src/screens/PantallaCalculadora.js
// PROPÓSITO: Calculadora básica que realiza sumas, restas, multiplicaciones y divisiones.
// ARQUITECTURA / SOLID: Valida los valores numéricos y sanitiza la entrada (comas por puntos)
//   antes de realizar los cálculos para evitar errores en tiempo de ejecución.

export default function PantallaCalculadora() {
  const [valueA, setValueA] = useState('');
  const [valueB, setValueB] = useState('');
  const [result, setResult] = useState('0');

  const calculate = (operator) => {
    const a = parseFloat(valueA.replace(',', '.'));
    const b = parseFloat(valueB.replace(',', '.'));

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Ingresa números válidos');
      return;
    }

    let resultValue = 0;
    switch (operator) {
      case '+': resultValue = a + b; break;
      case '-': resultValue = a - b; break;
      case '*': resultValue = a * b; break;
      case '/':
        resultValue = b === 0 ? 'No se puede dividir por cero' : a / b;
        break;
    }
    setResult(String(resultValue));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined} // Previene que el teclado tape los inputs en iOS
    >
      <CabeceraPantalla
        titulo="Parte 4 – Calculadora Básica"
        subtitulo="Introduce dos valores y elige la operación."
      />

      <View style={styles.inputRow}>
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

      <View style={styles.operatorRow}>
        {['+', '-', '*', '/'].map((op) => (
          <Pressable key={op} style={styles.operatorButton} onPress={() => calculate(op)}>
            <Text style={styles.operatorText}>{op}</Text>
          </Pressable>
        ))}
      </View>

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
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  input: {
    flex: 1,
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
  operatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  operatorButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 10,
    minWidth: 64,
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
    color: Colors.primary,
  },
});
