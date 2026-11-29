# MiApp

Base profesional de una aplicación Android construida con **React Native + Expo (SDK 58) + TypeScript** y navegación con **Expo Router**. Incluye cuentas de usuario con **Firebase Auth** (correo y Google), pantalla de inicio, bloc de notas, ajustes e información de la app, tema claro/oscuro persistente, estados de carga y error, pruebas automatizadas y configuración de **EAS Build** para generar un APK instalable.

---

## Índice

1. [Características](#características)
2. [Requisitos](#requisitos)
3. [Instalación](#instalación)
4. [Configurar Firebase (cuentas de usuario)](#configurar-firebase-cuentas-de-usuario)
   - [Amigos: crear Firestore](#amigos-crear-firestore)
   - [Chat directo entre teléfonos (P2P)](#chat-directo-entre-teléfonos-p2p)
   - [Notificaciones](#notificaciones)
   - [Anuncios](#anuncios)
5. [Ejecutar en desarrollo](#ejecutar-en-desarrollo)
6. [Comprobaciones de calidad](#comprobaciones-de-calidad)
7. [Generar el APK con EAS Build](#generar-el-apk-con-eas-build)
8. [Compilar el APK localmente (opcional)](#compilar-el-apk-localmente-opcional)
9. [Despliegue](#despliegue)
10. [Estructura del proyecto](#estructura-del-proyecto)
11. [Guía de desarrollo](#guía-de-desarrollo)
12. [Solución de problemas](#solución-de-problemas)

---

## Características

| Área | Detalle |
| --- | --- |
| Navegación | Expo Router con barra de pestañas nativa (Material 3 en Android): **Inicio**, **Notas**, **Amigos**, **Comunidades** y **Ajustes** (siempre al final). Rutas tipadas (`typedRoutes`). Pantalla 404 personalizada. |
| Diseño | Sistema de diseño propio (`src/constants/theme.ts`): colores claro/oscuro (neutros con un acento verde azulado, sin degradados), bordes finos con sombras mínimas, espaciado, radios y tipografía. Iconos Material Symbols vía `expo-symbols`. Contenido con ancho máximo para tablets. |
| Cuentas | Hay que iniciar sesión para usar la app. Registro con nombre, correo y contraseña (se envía un correo de verificación), inicio de sesión con correo o con **Google** (Android), recuperación de contraseña y cierre de sesión en *Ajustes*. La sesión se recuerda entre aperturas. Firebase Auth. |
| Actualizaciones | *Ajustes → Actualizaciones*: buscar e instalar versiones nuevas sin reinstalar el APK (EAS Update) y opción **Actualizar automáticamente** (al abrir la app descarga la versión nueva y ofrece reiniciar). |
| Inicio | Muro con tus publicaciones y las de la gente que **sigues**: texto (hasta 1000 caracteres), una foto y un enlace a un archivo o página (por ejemplo, de Google Drive). Cada publicación dura **24 horas** y muestra cuánto le queda. Se puede dar «me gusta» y borrar las propias. Hace falta tener nombre de usuario (pestaña Amigos) para publicar. Arriba, la pestaña **Cuentas recomendadas** muestra perfiles al azar de otras personas de la app (sin ti ni a quien ya sigues) con botón **Seguir** y «Ver otras cuentas». |
| Anuncios | En Android, una fila de anuncio nativo (Google AdMob) con forma de chat y la etiqueta **Anuncio** cada 5 publicaciones y cada 4 cuentas recomendadas. Sin ventanas emergentes ni pantalla completa. En la web no hay anuncios. |
| Perfiles | Foto de perfil, nombre visible y descripción (hasta 160 caracteres) editables. Cada perfil muestra seguidores, seguidos, sus publicaciones activas y el botón **Seguir** (sin aceptación; aparte de Amigos, que sirve para el chat). Búsqueda de personas por @usuario. |
| Notas | Bloc de notas: crea, edita y elimina notas. Todo lo que escribes se guarda automáticamente en el dispositivo (AsyncStorage), aunque cierres la app. Cada cuenta tiene sus propias notas en ese dispositivo. La primera línea se usa como título; las notas vacías se descartan al salir. |
| Ajustes | Tema (Sistema / Claro / Oscuro), notificaciones (mensajes y solicitudes de amistad) y modo de prueba de errores. Se guardan en el dispositivo con AsyncStorage. |
| Estados | Esqueletos de carga, indicadores, «deslizar para actualizar», mensajes de error con botón **Reintentar**, avisos no bloqueantes y `ErrorBoundary` global. |
| Comunidades | Espacios públicos que crea cualquier persona con nombre y descripción. Se buscan por nombre y cualquiera se **une** o **sale** con un botón. Solo los miembros publican, y **solo texto** (hasta 1000 caracteres). Cada autor borra lo suyo y quien creó la comunidad puede borrar cualquier publicación o **eliminar la comunidad** entera (con sus publicaciones y miembros). No caducan. |
| Información | *Ajustes → Información de la app*: versión, compilación, identificador, fecha de instalación, datos del dispositivo y tecnologías (`expo-application`, `expo-device`, `expo-constants`). |
| Calidad | TypeScript estricto, ESLint (`eslint-config-expo`), Jest + React Native Testing Library. |
| Compilación | `eas.json` con perfil `preview` (APK) y `production` (AAB para Google Play). |

> **Probar los mensajes de error:** en *Ajustes → Desarrollo* activa **Simular errores de red** y vuelve a *Inicio*: el muro de publicaciones mostrará el error y el botón *Reintentar*.

---

## Requisitos

- **Node.js 20.19 o superior** (recomendado Node 22 LTS) y npm.
- **Git**.
- Para probar en un teléfono: la app **Expo Go** (Google Play) o un emulador Android.
- Para generar el APK en la nube: una cuenta gratuita en **[expo.dev](https://expo.dev/signup)**.
- Solo para compilación local: **JDK 17** y **Android SDK** (Android Studio).

---

## Instalación

```bash
git clone <URL-del-repositorio> MiApp
cd MiApp
npm install
```

> Para añadir nuevas dependencias usa siempre `npx expo install <paquete>`: elige la versión compatible con el SDK de Expo.

---

## Configurar Firebase (cuentas de usuario)

La app usa **Firebase Authentication**. Necesitas un proyecto de Firebase propio (gratis). Los valores que se copian a `app.json` son públicos (identifican la app), no son contraseñas.

1. Entra en [console.firebase.google.com](https://console.firebase.google.com), pulsa **Crear un proyecto** y sigue los pasos (Google Analytics es opcional).
2. **Authentication → Comenzar → Método de inicio de sesión**: activa **Correo electrónico/contraseña** y **Google** (elige tu correo de asistencia y guarda).
3. **Configuración del proyecto (⚙️) → General → Tus apps → icono web `</>`**: registra una app web (por ejemplo «MiApp web»). Copia los valores de `firebaseConfig` en `app.json`:

   ```json
   "extra": {
     "firebase": {
       "apiKey": "AIza...",
       "authDomain": "tu-proyecto.firebaseapp.com",
       "projectId": "tu-proyecto",
       "storageBucket": "tu-proyecto.firebasestorage.app",
       "messagingSenderId": "1234567890",
       "appId": "1:1234567890:web:abc123"
     },
     "googleWebClientId": "1234567890-xxxx.apps.googleusercontent.com"
   }
   ```

4. **`googleWebClientId`** (solo para Google): en **Authentication → Método de inicio de sesión → Google → Configuración del SDK web**, copia el **ID de cliente web**.
5. **Huella SHA‑1 (solo para Google)**: en **Configuración del proyecto → General → Tus apps**, añade una app **Android** con el paquete `com.sebatrop28.miapp` y pega la huella SHA‑1 del certificado con el que EAS firma tu APK. Para verla, en PowerShell dentro de la carpeta del proyecto:

   ```powershell
   npx eas-cli@latest credentials -p android
   ```

   Elige el perfil `preview` y copia el valor **SHA1 Fingerprint**. Si luego publicas en Google Play, añade también la SHA‑1 de **Play Console → Integridad de la app**. No hace falta descargar `google-services.json`.
6. Haz commit de `app.json` y genera el APK de nuevo (`npm run build:apk`).

> - Sin estos valores la app abre la pantalla de inicio de sesión con un aviso y no deja entrar.
> - El botón **Continuar con Google** solo aparece en Android y cuando `googleWebClientId` está completo. Usa código nativo, así que **no funciona en Expo Go**: pruébalo con el APK de EAS (`npm run build:apk`) o con `npm run android`.
> - Las notas creadas antes de existir las cuentas pasan a la primera cuenta que inicie sesión en ese teléfono.

### Amigos: crear Firestore

La pestaña **Amigos** guarda en Cloud Firestore el nombre de usuario, el nombre visible, la llave pública del chat, las solicitudes y las amistades. Los mensajes del chat solo pasan por Firestore **cifrados de extremo a extremo**, mientras esperan a que el amigo los reciba (ver abajo).

1. En la consola de Firebase abre **Bases de datos y almacenamiento → Firestore Database** y pulsa **Crear base de datos**.
2. Elige **Edición Standard**, una ubicación cercana (por ejemplo `southamerica-east1`) y el **modo de producción**. Pulsa **Crear**.
3. Abre la pestaña **Reglas**, borra lo que haya, pega todo el contenido de [`firestore.rules`](firestore.rules) y pulsa **Publicar**.

No hace falta recompilar el APK: Firestore usa el mismo `firebaseConfig`. Si la base de datos no existe o faltan las reglas, la pestaña Amigos muestra un aviso.

> Para probar las reglas en local: `npx firebase-tools emulators:start --only firestore` (requiere Java 21).

### Publicaciones (Inicio)

A diferencia del chat, las publicaciones **sí se guardan en Firestore, sin cifrar**, pero solo durante 24 horas.

- `posts/{id}`: autor (copia del perfil, verificada por las reglas), texto, enlace, tamaño de la foto, lista de «me gusta» y fecha. Inicio muestra en tiempo real las 50 más recientes de las últimas 24 h de ti y de quienes sigues.
- **Caducidad:** pasadas 24 h dejan de mostrarse. Al abrir Inicio, la app borra hasta 20 publicaciones caducadas (y sus fotos); las reglas permiten a cualquier cuenta borrar una publicación caducada, pero no una activa ajena.
- `follows/{seguidor_seguido}`: quién sigue a quién. Solo puedes crear o borrar los tuyos.
- `profiles/{uid}`: además del usuario, `displayName`, `bio` y `avatarUpdatedAt` son editables por su dueño; el @usuario no se puede cambiar.
- **Cuentas recomendadas:** se leen hasta 30 perfiles desde un id al azar (`documentId()`) y otros 30 desde el principio, se quitan los tuyos y los que sigues y se eligen 8 al azar. No necesita índices ni cambios en las reglas.
- `avatars/{uid}`: la foto de perfil, recortada a 256×256 px en JPEG (menos de 200 KB). Se guarda en el teléfono y solo se vuelve a descargar cuando cambia.
- **Índice obligatorio** (`firestore.indexes.json`): sin él, Inicio muestra un error. Créalo en Firebase → *Firestore Database* → *Índices* → *Compuesto* → *Crear índice*: colección `posts`, campos `authorUid` *Ascendente* y `createdAt` *Descendente*, ámbito *Colección*. O con la CLI: `npx firebase-tools deploy --only firestore:indexes`.
- `postImages/{id}`: la foto en base64, en un documento aparte para que el muro cargue rápido. Se reduce a 1080 px y se comprime en JPEG hasta que ocupe menos de 900 KB, así que no hace falta Firebase Storage (que exige el plan de pago).
- Las reglas solo permiten que el autor borre su publicación y que cada cuenta dé o quite **su propio** «me gusta». Las publicaciones no se pueden editar.

### Comunidades

Como las publicaciones, se guardan en Firestore **sin cifrar**.

- `communities/{id}`: nombre, `nameLower` (para buscar por el comienzo del nombre), descripción, creador y número de miembros. No se pueden editar ni borrar.
- `communityMembers/{comunidad_uid}`: quién está en cada comunidad. Al unirse o salir, las reglas exigen que el contador cambie exactamente en ±1 en la misma operación.
- `communities/{id}/posts/{postId}`: autor, texto y fecha. Las reglas solo aceptan esos campos (nada de fotos ni enlaces), exigen ser miembro para publicar y solo dejan borrar al autor o a quien creó la comunidad.
- Eliminar una comunidad: solo quien la creó. La app la marca con `deleting: true` (las reglas solo dejan a quien la creó quitar miembros ajenos en ese estado), borra sus publicaciones y miembros leyendo del servidor (no funciona sin conexión) y al final la comunidad, así que si falla a mitad se puede reintentar.
- No necesitan índices compuestos: todas las consultas usan un solo campo.

### Chat directo entre teléfonos (P2P)

Toca un amigo en la pestaña **Amigos** para abrir el chat. Los mensajes viajan de teléfono a teléfono por WebRTC (canal cifrado con DTLS) y se guardan **solo** en los dos teléfonos.

- **Si los dos tienen la app abierta**, el mensaje va directo de teléfono a teléfono.
- **Si tu amigo no está conectado** (pasan 8 s sin conexión directa), el mensaje se cifra en tu teléfono con la llave pública de tu amigo y se deja en la colección `relay` de Firestore. Cuando tu amigo abre la app, lo descarga, lo descifra y lo borra de Firestore. Estados: ⏱ solo en tu teléfono, ✓ esperando cifrado en Firebase, ✓✓ recibido.
- **Cifrado:** NaCl `box` (X25519 + XSalsa20-Poly1305, librería `tweetnacl`). Cada cuenta genera su llave privada en el teléfono y la guarda con `expo-secure-store` (Android Keystore); solo la llave pública se publica en `profiles/{uid}.publicKey`. Firebase no puede leer los mensajes.
- **Limitación:** la llave es por teléfono. Si una cuenta entra en otro teléfono o reinstala la app, se crea una llave nueva y los mensajes que estaban esperando con la llave anterior se muestran como «no se pudo leer».
- **Firestore solo se usa para «presentar» a los dos teléfonos** (colección `calls`: la oferta y la respuesta WebRTC). Ese documento se borra en cuanto conectan y nunca contiene mensajes.
- **Redes que bloquean P2P:** algunas redes móviles o corporativas no permiten la conexión directa. En ese caso hace falta un servidor TURN, que reenvía los datos cifrados sin guardarlos. Se configura en `app.json → extra.webrtc.iceServers` sin cambiar código:
  ```json
  "webrtc": { "iceServers": [{ "urls": "turn:tu-servidor:3478", "username": "usuario", "credential": "clave" }] }
  ```
- **Imágenes:** el botón de imagen elige una foto de la galería. Se reduce a 1280 px, se comprime en JPEG y viaja en trozos por la misma conexión directa. Se guarda en la carpeta privada de la app (`Documents/chat/…`) en los dos teléfonos. Si el amigo no está conectado, la imagen viaja cifrada por el buzón de Firestore (en partes de hasta 900 KB) y se borra al recibirla. Desde la web no se pueden enviar imágenes.
- WebRTC es código nativo: **no funciona en Expo Go**. Hace falta el APK (`npm run build:apk`). Cada vez que se agregan módulos nativos sube la versión de la app (chat: `1.1.0`, imágenes: `1.2.0`, mensajes cifrados en espera: `1.3.0`, notificaciones: `1.4.0`), y las actualizaciones OTA nuevas solo llegan a los APK compilados con esa versión.

### Notificaciones

Avisos de **mensajes nuevos**, **solicitudes de amistad** y **solicitudes aceptadas** con `expo-notifications`. Al tocar uno se abre el chat o la pestaña Amigos. Se activan en **Ajustes → Notificaciones**: la primera vez Android pide permiso; si se negó, el interruptor ofrece abrir los ajustes del teléfono. En Android hay dos canales (`Mensajes` y `Amigos`) que el usuario puede silenciar por separado. En la web no hay notificaciones.

- **Con la app abierta o en segundo plano** se muestran como notificaciones locales. No se avisa del chat que tienes en pantalla.
- **Con la app cerrada** llegan por push (servicio Expo Push → Firebase Cloud Messaging): mensajes y solicitudes aceptadas. Al activar el interruptor, el teléfono guarda su token en `pushTokens/{uid}`; el amigo que te deja un mensaje en espera o acepta tu solicitud manda la push directamente desde su teléfono. Solo tus amigos pueden leer el token, así que las solicitudes de desconocidos se avisan solo con la app abierta o en segundo plano. El texto de los mensajes **no** viaja en la push (siguen cifrados): solo «Ana te envió un mensaje». Al desactivar el interruptor o cerrar sesión, el token se borra.
- Requiere el APK `1.4.0` o superior (módulo nativo nuevo) y publicar las reglas de `firestore.rules` (colección `pushTokens`).

**Configuración única para las push con la app cerrada** (sin esto, el resto funciona igual pero sin avisos con la app cerrada):

1. En la [consola de Firebase](https://console.firebase.google.com/) → proyecto `app-de-particion` → ⚙ **Configuración del proyecto** → **General** → **Agregar app** → Android, con el paquete `com.sebatrop28.miapp`. Descarga `google-services.json`, ponlo en la raíz del proyecto y añade `"googleServicesFile": "./google-services.json"` dentro de `expo.android` en `app.json`. Este archivo puede subirse al repositorio (no es secreto: solo identifica el proyecto).
2. En Firebase → **Configuración del proyecto** → **Cuentas de servicio** → **Generar nueva clave privada**. Ese JSON **sí es secreto: no lo subas a Git**.
3. Súbelo a EAS: `npx eas-cli@latest credentials` → Android → `production`/`preview` → **Google Service Account** → **Manage your Google Service Account Key for Push Notifications (FCM V1)** → sube el JSON. ([Guía de Expo](https://docs.expo.dev/push-notifications/fcm-credentials/))
4. Compila un APK nuevo (`npm run build:apk`, o fusiona en `main` y el flujo lo hace solo) e instálalo.

### Anuncios

Anuncios **nativos** de Google AdMob (`react-native-google-mobile-ads`) que se ven como una fila de chat (icono, título, una línea y la etiqueta «Anuncio») dentro de *Inicio → Publicaciones* (cada 5 publicaciones) y *Inicio → Cuentas recomendadas* (cada 4 cuentas). Si no hay anuncio disponible, la fila no ocupa espacio. Al abrir la app se pide el consentimiento de anuncios cuando la ley lo exige (UE/Reino Unido, formulario de Google UMP) y después se inicia el SDK. Solo Android; en la web no hay anuncios. Requiere el APK `1.5.0` o superior.

La política de privacidad (obligatoria para AdMob y Google Play) está en [`PRIVACIDAD.md`](PRIVACIDAD.md).

Mientras no haya cuenta propia se usan los **IDs de prueba de Google** (anuncios de ejemplo, sin ingresos). Para cobrar:

1. Crea la app de Android y un bloque de anuncios **Nativo** en [AdMob](https://admob.google.com).
2. Pon el **ID de la app** (`ca-app-pub-…~…`) en `androidAppId` del plugin `react-native-google-mobile-ads` en `app.json`, y el **ID del bloque** (`ca-app-pub-…/…`) en `PRODUCTION_NATIVE_AD_UNIT_ID` de `src/constants/ads.ts`. En desarrollo (`__DEV__`) se siguen usando los de prueba.
3. En AdMob → **Privacidad y mensajes**, crea el mensaje de consentimiento (RGPD).
4. Compila un APK nuevo.

---

## Ejecutar en desarrollo

```bash
npm start          # inicia Metro y muestra un código QR (Expo Go)
npm run android    # compila la app nativa y la instala en un emulador/dispositivo (requiere JDK 17 + Android SDK)
```

- **Teléfono físico (sin Android Studio):** instala *Expo Go*, conecta el teléfono a la misma red Wi‑Fi, ejecuta `npm start` y escanea el QR.
- **Emulador:** abre un AVD desde Android Studio, ejecuta `npm start` y pulsa `a` en la terminal de Metro.

---

## Comprobaciones de calidad

| Comando | Qué hace |
| --- | --- |
| `npm run typecheck` | Verifica los tipos con TypeScript (`tsc --noEmit`). |
| `npm run lint` | Analiza el código con ESLint. |
| `npm test` | Ejecuta las pruebas de Jest. |
| `npm run check` | Ejecuta las tres anteriores en orden. |
| `npm run doctor` | Diagnostica la configuración y versiones con `expo-doctor`. |

Las pruebas están en `__tests__/` (archivos `*-test.ts(x)`) y cubren utilidades, almacenamiento de ajustes y notas, servicios de Firebase, chat y publicaciones, el hook `useAsync`, componentes de estado y la navegación entre pantallas.

---

## Generar el APK con EAS Build

EAS Build compila la app en los servidores de Expo; no necesitas Android Studio.

1. **Inicia sesión** en Expo (una sola vez):

   ```bash
   npx eas-cli@latest login
   ```

2. **Vincula el proyecto** con tu cuenta (una sola vez). Este comando crea el proyecto en expo.dev y añade `extra.eas.projectId` a `app.json`; haz commit de ese cambio:

   ```bash
   npx eas-cli@latest init
   ```

3. **Lanza la compilación del APK** (perfil `preview`):

   ```bash
   npm run build:apk
   # equivalente a: npx eas-cli@latest build --platform android --profile preview
   ```

   La primera vez EAS preguntará si debe **generar un keystore** de Android: responde que sí. EAS lo guarda de forma segura en tu cuenta y lo reutiliza en cada compilación.

4. Al terminar (normalmente 10–20 min en el plan gratuito), la terminal y la página del build en expo.dev muestran un **enlace y un QR para descargar el `.apk`**.

5. **Instalar el APK:**
   - En el teléfono: abre el enlace, descarga el archivo y permite «instalar apps de origen desconocido».
   - Con cable: `adb install ruta/al/archivo.apk`.
   - En un emulador: `npx eas-cli@latest build:run -p android --latest`.

### Publicación automática al fusionar en `main` (EAS Workflows)

[`.eas/workflows/deploy-apk.yml`](.eas/workflows/deploy-apk.yml) se ejecuta en los servidores de Expo cada vez que llega un commit a `main`:

1. Calcula la **huella nativa** del proyecto (`runtimeVersion: { "policy": "fingerprint" }`).
2. Si ya existe un APK `preview` con esa huella, **publica una actualización OTA** en el canal `preview`; los teléfonos la reciben al abrir la app.
3. Si no existe (se agregó o actualizó un paquete nativo), **compila un APK nuevo**. El enlace de descarga aparece en expo.dev → tu proyecto → **Builds**.

Configuración, una sola vez: en expo.dev abre el proyecto → **Project settings → GitHub**, instala la app de GitHub de Expo y conecta el repositorio `Sebatrop28/MiApp`. No hace falta guardar tokens en GitHub. El progreso se ve en expo.dev → **Workflows**.

### Publicar una actualización sin reinstalar (EAS Update)

Los cambios de código y textos (todo lo que está en `src/`) se pueden enviar a los teléfonos que ya tienen el APK instalado:

```powershell
git pull
npm run update:apk     # teléfonos con el APK (canal preview)
npm run update:play    # app de Google Play (canal production)
```

Al abrir la app, si *Actualizar automáticamente* está activado, se descarga la versión nueva y aparece «Actualización lista → Reiniciar ahora». También se puede buscar a mano en *Ajustes → Actualizaciones*.

> - Solo funciona en APK/AAB generados **después** de añadir esta función (necesitan `expo-updates` y el canal de `eas.json`).
> - Si cambias dependencias nativas (`npx expo install` de un paquete con código nativo) o la `version` de `app.json`, tienes que generar un APK nuevo con `npm run build:apk`: las actualizaciones solo llegan a APKs con la misma `runtimeVersion` (política `fingerprint`: la huella de todo el código nativo).

### Perfiles de `eas.json`

| Perfil | Formato | Uso |
| --- | --- | --- |
| `preview` | `.apk` | Instalación directa y pruebas internas. |
| `production` | `.aab` | Publicación en Google Play (incrementa `versionCode` automáticamente). |

El identificador de la app en Android es `com.sebatrop28.miapp` (`app.json → expo.android.package`). **Cámbialo antes de la primera publicación** si quieres otro: no se puede modificar después de subir la app a Google Play.

---

## Compilar el APK localmente (opcional)

Si tienes JDK 17 y Android SDK (`ANDROID_HOME` configurado):

```bash
npx expo prebuild --platform android   # genera la carpeta android/ (no se versiona)
cd android
./gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/app-release.apk
```

> El APK local de *release* se firma con la clave de depuración de React Native: sirve para pruebas, **no para publicar**. Para builds firmados usa EAS o configura tu propio keystore.

También puedes compilar con la infraestructura de EAS en tu máquina: `npx eas-cli@latest build -p android --profile preview --local`.

---

## Despliegue

### Distribución directa (APK)

Comparte el enlace del build `preview` de expo.dev, o sube el `.apk` a Google Drive, GitHub Releases, Firebase App Distribution, etc.

### Google Play

1. Crea una cuenta de desarrollador en [Google Play Console](https://play.google.com/console) (pago único) y crea la aplicación.
2. Genera el AAB: `npm run build:aab`.
3. La **primera subida** debe hacerse manualmente desde Play Console (pista *Prueba interna*).
4. Para las siguientes, crea una cuenta de servicio de Google Cloud con acceso a Play Console ([guía](https://docs.expo.dev/submit/android/)), y ejecuta:

   ```bash
   npm run submit:android   # sube el último build de producción a la pista "internal"
   ```

### Actualizaciones OTA (opcional)

EAS Update ya está configurado: ver [Publicar una actualización sin reinstalar](#publicar-una-actualización-sin-reinstalar-eas-update) ([documentación](https://docs.expo.dev/eas-update/introduction/)).

---

## Estructura del proyecto

```
MiApp/
├── __tests__/                 # Pruebas Jest (*-test.ts / *-test.tsx)
├── test-utils/                # Sustitutos para pruebas (p. ej. Firebase Auth en memoria)
├── assets/images/             # Icono, icono adaptable y splash
├── src/
│   ├── app/                   # Rutas de Expo Router (cada archivo = pantalla)
│   │   ├── _layout.tsx        # Layout raíz: proveedores, tema, Stack, ErrorBoundary, splash
│   │   ├── +not-found.tsx     # Pantalla 404
│   │   ├── (tabs)/            # Grupo de pestañas (no aparece en la URL)
│   │   │   ├── _layout.tsx    # Barra de pestañas nativa
│   │   │   ├── index.tsx      # Inicio      → /
│   │   │   ├── notes.tsx      # Notas       → /notes
│   │   │   ├── friends.tsx    # Amigos      → /friends
│   │   │   ├── communities.tsx # Comunidades → /communities
│   │   │   └── settings.tsx   # Ajustes     → /settings (última pestaña)
│   │   ├── about.tsx          # Información de la app (desde Ajustes) → /about
│   │   ├── new-community.tsx  # Crear comunidad → /new-community
│   │   ├── community/[id].tsx # Una comunidad y sus publicaciones → /community/:id
│   │   ├── note/[id].tsx      # Editor de una nota → /note/:id
│   │   ├── sign-in.tsx        # Iniciar sesión → /sign-in
│   │   ├── sign-up.tsx        # Crear cuenta → /sign-up
│   │   └── forgot-password.tsx # Recuperar contraseña → /forgot-password
│   ├── components/
│   │   ├── auth/              # Componentes de las pantallas de cuenta
│   │   ├── ui/                # Componentes base: Screen, Card, Button, ListRow, TextField, Icon...
│   │   └── feedback/          # LoadingState, SkeletonList, ErrorState, Banner
│   ├── config/                # Lectura de la configuración de Firebase (app.json → extra)
│   ├── constants/theme.ts     # Tokens de diseño (colores, espaciado, tipografía)
│   ├── context/               # Proveedores: ajustes, sesión, anuncios, notas, notificaciones, amigos y chat
│   ├── hooks/                 # useAppTheme, useAsync, useFeed, useFollowing, useAutoUpdate
│   ├── services/              # Acceso a datos: Firebase (Auth, Firestore), Google, chat P2P, anuncios, notificaciones y push, publicaciones, comunidades, almacenamiento
│   └── utils/                 # Funciones puras (errores, saludo, fechas...)
├── app.json                   # Configuración de Expo (nombre, paquete Android, iconos)
├── eas.json                   # Perfiles de EAS Build / Submit
├── eslint.config.js
├── jest.setup.ts
└── tsconfig.json              # TypeScript estricto + alias "@/..." → src/
```

Las carpetas `android/` e `ios/` **no se versionan**: se generan con `npx expo prebuild` (Continuous Native Generation). La configuración nativa se hace en `app.json` y con *config plugins*.

---

## Guía de desarrollo

- **Nueva pantalla:** crea un archivo en `src/app/`. Para que sea una pestaña, colócalo en `src/app/(tabs)/` y añade un `NativeTabs.Trigger` en `src/app/(tabs)/_layout.tsx`.
- **Navegar:** `const router = useRouter(); router.navigate('/settings')` o `<Link href="/about" />` (rutas tipadas).
- **Cargar datos:** envuelve la función en `useCallback` y usa `useAsync(fn)`; obtienes `status` (`loading` / `refreshing` / `success` / `error`), `data`, `error`, `reload()` y `refresh()`.
- **Nuevo ajuste persistente:** añade el campo a `Settings` y `DEFAULT_SETTINGS` en `src/services/settings-storage.ts`, valídalo en `sanitizeSettings` y úsalo con `useSettings().updateSetting(...)`.
- **Estilos:** usa siempre los tokens de `theme.ts` y `useAppTheme()` (`colors` y `shadow` para la sombra de tarjetas; la paleta es neutra con un solo acento verde azulado, sin degradados); evita colores sueltos. En `ListRow` el prop `tone` cambia el color del icono y `leading` permite poner un `Avatar`.
- **Iconos:** cualquier nombre de [Material Symbols](https://fonts.google.com/icons) (p. ej. `<Icon name="home" />`).

---

## Solución de problemas

| Problema | Solución |
| --- | --- |
| Versiones incompatibles | `npx expo install --fix` y luego `npm run doctor`. |
| Caché de Metro corrupta | `npx expo start -c`. |
| `eas build` pide `projectId` | Ejecuta `npx eas-cli@latest init` y haz commit de `app.json`. |
| El APK no se instala | Desinstala versiones previas firmadas con otra clave y habilita «orígenes desconocidos». |
| «Firebase no está configurado» al iniciar sesión | Completa `extra.firebase` en `app.json` (ver [Configurar Firebase](#configurar-firebase-cuentas-de-usuario)) y vuelve a compilar. |
| Google: error `DEVELOPER_ERROR` | La SHA‑1 del APK no está en Firebase o `googleWebClientId` es incorrecto. |
| «Este método de inicio de sesión no está activado» | Activa el proveedor en *Firebase → Authentication → Método de inicio de sesión*. |
| Gradle falla en local | Verifica JDK 17, `ANDROID_HOME` y vuelve a generar con `npx expo prebuild --clean`. |
