// CAPA: Lógica (Hook) — src/hooks/useCountryPicker.js
// QUÉ HACE: Contiene TODA la lógica del selector de países.
//   - Qué país está seleccionado en este momento
//   - Cómo actualizarlo cuando el usuario elige uno diferente
//   - Qué texto mostrarle al usuario (el nombre del país, no el ID interno)
//
// POR QUÉ un hook separado y no dentro de PantallaDropdown?
//   Principio S de SOLID (Responsabilidad Única):
//   - PantallaDropdown → responsabilidad: PINTAR la interfaz
//   - useCountryPicker → responsabilidad: MANEJAR el estado y la lógica
//   Si el día de mañana cambio cómo se selecciona un país (ej: desde una API),
//   solo modifico este archivo. La pantalla no toca nada.

import { useCallback, useState } from 'react';
// useState: guarda el 'value' del país actualmente seleccionado.
// useCallback: evita que handleValueChange se recree en cada re-render innecesariamente.

import COUNTRIES from '../constants/countries';
// COUNTRIES: arreglo de objetos { label: 'Colombia', value: 'colombia' }
// Separar los datos aquí cumple Principio S: los datos son responsabilidad de constants/.

function useCountryPicker(initialValue = 'colombia') {
  // initialValue: país seleccionado por defecto al abrir la pantalla (Colombia).

  // selectedValue: guarda el 'value' interno del país elegido (ej: 'colombia').
  // NO es el nombre legible — es el identificador que el Picker usa internamente.
  const [selectedValue, setSelectedValue] = useState(initialValue);

  // handleValueChange: se le pasa al Picker como onValueChange.
  // Se ejecuta automáticamente cada vez que el usuario toca una opción diferente.
  // useCallback con [] vacío: esta función nunca cambia → React no la recrea en cada render.
  const handleValueChange = useCallback((value) => {
    setSelectedValue(value);
  }, []);

  // selectedCountry: buscamos en el arreglo el objeto completo del país seleccionado.
  // .find() recorre el arreglo y devuelve el PRIMER elemento que cumpla la condición.
  // ?. (optional chaining): evita un crash si .find() no encuentra nada (devuelve undefined).
  const selectedCountry = COUNTRIES.find((c) => c.value === selectedValue);

  // selectedLabel: el texto que el usuario ve en la tarjeta de resultado (ej: 'Colombia').
  // ?? '—': si selectedCountry es undefined, muestra '—' en lugar de un error.
  const selectedLabel = selectedCountry?.label ?? '—';

  // Retornamos solo lo que PantallaDropdown necesita.
  // La pantalla no tiene acceso a la lógica interna del hook — solo usa estos 4 valores.
  return {
    countries: COUNTRIES,   // Lista completa para generar los Picker.Item
    selectedValue,           // Valor interno seleccionado (para que el Picker marque la opción correcta)
    selectedLabel,           // Nombre legible para mostrar en la tarjeta de resultado
    handleValueChange,       // Función que el Picker llama al cambiar la selección
  };
}

export default useCountryPicker;
