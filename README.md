#App de Tareas

##Introducción
El objetivo es crear una app funcional en **React Native + Expo**, utilizando APIs nativas del dispositivo, persistencia local y navegación entre pantallas.

La app permite:

- Crear tareas con descripción y horario  
- Guardarlas localmente  
- Programar notificaciones  
- Sacar foto o elegir desde galería  
- Obtener ubicación  
- Seleccionar contacto del dispositivo  
- Crear evento en calendario  
- Ver detalle completo de cada tarea  
- Eliminar tareas  

--- 

#PARCIAL 1 — Funcionalidades implementadas

###Pantallas obligatorias
- Login  
- Register  
- Home  
- Nueva tarea (TaskScreen)  
- Detalle de tarea (TaskDetailScreen)

###CRUD básico de tareas
- Crear tarea  
- Guardar en **AsyncStorage**  
- Listar tareas en Home  
- Ver detalle  
- Eliminar tarea  

###Navegación
- Stack Navigator  
- Pasaje de parametros entre pantallas  
- Botón “Volver”

###Validaciones
- Campos vacios  
- Formato de horario (HH:MM)  
- Rango válido (00:00 a 23:59)

###Notificaciones locales
- Programación segun horario ingresado  
- Cálculo de segundos hasta la próxima ejecución  
- Ajuste automático si la hora ya pasó  
- Uso de `expo-notifications` 

###Persistencia
- Guardado de tareas en **AsyncStorage**  
- Lectura en Home  
- Eliminación persistente  

#Link de intalacion APK (Preview – EAS Build)
https://expo.dev/accounts/yeni_fer/projects/AppTareas/builds/2f44c51d-1706-496d-8b80-8ce5d6e7a3cd

##Cómo instalarlo:

Abrir el link desde el celular

Descargar el archivo .apk

Permitir “Instalar aplicaciones desde fuentes externas”

Abrir el APK y completar la instalación

---

#PARCIAL 2 — Funcionalidades agregadas

###Cámara
- Permiso de cámara  
- Sacar foto  
- Guardar foto en la tarea  
- Mostrar foto en el detalle  

###Galería
- Elegir imagen desde la galería  
- Guardar foto en la tarea  

###Ubicación
- Permiso de ubicación  
- Obtener coordenadas (lat, lon)  
- Guardarlas en la tarea  
- Mostrar ubicación en el detalle  

###Contactos
- Permiso de contactos  
- Listado de contactos del dispositivo  
- Selección de contacto 
- Mostrar contacto en el detalle  

###Calendario
- Permiso de calendario  
- Crear evento en calendario  
- Guardar ID del evento  
- Mostrar ID en el detalle   

###Mejoras visuales
- Botones estilizados  
- Lista de contactos con diseño  
- Imagen en vista previa  
- Mensajes de validación y feedback

#Link de intalacion APK (Preview – EAS Build)
https://expo.dev/accounts/yeni_fer/projects/AppTareas/builds/c6e4c70f-8cc1-4b1e-8fd8-49c233f6a79d

---

#Tecnologías utilizadas

###Frontend
- React Native  
- Expo SDK  

###Librerías
- `expo-notifications`  
- `expo-image-picker`  
- `expo-location`  
- `expo-contacts`  
- `expo-calendar`  
- `@react-native-async-storage/async-storage`

###Navegación
- `@react-navigation/native`  
- `@react-navigation/stack`

---

#Cómo ejecutar el proyecto

```bash
npm install
npx expo start
```

#Tests con Jest + React Native Testing Library

La app incluye 3 tests:
-Test de componente reutilizable
-Test de función/lógica de negocio
-Test de store global / custom hook

Cómo correr los tests

```bash
npm test
```

Esto ejecuta Jest usando la configuración definida en:
jest.config.js
__tests__/

##¿Qué se prueba?
1. Componente reutilizable
Se verifica que el componente renderiza correctamente y responde a interacciones.
Ejemplo:
Render del título
Botón que dispara un callback
Componente que muestra props dinámicas

2. Función o lógica de negocio
Se prueba una función pura, por ejemplo:
Validación de horario
Formateo de texto
Cálculo de segundos para notificación

3. Store global / custom hook
Como tu proyecto usa Zustand, se prueba:
Estado inicial
Acción que actualiza el store
Persistencia o cambios de estado
