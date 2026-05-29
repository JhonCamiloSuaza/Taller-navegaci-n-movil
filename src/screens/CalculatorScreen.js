// Importamos React y useState para manejar los valores de entrada y el resultado.
import React, { useState } from 'react';

// KeyboardAvoidingView: componente especial que sube el contenido cuando el teclado aparece.
// Esto es importante en formularios para que el teclado no tape los campos de texto.
// Platform: lo usamos para darle comportamiento diferente en iOS y Android.
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

// Componente de la Parte 4: Calculadora Básica.
export default function CalculatorScreen() {
  // Estado para el primer número ingresado por el usuario
  const [valueA, setValueA] = useState('');
  // Estado para el segundo número ingresado
  const [valueB, setValueB] = useState('');
  // Estado para mostrar el resultado de la operación. Empieza en '0'.
  const [result, setResult] = useState('0');

  // Función principal que realiza el cálculo.
  // Recibe el operador como argumento: '+', '-', '*' o '/'.
  const calculate = (operator) => {
    // parseFloat convierte el texto del TextInput a número decimal.
    // .replace(',', '.') permite que el usuario escriba coma en lugar de punto (común en español).
    const a = parseFloat(valueA.replace(',', '.'));
    const b = parseFloat(valueB.replace(',', '.'));

    // Number.isNaN verifica si el valor no es un número válido.
    // Si alguno de los dos campos está vacío o tiene letras, muestra un mensaje de error.
    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Ingresa números válidos');
      return; // Salimos de la función sin hacer nada más
    }

    // Variable que guardará el resultado antes de guardarlo en el estado
    let resultValue = 0;

    // Switch evalúa el operador recibido y ejecuta la operación matemática correspondiente
    switch (operator) {
      case '+':
        resultValue = a + b;
        break;
      case '-':
        resultValue = a - b;
        break;
      case '*':
        resultValue = a * b;
        break;
      case '/':
        // Caso especial: la división entre cero no está definida matemáticamente
        if (b === 0) {
          resultValue = 'No se puede dividir por cero';
        } else {
          resultValue = a / b;
        }
        break;
    }

    // Guardamos el resultado en el estado. String() lo convierte a texto para mostrarlo.
    setResult(String(resultValue));
  };

  return (
    // KeyboardAvoidingView ajusta el layout cuando aparece el teclado.
    // En iOS usa 'padding', en Android no necesita ajuste (undefined).
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Calculadora básica</Text>
      <Text style={styles.subtitle}>Introduce dos valores y elige la operación.</Text>

      {/* Fila con los dos campos de texto numérico, uno al lado del otro */}
      <View style={styles.inputRow}>
        {/* TextInput: campo de texto nativo.
            keyboardType="numeric": abre el teclado numérico en el celular.
            value y onChangeText mantienen sincronizado el estado con lo que el usuario escribe. */}
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Número A"
          value={valueA}
          onChangeText={setValueA}   // setValueA se llama automáticamente con cada tecla
        />
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Número B"
          value={valueB}
          onChangeText={setValueB}
        />
      </View>

      {/* Fila con los 4 botones de operación matemática */}
      <View style={styles.operatorRow}>
        {/* Usamos .map() sobre un arreglo de operadores para crear los 4 botones dinámicamente.
            En cada botón, onPress llama a calculate() con el operador correspondiente. */}
        {['+', '-', '*', '/'].map((op) => (
          <Pressable key={op} style={styles.operatorButton} onPress={() => calculate(op)}>
            <Text style={styles.operatorText}>{op}</Text>
          </Pressable>
        ))}
      </View>

      {/* Caja que muestra el resultado. Se actualiza automáticamente al cambiar el estado 'result'. */}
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
    backgroundColor: '#f4f7fb',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f6aa5',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#4b6270',
    marginBottom: 22,
  },
  // Fila horizontal que contiene los dos TextInput
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  // Cada campo de texto
  input: {
    flex: 1,                     // Ocupa la mitad del espacio disponible
    borderWidth: 1,
    borderColor: '#aac4e8',
    borderRadius: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 4,
    fontSize: 16,
  },
  // Fila horizontal de los 4 botones de operación
  operatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  // Botón de cada operación matemática
  operatorButton: {
    backgroundColor: '#1f6aa5',
    padding: 16,
    borderRadius: 10,
    minWidth: 64,
    alignItems: 'center',
  },
  // El símbolo matemático (+, -, *, /)
  operatorText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  // Caja que muestra el resultado final
  resultBox: {
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d7dee7',
    backgroundColor: '#fff',
  },
  resultLabel: {
    fontSize: 16,
    color: '#3b4d63',
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f6aa5',
  },
});
