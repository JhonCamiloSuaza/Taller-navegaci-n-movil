import { useCallback, useState } from 'react';
import COUNTRIES from '../constants/countries';

// CAPA: Lógica (Hook) — src/hooks/useCountryPicker.js
// PROPÓSITO: Centraliza el estado y la lógica del selector de países.
// ARQUITECTURA / SOLID: Desacopla la lógica de negocio del componente visual,
//   permitiendo que la interfaz solo se encargue del renderizado (Responsabilidad Única).

export default function useCountryPicker(initialValue = 'colombia') {
  const [selectedValue, setSelectedValue] = useState(initialValue);

  const handleValueChange = useCallback((value) => {
    setSelectedValue(value);
  }, []);

  const selectedCountry = COUNTRIES.find((c) => c.value === selectedValue);
  const selectedLabel = selectedCountry?.label ?? '—';

  return {
    countries: COUNTRIES,
    selectedValue,
    selectedLabel,
    handleValueChange,
  };
}
