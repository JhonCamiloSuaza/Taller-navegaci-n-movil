# Evidencia de Conocimiento – Taller React Native

> **Cómo usar este documento:** Cada sección tiene la explicación técnica, una analogía fácil de recordar y lo que dirías si el instructor te pregunta directamente. Repásalo como si fuera una entrevista.

---

## ¿Qué es React Native y por qué se usa?

React Native es un framework de JavaScript creado por Meta (Facebook) que permite construir aplicaciones móviles para Android e iOS usando el mismo código base. La gran ventaja es que no se necesitan dos proyectos separados (uno para Android en Java/Kotlin y otro para iOS en Swift): con un solo proyecto en JavaScript la app funciona en ambos sistemas.


**¿Por qué Expo?** Expo es un conjunto de herramientas que simplifica muchísimo el desarrollo con React Native. Sin Expo habría que configurar Android Studio, Xcode, emuladores, etc. Con Expo se instala la app "Expo Go" en el celular, se escanea un código QR y la app ya está corriendo en el dispositivo real.

---

## Archivo: `App.js` – El centro de toda la navegación

Este es el archivo más importante. Es lo primero que ejecuta la app cuando abre. Aquí está definida toda la estructura de cómo el usuario se mueve entre pantallas.

### ¿Qué es un navegador en React Navigation?

Es un componente que maneja cómo se transita entre pantallas. Implementé tres tipos diferentes y los anidé uno dentro del otro, de afuera hacia adentro:

```
Drawer (menú lateral)
  └── Bottom Tabs (menú inferior)
        └── Stack (navegación en pila)
              └── Pantallas de contenido
```

### Stack Navigator – Navegación en Pila

```jsx
<Stack.Navigator>
  <Stack.Screen name="HomeMain" component={HomeScreen} />
  <Stack.Screen name="Botones" component={ButtonsScreen} />
  <Stack.Screen name="Detail" component={DetailScreen} />
</Stack.Navigator>
```

**¿Cómo funciona?** Imagina una pila de platos. Cada vez que navegas a una pantalla nueva, se "apila" encima de la anterior. El botón de retroceso (la flecha ← en el header) saca el plato de arriba y regresa al que estaba debajo. Por eso se llama Stack (pila en inglés).

**¿Cómo se navega entre pantallas?** Usando la prop `navigation` que React Navigation inyecta automáticamente en cada pantalla registrada:

```jsx
navigation.navigate('Botones') // Va a ButtonsScreen
navigation.navigate('Detail')  // Va a DetailScreen
navigation.goBack()             // Regresa a la pantalla anterior
```

**¿Por qué el ícono de hamburguesa (≡) en el header?**
```jsx
headerLeft: () => (
  <MaterialIcons
    name="menu"
    onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
  />
)
```
En la pantalla principal no hay ninguna pantalla "atrás", entonces el botón de retroceso no aparece. Aproveché ese espacio para poner el botón que abre el Drawer lateral. `DrawerActions.toggleDrawer()` es una acción predefinida de React Navigation que abre o cierra el Drawer.

---

### Bottom Tab Navigator – Menú Inferior

```jsx
<BottomTabs.Navigator
  screenOptions={({ route }) => ({
    tabBarIcon: ({ color, size }) => {
      const icons = { Home: 'home', Perfil: 'person', Configuración: 'settings' };
      return <MaterialIcons name={icons[route.name]} size={size} color={color} />;
    },
  })}
>
  <BottomTabs.Screen name="Home" component={HomeStack} />
  <BottomTabs.Screen name="Perfil" component={ProfileScreen} />
  <BottomTabs.Screen name="Configuración" component={SettingsScreen} />
</BottomTabs.Navigator>
```

**¿Qué hace?** Muestra una barra fija en la parte inferior con tres pestañas. El usuario puede cambiar entre Inicio, Perfil y Configuración con un solo toque, sin perder su posición dentro de cada sección.

**¿Cómo asigna el ícono a cada pestaña?** La función `tabBarIcon` recibe el nombre de la ruta actual (`route.name`) y lo busca en el diccionario `icons` para saber qué ícono de Material Design usar. Si la pestaña se llama `"Home"`, busca `icons['Home']` que devuelve `'home'`, y ese es el nombre del ícono.

**¿Por qué usaste `paddingBottom` en el TabBar?**
```jsx
tabBarItemStyle: { paddingBottom: 20, paddingTop: 10 }
```
En muchos teléfonos Android, los botones del sistema (Inicio, Retroceso, Recientes) están en la parte inferior de la pantalla. Si no dejamos suficiente espacio en la barra, los íconos de la app quedan pegados a esos botones y son difíciles de presionar. Al aplicar un `paddingBottom` alto, empujamos los íconos hacia arriba para que estén cómodamente accesibles y evitamos errores de usabilidad.

**¿Por qué `headerShown: false`?**
El Tab mostraría su propio header con el nombre de la pestaña. Pero la pestaña "Home" ya tiene un Stack adentro con su propio header. Si los dos estuvieran activos, habría dos barras de título encima una de la otra. Con `headerShown: false` le digo al Tab que no muestre el suyo.

---

### Drawer Navigator – Menú Lateral

```jsx
<Drawer.Navigator initialRouteName="TabsMain">
  <Drawer.Screen name="TabsMain" component={TabsNavigator} options={{ headerShown: false }} />
  <Drawer.Screen name="DrawerBotones" component={ButtonsScreen} />
  <Drawer.Screen name="DrawerModal" component={ModalScreen} />
  <Drawer.Screen name="DrawerCalculadora" component={CalculatorScreen} />
  ...
</Drawer.Navigator>
```

**¿Qué hace?** Es el menú que se abre deslizando el dedo desde el borde izquierdo de la pantalla. Muestra una lista con todas las secciones del taller para acceder directamente a cualquiera.

**¿Por qué el Drawer es el navegador más externo?** Porque el Drawer debe estar disponible desde cualquier punto de la app, sin importar en qué pestaña o en qué pantalla del Stack esté el usuario. Si estuviera adentro de los Tabs, solo funcionaría dentro del Tab donde lo pusiera.

**¿Para qué es `SafeAreaProvider`?**
```jsx
<SafeAreaProvider>
  <NavigationContainer>...</NavigationContainer>
</SafeAreaProvider>
```
`SafeAreaProvider` detecta las áreas peligrosas del dispositivo: el notch de iPhone, la cámara perforada de algunos Android, y la barra de navegación inferior. Les informa a todos los componentes internos dónde están esas áreas para que el contenido no quede tapado debajo de ellas.

---

## Parte 1: `ButtonsScreen.js` – Uso de Botones

### ¿Qué es `useState` y por qué se necesita aquí?

```jsx
const [message, setMessage] = useState('Presiona un botón para ver el mensaje aquí.');
```

`useState` crea una variable "reactiva". "Reactiva" quiere decir que cuando su valor cambia, React automáticamente redibuja la pantalla para mostrar el nuevo valor. Si usara una variable normal de JavaScript (`let message = '...'`), podría cambiarla mil veces pero la pantalla nunca se actualizaría.

**Analogía:** Es como una pizarra digital conectada a la TV. Cuando borras y escribes algo nuevo en la pizarra, la TV se actualiza sola. Con una variable normal sería una pizarra desconectada: cambias el texto pero la TV sigue mostrando lo anterior.

### ¿Por qué `Pressable` y no el componente `Button`?

El `Button` que trae React Native por defecto tiene muy pocas opciones de personalización: solo puedes cambiar el título y el color en Android (en iOS ni eso). Con `Pressable` tengo control total sobre el estilo: colores, bordes redondeados, sombras, tamaño, etc.

### ¿Cómo funciona el `onPress`?

```jsx
<Pressable onPress={() => setMessage('Botón azul presionado')}>
```

`onPress` recibe una función que se ejecuta cuando el usuario toca el botón. Usé una función flecha `() => setMessage('...')` que llama al actualizador del estado con el nuevo texto. Inmediatamente después, React redibuja el componente y el usuario ve el nuevo mensaje en pantalla.

### ¿Por qué tres estilos diferentes?

El taller pide botones con estilos distintos. Usé los tres colores estándar de las interfaces:
- **Azul** (`buttonPrimary`): acción principal, la más importante.
- **Verde** (`buttonSecondary`): acción secundaria o de confirmación.
- **Rojo** (`buttonDanger`): acción de alerta o algo importante que el usuario debe notar.

---

## Parte 2: `ModalScreen.js` – Modal / Dialog

### ¿Qué es un Modal?

Un Modal es una ventana que aparece encima de la pantalla actual sin que el usuario salga de ella. Se usa para mostrar mensajes, pedir confirmaciones o formularios rápidos. La pantalla de fondo sigue ahí, solo queda oscurecida.

**Analogía:** Es como cuando en un sitio web aparece un aviso de cookies encima de la página. La página sigue ahí detrás, pero tienes que cerrar el aviso primero.

### ¿Cómo se controla si aparece o no?

```jsx
const [modalVisible, setModalVisible] = useState(false);
// false = oculto al inicio

<Pressable onPress={() => setModalVisible(true)}>  // Abre el modal
<Pressable onPress={() => setModalVisible(false)}> // Lo cierra
```

La prop `visible` del Modal recibe el estado booleano. Cuando es `true`, el Modal aparece en pantalla. Cuando es `false`, desaparece. Los botones simplemente cambian ese estado de `false` a `true` y viceversa.

### ¿Qué hace cada prop del Modal?

| Prop | Qué hace |
|------|----------|
| `visible={modalVisible}` | Muestra u oculta el Modal según el estado |
| `animationType="slide"` | El Modal entra deslizándose desde abajo |
| `transparent={true}` | El fondo sigue siendo visible (semi-transparente) |
| `onRequestClose={...}` | Se activa cuando el usuario presiona el botón físico de retroceso en Android |

### ¿Por qué la capa oscura (`overlay`) es un `View` separado?

```jsx
<View style={{ backgroundColor: 'rgba(0,0,0,0.5)', flex: 1 }}>
  <View style={styles.modalCard}>
    ...
  </View>
</View>
```

El `View` externo con fondo negro semi-transparente (`rgba(0,0,0,0.5)`) crea el efecto de "oscurecer" la pantalla de fondo. El `View` interno es la tarjeta blanca con el contenido del Modal. Se necesitan dos capas: una para el overlay oscuro y otra para el contenido del modal.

---

## Parte 3: `DropdownScreen.js` – Dropdown / Picker

### ¿Por qué se instala `@react-native-picker/picker` por separado?

Hace unos años React Native eliminó el componente `Picker` de su núcleo para poder mantenerlo actualizado de forma independiente. Ahora vive en la librería `@react-native-picker/picker`. La ventaja de esto es que usa la interfaz nativa del sistema operativo: en Android se ve como el spinner/rueda típico de Android, y en iOS se ve como la rueda de selección estilo Apple. Ambos son elementos nativos del sistema, no elementos dibujados a mano.

### ¿Cómo conecta el Picker con el estado?

```jsx
const [selectedValue, setSelectedValue] = useState('colombia');

<Picker
  selectedValue={selectedValue}          // ← el Picker muestra la opción con este value
  onValueChange={(value) => setSelectedValue(value)} // ← cuando el usuario elige, guarda el nuevo value
>
  <Picker.Item label="Colombia" value="colombia" />
  <Picker.Item label="México" value="mexico" />
</Picker>
```

`selectedValue` le dice al Picker qué opción debe aparecer marcada. `onValueChange` es la función que se llama cada vez que el usuario elige algo diferente: recibe el `value` de la opción elegida y lo guarda en el estado.

### ¿Por qué `label` y `value` son diferentes?

`label` es el texto que el usuario ve (`"Colombia"`). `value` es el dato interno que maneja el código (`"colombia"` en minúscula, sin tilde). Separarlos es una buena práctica porque el texto mostrado puede tener acentos, mayúsculas o palabras largas, mientras que el `value` puede ser un código corto y limpio para procesar en el código.

---

## Parte 4: `CalculatorScreen.js` – Calculadora Básica

### ¿Cómo captura los números el usuario?

```jsx
<TextInput
  keyboardType="numeric"
  value={valueA}
  onChangeText={setValueA}
/>
```

`TextInput` es el campo de texto de React Native. Con `keyboardType="numeric"` le digo al celular que abra el teclado numérico directamente. `onChangeText` recibe una función que se llama con cada tecla que el usuario presiona, guardando el texto actualizado en el estado `valueA`.

### ¿Por qué `parseFloat` y no `parseInt`?

`parseInt` solo entiende números enteros (1, 2, 100). `parseFloat` entiende números con decimales (3.14, 10.5, 0.001). Como cualquier calculadora debe poder manejar decimales, `parseFloat` es la opción correcta.

### ¿Por qué el `.replace(',', '.')`?

```jsx
const a = parseFloat(valueA.replace(',', '.'));
```

En muchos países hispanohablantes la gente escribe los decimales con coma (`3,5` en vez de `3.5`). JavaScript solo entiende el punto como separador decimal. Con `.replace()` cambio la coma por punto antes de hacer la conversión, para que funcione aunque el usuario escriba con coma.

### ¿Por qué validar con `Number.isNaN()`?

```jsx
if (Number.isNaN(a) || Number.isNaN(b)) {
  setResult('Ingresa números válidos');
  return;
}
```

Si el campo está vacío o tiene letras, `parseFloat` devuelve `NaN` (que significa "Not a Number", no es un número). Sin esta validación, el resultado sería `NaN` en pantalla, lo cual no le dice nada útil al usuario. Con el `if`, muestro un mensaje claro de error y detengo la ejecución con `return` antes de intentar hacer el cálculo.

### ¿Por qué el caso especial en la división?

```jsx
case '/':
  if (b === 0) {
    resultValue = 'No se puede dividir por cero';
  } else {
    resultValue = a / b;
  }
```

Matemáticamente, dividir cualquier número entre cero no está definido (es infinito). JavaScript devolvería `Infinity` como resultado, lo cual confunde al usuario. Agregué esta validación para detectar ese caso y mostrar un mensaje explicativo en vez del símbolo matemático.

---

## Parte 5: `ScrollLoadingScreen.js` – Scroll Loading

### `FlatList` vs `ScrollView` – ¿Cuál usar?

| | `ScrollView` | `FlatList` |
|---|---|---|
| **Cómo carga** | Todo de una vez | Solo lo visible |
| **Memoria** | Usa más (guarda todo) | Usa menos (libera lo que no se ve) |
| **Ideal para** | Poco contenido | Listas largas |
| **Pull to refresh** | No nativo | Nativo con `refreshControl` |

Elegí `FlatList` porque la lista tiene 25 elementos (y podría crecer). `FlatList` solo renderiza los elementos que el usuario puede ver en ese momento, liberando memoria para los que están fuera de la pantalla.

### ¿Escribiste los 25 elementos a mano en el código?

¡No! Sería una mala práctica repetir 25 veces el mismo bloque de texto. Utilicé una función generadora de JavaScript con `Array.from`:

```jsx
const generarDatos = () =>
  Array.from({ length: 25 }, (_, i) => ({
    id: i.toString(),
    nombre: `Tarea #${i + 1}`,
    descripcion: `Descripción de la tarea número ${i + 1}. Desliza para ver más elementos.`,
  }));
```

**Explicación técnica:** `Array.from({ length: 25 })` crea un arreglo vacío de 25 posiciones. Luego, la función `(_, i)` recorre cada posición (`i` representa el número del 0 al 24). En cada vuelta, crea un objeto y suma `i + 1` para que diga "Tarea #1", "Tarea #2", hasta llegar a "Tarea #25". Así generamos una base de datos ficticia de 25 elementos en apenas 5 líneas de código.

### ¿Cómo simula la carga de datos?

```jsx
useEffect(() => {
  const cargarDatos = setTimeout(() => {
    setDatos(generarDatos()); // Guarda los datos generados
    setCargando(false);        // Le dice a la pantalla que ya terminó de cargar
  }, 2500);                    // Espera 2.5 segundos

  return () => clearTimeout(cargarDatos); // Limpieza si el usuario sale antes
}, []); // El [] significa: ejecutar solo cuando el componente aparece por primera vez
```

`useEffect` con el arreglo vacío `[]` se ejecuta solo una vez, justo cuando la pantalla aparece. Adentro puse un `setTimeout` que simula los 2.5 segundos que tardaría en llegar la información de un servidor real. Durante esos 2.5 segundos, `cargando` es `true` y se muestra el `ActivityIndicator` (la rueda giratoria).

### ¿Para qué es la función de limpieza (`return () => clearTimeout`)?

Si el usuario sale de la pantalla antes de que pasen los 2.5 segundos, esa función cancela el temporizador. Sin eso, cuando vencieran los 2.5 segundos el código intentaría ejecutar `setDatos(...)` sobre un componente que ya no existe en memoria, lo que generaría un error.

### ¿Cómo funciona el Pull to Refresh (jalar para recargar)?

```jsx
<FlatList
  refreshControl={
    <RefreshControl
      refreshing={recargando}     // true = muestra la bolita, false = la oculta
      onRefresh={handleRefresh}   // función que se llama cuando el usuario jala
      colors={['#1f6aa5']}        // color de la bolita en Android
      tintColor="#1f6aa5"         // color de la bolita en iOS
    />
  }
/>
```

`RefreshControl` es el componente que implementa el gesto de jalar hacia abajo en la lista. Cuando el usuario jala, `onRefresh` llama a `handleRefresh`, que activa el estado `recargando = true` (aparece la bolita), espera 1.5 segundos simulando una recarga, y luego lo vuelve a `false` (la bolita desaparece).

---

## Parte 6: Resumen de la arquitectura de navegación

La estructura de navegación anidada que implementé funciona así en la práctica:

**Cuando el usuario abre la app:**
1. `SafeAreaProvider` detecta los bordes seguros del celular.
2. `NavigationContainer` inicia el historial de navegación.
3. El `Drawer.Navigator` se monta como capa más externa.
4. La pantalla inicial (`TabsMain`) muestra el `BottomTabs.Navigator`.
5. La pestaña activa por defecto es `Home`, que muestra el `Stack.Navigator`.
6. La primera pantalla del Stack es `HomeScreen`.

**Cuando el usuario presiona una tarjeta en HomeScreen:**
- `navigation.navigate('Botones')` apila `ButtonsScreen` sobre `HomeScreen`.
- Aparece la flecha de retroceso en el header automáticamente.

**Cuando el usuario presiona la pestaña "Perfil":**
- El Bottom Tab cambia el contenido sin destruir el Stack. Cuando regrese a "Home", el Stack sigue donde lo dejó.

**Cuando el usuario desliza desde la izquierda:**
- El Drawer se abre con la lista de todas las secciones.
- Puede navegar directamente a cualquier pantalla sin pasar por el Stack.

---

## Pantallas auxiliares de navegación

Estas cuatro pantallas no tienen lógica compleja, pero son fundamentales para demostrar que la navegación funciona correctamente.

---

### `HomeScreen.js` – Pantalla de Inicio (Hub central)

Esta pantalla es el punto de entrada de la app. No tiene mucha lógica propia; su función es mostrarle al usuario las secciones disponibles y llevarlo a cada una.

```jsx
const sections = [
  { label: 'Botones', screen: 'Botones', color: '#1f6aa5' },
  { label: 'Modal', screen: 'Modal', color: '#6a1fa5' },
  { label: 'Calculadora', screen: 'Calculadora', color: '#2e7d32' },
  ...
];

{sections.map((item) => (
  <Pressable
    key={item.screen}
    onPress={() => navigation.navigate(item.screen)}
  >
    <Text>{item.label}</Text>
  </Pressable>
))}
```

**¿Por qué usé un arreglo `sections` y no un botón por separado para cada pantalla?**
Con el arreglo, si en el futuro quiero agregar o quitar una sección, solo modifico una línea del arreglo. Si hubiera puesto cada botón a mano, tendría que duplicar el mismo bloque de código seis veces. Es una práctica de programación llamada "no repetirse" (DRY: Don't Repeat Yourself).

**¿Por qué uso `ScrollView` y no simplemente `View`?**
`View` no tiene scroll. Si el contenido es más largo que la pantalla, simplemente se corta y el usuario no puede ver lo que quedó abajo. `ScrollView` envuelve el contenido y automáticamente lo hace desplazable cuando no cabe en pantalla.

**¿Cómo recibe `navigation` como prop?**
React Navigation la inyecta automáticamente en cualquier componente que esté registrado como pantalla en el Stack Navigator. No hay que importarla ni declararla, solo recibir `{ navigation }` como argumento del componente.

---

### `DetailScreen.js` – Pantalla de Detalle

Esta pantalla existe únicamente para demostrar la navegación tipo Stack. Es la pantalla a la que se llega desde `HomeScreen` con `navigation.navigate('Detail')`. Su contenido es simple a propósito porque el objetivo es mostrar que el Stack funciona, no desarrollar funcionalidad nueva.

```jsx
export default function DetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de Detalle</Text>
      <Text style={styles.text}>
        Esta pantalla demuestra la navegación Stack. Puedes regresar
        usando el botón de retroceso en el header.
      </Text>
    </View>
  );
}
```

**¿Por qué no tiene botón de retroceso propio?**
No hace falta. El Stack Navigator agrega automáticamente una flecha de retroceso (←) en el lado izquierdo del header cada vez que hay una pantalla debajo en la pila. Al presionarla, el Stack destruye `DetailScreen` y regresa a `HomeScreen`. Esto es el comportamiento estándar que los usuarios esperan en cualquier app móvil.

**¿Qué evidencia aporta esta pantalla al taller?**
Evidencia que el Stack Navigator funciona: se puede ir de `HomeScreen` → `DetailScreen` y regresar. También muestra que el header con el botón de retroceso se genera automáticamente sin escribir código adicional.

---

### `ProfileScreen.js` – Pantalla de Perfil

Esta pantalla forma parte del Bottom Tab Navigator y del Drawer. Su propósito dentro del taller es ser una de las tres pestañas del menú inferior (Inicio, Perfil, Configuración) que pide el enunciado.

```jsx
export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil de Usuario</Text>
      <Text style={styles.subtitle}>Pantalla accesible desde el Bottom Tab y el Drawer Menu</Text>
    </View>
  );
}
```

**¿Por qué no tiene más contenido?**
El taller pide que exista la pantalla de Perfil como destino de navegación, no que tenga formulario de edición ni datos reales. El objetivo es demostrar que la navegación funciona, que el Tab inferior muestra las tres pestañas y que cada pestaña lleva a una pantalla diferente.

**¿Desde dónde es accesible esta pantalla?**
Desde dos lugares:
1. La pestaña "Perfil" del menú inferior (Bottom Tab).
2. El ítem "Perfil" del menú lateral (Drawer), si se quiere ir directamente desde ahí.

Que una misma pantalla sea accesible desde múltiples puntos de la app es una característica normal de React Navigation.

---

### `SettingsScreen.js` – Pantalla de Configuración

Igual que `ProfileScreen`, esta pantalla existe para completar las tres pestañas del Bottom Tab Navigator que requiere el taller. Sin ella, el menú inferior solo tendría Inicio y Perfil.

```jsx
export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>
      <Text style={styles.subtitle}>Opciones de la aplicación</Text>
    </View>
  );
}
```

**¿Por qué el estilo usa `justifyContent: 'center'` y `alignItems: 'center'`?**
`justifyContent: 'center'` centra el contenido verticalmente dentro del `View`. `alignItems: 'center'` lo centra horizontalmente. Juntos, colocan el texto exactamente en el centro de la pantalla, que es la mejor presentación visual cuando una pantalla tiene poco contenido.

**¿Para qué sirve `flex: 1` en el container?**
`flex: 1` le dice al `View` que ocupe todo el espacio disponible en su dimensión principal. Sin `flex: 1`, el contenedor solo tendría el tamaño de su contenido (el texto) y el `justifyContent: 'center'` no funcionaría porque no habría espacio libre donde centrar.

---

## Preguntas frecuentes que puede hacer el instructor

**¿Por qué separaste la app en archivos diferentes?**
Para mantener el código organizado. Cada archivo tiene una responsabilidad clara: `App.js` maneja la navegación, y cada `Screen.js` maneja solo la lógica de su pantalla. Si todo estuviera en un solo archivo sería muy difícil de leer y mantener.

**¿Por qué usaste JavaScript y no TypeScript?**
El taller no requería TypeScript. JavaScript puro es suficiente para las funcionalidades pedidas y el código es más directo y sencillo de leer para quien está aprendiendo.

**¿Qué pasaría si no tuvieras `react-native-gesture-handler`?**
El `Drawer.Navigator` no funcionaría en Android. Esta librería necesita inicializarse en la primera línea de `App.js` para interceptar los gestos táctiles antes que cualquier otra cosa.

**¿Cómo harías para que la calculadora guarde el historial de operaciones?**
Agregaría un arreglo en el estado (`const [historial, setHistorial] = useState([])`) y cada vez que se realice una operación, haría `setHistorial([...historial, { operacion, resultado }])`. Luego mostraría ese arreglo con un `FlatList` debajo del resultado actual.

---

## Las otras carpetas y archivos del proyecto

Estas carpetas no contienen código que yo haya escrito, pero el instructor puede preguntar qué son y para qué sirven.

---

### Carpeta `.expo/`

Esta carpeta la genera Expo automáticamente cuando se ejecuta `npx expo start` por primera vez. Yo no la toco ni la creo manualmente. Contiene tres archivos:

- **`settings.json`**: guarda la configuración de la última sesión de desarrollo. Por ejemplo, si la app corrió en modo LAN o en modo túnel, si estaba en modo desarrollo (`"dev": true`), etc. Expo lo usa para recordar cómo estabas trabajando la vez anterior.

  ```json
  {
    "hostType": "lan",
    "dev": true,
    "minify": false
  }
  ```

  `"minify": false` significa que el código no está comprimido, lo cual facilita leer los errores durante el desarrollo.

- **`devices.json`**: guarda la lista de dispositivos que se han conectado a la app durante el desarrollo. Se actualiza solo cada vez que un celular escanea el QR.

- **`README.md`**: un archivo de texto que Expo genera para explicar qué es esta carpeta. No tiene código relevante.

**¿Por qué está en `.gitignore`?** Porque esta carpeta es temporal y específica del computador de cada desarrollador. Si alguien más descarga el proyecto, Expo la vuelve a generar automáticamente. No tiene sentido subir configuración local de un solo computador al repositorio.

---

### Carpeta `.vscode/`

Esta carpeta contiene configuración específica para Visual Studio Code. La genera el editor cuando se configuran ciertas opciones. Solo tiene dos archivos:

- **`settings.json`**: define comportamientos automáticos del editor para este proyecto:

  ```json
  {
    "editor.codeActionsOnSave": {
      "source.fixAll": "explicit",
      "source.organizeImports": "explicit"
    }
  }
  ```

  `"source.fixAll"` hace que al guardar un archivo, el editor corrija automáticamente los errores de formato que pueda detectar. `"source.organizeImports"` ordena los imports alfabéticamente al guardar.

- **`extensions.json`**: lista de extensiones de VS Code recomendadas para trabajar con este proyecto. Cuando alguien abre el proyecto en VS Code, el editor puede sugerir instalarlas.

**¿Puedo borrar esta carpeta?** Sí, no afecta el funcionamiento de la app. Solo afecta el comportamiento del editor de código.

---

### Carpeta `scripts/`

Contiene un solo archivo: `reset-project.js`. Es un script de Node.js que viene incluido por defecto en la plantilla de Expo. Su función es limpiar el proyecto para dejarlo como si fuera nuevo: mueve el código de ejemplo a una carpeta de respaldo y crea una estructura vacía.

Se ejecuta con el comando `npm run reset-project` que está definido en `package.json`. **Para este taller nunca lo usé**, porque ya teníamos el código del proyecto. Si alguna vez se ejecutara por accidente, borraría las pantallas que creé.

---

### Carpeta `assets/`

Contiene los recursos estáticos de la aplicación: imágenes, íconos, fuentes, etc. Tiene dos subcarpetas:

- **`expo.icon/`**: contiene el ícono de la app en diferentes tamaños y formatos (para Android, iOS, web). Expo los genera automáticamente al crear el proyecto. El `icon.json` dentro es la configuración de los íconos adaptativos de Android.

- **`images/`**: carpeta para guardar imágenes que se usen dentro de la app. En este proyecto no usé imágenes propias en las pantallas, pero la carpeta existe por si se necesitan en el futuro.

**¿Cómo se usa una imagen de `assets` en el código?**
```jsx
import { Image } from 'react-native';
const logo = require('../assets/images/logo.png');

<Image source={logo} style={{ width: 100, height: 100 }} />
```

---

### Carpeta `node_modules/`

Esta es la carpeta más grande del proyecto (puede pesar varios cientos de MB). Contiene todas las librerías instaladas: React, React Native, React Navigation, el Picker, etc. La genera npm automáticamente cuando se ejecuta `npm install`.

**Regla de oro:** Nunca se sube al repositorio (por eso está en `.gitignore`). Si alguien descarga el proyecto sin esta carpeta, solo necesita correr `npm install` y npm descarga e instala todo lo que esté listado en `package.json`.

---

### Archivo `.gitignore`

Le dice a Git qué archivos y carpetas **no** debe rastrear ni subir al repositorio. Las entradas más importantes son:

```
node_modules/    ← pesa mucho y se puede regenerar con npm install
.expo/           ← configuración local temporal
dist/            ← archivos de compilación para producción
```

**¿Para qué sirve Git en un proyecto como este?** Git es un sistema de control de versiones. Permite guardar el historial de cambios del código, trabajar en equipo sin pisarse los archivos, y volver a una versión anterior si algo se rompe.

---

### Archivo `package-lock.json`

Es un archivo generado automáticamente por npm junto con `package.json`. Mientras `package.json` dice "necesito React Navigation versión 7 o mayor", `package-lock.json` dice exactamente "instalé la versión 7.2.5 de este archivo con este hash de seguridad". Garantiza que si alguien más instala el proyecto con `npm install`, obtenga exactamente las mismas versiones que yo usé, sin que nada cambie por actualizaciones automáticas.

**¿Yo lo edité?** No, nunca se edita a mano. npm lo actualiza automáticamente cada vez que se instala o actualiza una dependencia.

---

### Archivo `app.json`

Archivo de configuración de Expo. Define las propiedades de la aplicación:

```json
{
  "expo": {
    "name": "TallerNavegacionMovil",
    "slug": "tallernavegacionmovil",
    "version": "1.0.0",
    "web": {
      "output": "single"
    }
  }
}
```

- **`name`**: el nombre que aparece debajo del ícono en el celular.
- **`slug`**: identificador único del proyecto en los servidores de Expo (sin espacios ni caracteres especiales).
- **`version`**: la versión de la aplicación.
- **`web.output: "single"`**: le dice a Expo que esta app usa JavaScript estándar y no el sistema experimental de Expo Router. Es necesario para que el proyecto funcione sin errores al iniciar con `npx expo start`.

---

### Archivo `LICENSE`

Contiene la licencia legal del proyecto. La plantilla de Expo incluye la licencia MIT por defecto, que básicamente dice que cualquiera puede usar, copiar y modificar el código libremente. Para un proyecto académico no tiene mayor relevancia práctica.

### ¿Cuál es la diferencia entre JS y JSX?

JS = JavaScript normal. Solo lógica: funciones, variables, arreglos, cálculos. Ejemplo: Array.from(...), parseFloat(...), if/else.
JSX = JavaScript + interfaces visuales. Mezcla código JS con etiquetas que parecen HTML pero son componentes de React Native. Ejemplo: <View>, <Text>, <Pressable>. 