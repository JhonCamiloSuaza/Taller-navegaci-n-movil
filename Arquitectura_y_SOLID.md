# Arquitectura por Capas — Taller React Native

Este proyecto sigue una **Arquitectura por Capas (Layered Architecture)**.
Cada carpeta tiene una responsabilidad clara y diferente. Ninguna capa se salta a otra.

---

## 🗺️ Mapa de capas (de afuera hacia adentro)

```
App.js                          ← NAVEGACIÓN: define cómo se mueve el usuario entre pantallas
└── src/
    ├── screens/                ← CAPA 1 — Presentación: lo que el usuario VE en pantalla
    ├── components/             ← CAPA 2 — Componentes reutilizables: piezas de UI compartidas
    ├── hooks/                  ← CAPA 3 — Lógica: el "cerebro" que piensa (estados, cálculos)
    └── constants/              ← CAPA 4 — Datos y configuración: valores fijos compartidos
```

**Regla de oro:** una pantalla NUNCA define sus propios colores ni sus propios datos.
Los consume desde `constants/`. Esto permite cambiar el color de toda la app
editando UN solo archivo.

---

## CAPA 4 — Constantes (`src/constants/`)

Los datos y valores que NO cambian en tiempo de ejecución.

| Archivo | Responsabilidad |
|---|---|
| `colors.js` | Paleta de colores de toda la app. Si cambias un color aquí, cambia en todas partes. |
| `countries.js` | Lista de países del Dropdown. Separados de la pantalla para no mezclar datos con UI. |

---

## CAPA 3 — Hooks (`src/hooks/`)

La lógica de negocio separada de la interfaz visual.

| Archivo | Responsabilidad |
|---|---|
| `useCountryPicker.js` | Sabe qué país está seleccionado y cómo actualizarlo. `PantallaDropdown` no sabe CÓMO funciona; solo usa los resultados. |

**¿Por qué un hook y no la lógica dentro de la pantalla?**
Si mañana los países vienen de una API en vez de un archivo local, solo cambio el hook.
La pantalla no toca nada.

---

## CAPA 2 — Componentes Reutilizables (`src/components/`)

Piezas de UI que se usan en múltiples pantallas sin repetir código.

| Componente | Qué es | Dónde se usa |
|---|---|---|
| `CabeceraPantalla` | Título grande azul + subtítulo gris | Todas las pantallas del taller |
| `BotonAccion` | Botón de color configurable con sombra | PantallaBotones, PantallaModal, PantallaCalculadora |
| `TarjetaContenido` | Caja blanca con sombra y esquinas redondeadas | PantallaDropdown |

---

## CAPA 1 — Pantallas (`src/screens/`)

Lo que el usuario ve. Cada pantalla tiene UNA sola responsabilidad.

| Pantalla | Qué demuestra | Componentes que usa |
|---|---|---|
| `PantallaInicio` | Menú principal con tarjetas de navegación | — |
| `PantallaBotones` | `Pressable` + `useState` | `CabeceraPantalla`, `BotonAccion` |
| `PantallaModal` | `Modal` con animación y fondo transparente | `CabeceraPantalla`, `BotonAccion` |
| `PantallaDropdown` | `Picker` nativo (dropdown/rueda) | `CabeceraPantalla`, `TarjetaContenido`, hook |
| `PantallaCalculadora` | `TextInput` + `KeyboardAvoidingView` + `Platform` | `CabeceraPantalla` |
| `PantallaScrollCarga` | `FlatList` + scroll infinito + pull-to-refresh | `CabeceraPantalla` |
| `PantallaDetalle` | Demostración de navegación Stack | — |
| `PantallaPerfil` | Pestaña del Bottom Tab | — |
| `PantallaConfiguracion` | Pestaña del Bottom Tab | — |

---

## App.js — Navegación (por encima de las capas)

Define los 3 tipos de navegación **anidados**:

```
CAPA 1 → Drawer Navigator   (menú hamburguesa ☰)
CAPA 2 →   Bottom Tab Navigator   (barra de pestañas inferior)
CAPA 3 →     Stack Navigator   (historial con flecha ← de retroceso)
```

**¿Por qué están anidados?**
Para que los 3 comportamientos existan simultáneamente:
el usuario puede deslizar el menú lateral, tocar las pestañas de abajo,
Y navegar hacia pantallas internas, todo al mismo tiempo.

---

## Principios SOLID aplicados

| Principio | Dónde se aplica | Cómo |
|---|---|---|
| **S** — Responsabilidad Única | Todos los archivos | Cada archivo hace UNA sola cosa. `PantallaDropdown` pinta. `useCountryPicker` piensa. `countries.js` provee datos. |
| **O** — Abierto/Cerrado | `BotonAccion` | Se puede crear un botón rojo, verde o azul sin modificar el archivo. Solo se cambia el prop `color` desde afuera. |
| **L** — Sustitución de Liskov | `TarjetaContenido` | Puede envolver cualquier contenido JSX (un Picker, un texto, botones). El contenedor no se rompe sin importar qué hijo reciba. |
| **I** — Segregación de Interfaces | `useCountryPicker` | El hook expone solo 4 valores. `PantallaDropdown` no tiene acceso a la lógica interna del hook. |
| **D** — Inversión de Dependencias | `PantallaDropdown` | No depende de datos "quemados". Depende de la abstracción `useCountryPicker` y `colors.js`. |

---

## Compatibilidad Android e iOS

| Ajuste | Archivo | Por qué es necesario |
|---|---|---|
| `Platform.select()` en el Picker | `PantallaDropdown.js` | Android necesita altura 55dp, iOS necesita 180dp para la rueda |
| `itemStyle` con color explícito | `PantallaDropdown.js` | Sin esto, el texto de la rueda es invisible en iPhone (blanco sobre claro) |
| `KeyboardAvoidingView behavior` | `PantallaCalculadora.js` | En iOS el teclado tapa los campos; `'padding'` sube el contenido |
| `onRequestClose` en Modal | `PantallaModal.js` | Sin esto, el botón Atrás físico de Android no cierra el Modal |
| `tintColor` en RefreshControl | `PantallaScrollCarga.js` | `colors` funciona en Android, `tintColor` funciona en iOS |
| `paddingBottom` en Tab Bar | `App.js` | Sube los íconos para que no queden sobre los botones del sistema Android |
