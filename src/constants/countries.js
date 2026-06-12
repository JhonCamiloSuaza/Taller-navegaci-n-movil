
// src/constants/countries.js
// Lista de países disponibles en el Dropdown / Picker.
// Al separar los datos del componente visual (DropdownScreen) logramos dos cosas:
//   1. El componente queda más limpio y fácil de leer.
//   2. Si en el futuro hay que agregar/quitar países, solo se edita este archivo.

// Cada objeto del arreglo tiene dos propiedades:
//   label : string → el texto que el usuario VE en el menú desplegable
//   value : string → el identificador interno que se guarda en el estado al seleccionar
const COUNTRIES = [
  { label: 'Colombia', value: 'colombia' }, // País que se muestra primero y es el valor por defecto
  { label: 'México', value: 'mexico' }, // Segundo país de la lista
  { label: 'Argentina', value: 'argentina' }, // Tercer país
  { label: 'Brasil', value: 'brasil' }, // Cuarto país
  { label: 'Chile', value: 'chile' }, // Quinto país
  { label: 'Perú', value: 'peru' }, // Sexto y último país de la lista
];

// Exportamos como constante nombrada para que sea fácil de importar con desestructuración
export default COUNTRIES;
