// src/constants/colors.js
// Paleta de colores centralizada de la aplicación.
// Al definir los colores aquí (en lugar de escribirlos directo en cada archivo)
// nos aseguramos de que un cambio de color se aplique automáticamente en toda
// la app sin tener que buscar y reemplazar en múltiples archivos.

const Colors = {
  // Colores primarios
  primary: '#1f6aa5',          // Azul principal: usado en botones, headers, cards de resultado
  primaryDark: '#1f2d3d',      // Azul muy oscuro: usado en textos de títulos y íconos de header

  //  Colores de fondo
  background: '#f4f7fb',       // Gris azulado muy claro: fondo general de todas las pantallas
  cardBackground: '#ffffff',   // Blanco puro: fondo de tarjetas y paneles elevados
  pickerBackground: '#f0f6ff', // Azul pálido muy suave: fondo específico del contenedor del Picker

  //  Colores de borde
  border: '#aac4e8',           // Azul claro: borde del contenedor del Picker
  borderLight: '#e0e0e0',      // Gris claro: bordes del Tab Bar (línea separadora superior)

  //  Colores de texto
  textPrimary: '#1f2d3d',      // Gris muy oscuro (casi negro): texto principal de la UI
  textSecondary: '#4b6270',    // Gris azulado medio: subtítulos y texto de apoyo
  textOnDark: '#ffffff',       // Blanco puro: texto sobre fondos oscuros (p.ej. resultCard)
  textOnDarkMuted: 'rgba(255,255,255,0.80)', // Blanco semitransparente: texto secundario sobre fondo azul
  textOnDarkFaint: 'rgba(255,255,255,0.75)', // Blanco más transparente: texto terciario sobre fondo azul

  //  Colores del Tab Bar
  tabActive: '#1f6aa5',        // Azul primario: ícono/texto de la pestaña actualmente seleccionada
  tabInactive: '#999999',      // Gris medio: ícono/texto de las pestañas que no están seleccionadas
};

// Exportamos el objeto para que cualquier otro archivo pueda importarlo
export default Colors;
