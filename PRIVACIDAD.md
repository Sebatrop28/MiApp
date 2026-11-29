# Política de privacidad de MiApp

**Última actualización:** 29 de noviembre de 2026

Esta política explica qué datos recoge la app **MiApp** (Android, paquete `com.sebatrop28.miapp`), para qué se usan y qué puedes hacer con ellos. MiApp la desarrolla y mantiene Yahir (en adelante, «nosotros»).

## 1. Datos que recogemos

| Dato | Para qué se usa | Dónde se guarda |
| --- | --- | --- |
| **Cuenta:** nombre, correo electrónico y contraseña, o tu cuenta de Google si entras con Google | Crear tu cuenta e iniciar sesión | Firebase Authentication (Google). La contraseña nunca la vemos nosotros. |
| **Perfil público:** nombre de usuario, nombre visible, foto de perfil y descripción | Que otras personas te encuentren, te sigan o te agreguen como amigo | Cloud Firestore (Google) |
| **Publicaciones:** texto, foto y enlace que compartes en Inicio, y los «me gusta» | Mostrarlas a quienes te siguen. Caducan a las 24 horas | Cloud Firestore |
| **Comunidades:** comunidades que creas o a las que te unes, y lo que publicas en ellas | Mostrar la comunidad a sus miembros | Cloud Firestore |
| **Relaciones:** a quién sigues, tus seguidores, tus amigos y las solicitudes de amistad | Funciones sociales de la app | Cloud Firestore |
| **Mensajes del chat** | Hablar con tus amigos | Van directamente de teléfono a teléfono. Si tu amigo no está conectado, el mensaje se guarda **cifrado de extremo a extremo** en Cloud Firestore hasta que lo recibe y después se borra. Nosotros no podemos leerlo. |
| **Notas** | Bloc de notas personal | Solo en tu teléfono. Nunca salen de él. |
| **Token de notificaciones** (si activas las notificaciones) | Avisarte de mensajes y solicitudes de amistad | Cloud Firestore; las notificaciones pasan por Expo Push y Firebase Cloud Messaging. Las notificaciones no incluyen el texto de los mensajes. |
| **Preferencias** (tema, notificaciones) | Recordar tus ajustes | Solo en tu teléfono |

Para conectar el chat de teléfono a teléfono se usan servidores STUN de Google, que ven la dirección IP de tu conexión.

## 2. Publicidad

MiApp muestra anuncios de **Google AdMob** en Inicio (como filas marcadas con «Anuncio»). Google y sus socios pueden recoger el **identificador de publicidad** de tu teléfono, tu dirección IP y datos de uso de los anuncios para mostrarlos, medirlos y evitar fraudes. Si estás en el Espacio Económico Europeo, Reino Unido o Suiza, la app te pide tu consentimiento antes de mostrar anuncios personalizados.

- Más información: [Cómo usa Google los datos de las apps de sus socios](https://policies.google.com/technologies/partner-sites).
- Puedes restablecer o eliminar tu identificador de publicidad en *Ajustes de Android → Google → Anuncios*.

## 3. Con quién compartimos datos

No vendemos tus datos. Solo los tratan estos proveedores, que actúan como encargados del servicio:

- **Google Firebase** (Authentication, Cloud Firestore, Cloud Messaging): [política de privacidad](https://firebase.google.com/support/privacy).
- **Google AdMob**: [política de privacidad](https://policies.google.com/privacy).
- **Expo** (actualizaciones de la app y envío de notificaciones): [política de privacidad](https://expo.dev/privacy).

Tu perfil público, tus publicaciones y lo que publicas en comunidades lo ven otras personas de la app.

## 4. Cuánto tiempo los guardamos

- Las publicaciones de Inicio caducan a las 24 horas.
- Los mensajes en espera se borran cuando tu amigo los recibe.
- El resto de datos se guarda mientras tengas la cuenta. Si pides borrarla, eliminamos tu cuenta y tus datos en un plazo máximo de 30 días.

## 5. Tus derechos

Puedes ver y editar tu perfil desde la app, borrar tus publicaciones y salir de comunidades. Para **borrar tu cuenta y todos tus datos**, o para cualquier otra petición sobre tus datos (acceso, corrección u oposición), escríbenos a **sebastemporal28@gmail.com** desde el correo de tu cuenta.

## 6. Menores

MiApp no está dirigida a menores de 13 años y no recogemos datos de ellos a sabiendas. Si crees que un menor nos ha dado datos, escríbenos y los borraremos.

## 7. Seguridad

Las comunicaciones con Firebase van cifradas (HTTPS) y los mensajes en espera van cifrados de extremo a extremo. Ningún sistema es 100 % seguro, pero aplicamos reglas de acceso para que cada persona solo pueda leer y modificar lo que le corresponde.

## 8. Cambios

Si cambiamos esta política, actualizaremos la fecha de arriba. Si el cambio es importante, te avisaremos en la app.

## 9. Contacto

**sebastemporal28@gmail.com**
