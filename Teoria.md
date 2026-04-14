# Teoría

## ¿Por qué importa la gestión de sesiones?

En las aplicaciones web modernas, los usuarios interactúan continuamente con sistemas que necesitan recordar su estado: permanecer autenticados, conservar preferencias o retomar tareas. Las sesiones son el mecanismo que hace esto posible.

- **Accesos simultáneos:** Controlar cuántos dispositivos pueden conectarse al mismo tiempo con la misma cuenta.
- **Persistencia de datos:** Mantener la información del usuario disponible a lo largo de su navegación.
- **Seguridad del sistema:** Prevenir accesos no autorizados y proteger la integridad de las cuentas.

# Conceptos Clave

## Sesiones, Cookies y Tokens

- **Sesión:** Mecanismo del lado del servidor que almacena información del usuario durante su interacción.  
  *Ejemplo:* mantener al usuario autenticado tras iniciar sesión.

- **Cookie:** Pequeño archivo almacenado en el navegador del cliente. *Suele contener el ID de sesión* que identifica al usuario ante el servidor.

- **Token (JWT):** Cadena cifrada que representa la identidad del usuario. Los *JSON Web Tokens* son stateless: no requieren almacenamiento en servidor.

## ¿Qué es una Multisesión?

Capacidad de un sistema para gestionar más de una sesión activa vinculada al mismo usuario, ya sea para permitirlas o para restringirlas según la política de seguridad del negocio.

### Dos enfoques posibles

| Enfoque | Descripción |
|---------|-------------|
| **Permitir múltiples sesiones** | El usuario puede conectarse desde varios dispositivos simultáneamente. Común en redes sociales y plataformas de streaming. |
| **Restringir a sesión única** | Solo una sesión activa por usuario en todo momento. Si inicia en otro dispositivo, la sesión anterior se invalida automáticamente. |

## Mecanismos por Lenguaje

### Herramientas Nativas de Gestión de Sesiones

#### Node.js
- **express-session**: middleware que gestiona sesiones en memoria o con almacenes externos (Redis, MongoDB).
- **JWT**: autenticación stateless, ideal para APIs y microservicios.

#### PHP
- **$_SESSION**: superglobal nativa que almacena datos del usuario en el servidor.
- **Cookies de sesión**: generadas automáticamente con `session_start()`.

#### Java
- **HttpSession**: interfaz del servlet API que almacena atributos del usuario entre peticiones HTTP sucesivas con `getSession()`.

## Estrategias de Multisesión

### Inicio de Sesión Único (Single Session)

En este modelo, solo existe una sesión activa por usuario en todo momento. Cuando el usuario inicia sesión desde un nuevo dispositivo o navegador, el sistema destruye automáticamente la sesión anterior, forzando al cierre de cualquier acceso previo.

**Casos de uso:**

| Sector | Motivo |
|--------|--------|
| **Banca en línea** | Imprescindible para proteger transacciones financieras y evitar accesos simultáneos fraudulentos. |
| **Plataformas educativas** | Evita la compartición de cuentas y garantiza que cada licencia corresponda a un único usuario activo. |
| **Sistemas empresariales** | Controla el acceso a información sensible y audita quién está conectado en cada momento. |

### Estrategia complementaria

#### Recuperación de Sesión

Permite que la sesión del usuario persista incluso después de cerrar el navegador. Se implementa mediante cookies persistentes con fecha de expiración futura, de modo que el servidor puede reconocer al usuario cuando regresa sin necesidad de que vuelva a autenticarse.

**Uso común:** Redes sociales (Facebook, Instagram) y plataformas de e-commerce donde la fricción del login afecta negativamente la conversión.

**Consideraciones técnicas:**

- **Cookie persistente:** Definir `maxAge` o `expires` en la configuración de la cookie para que sobreviva al cierre del navegador.
- **Almacén externo:** Usar Redis o una base de datos para que las sesiones persistan si el servidor se reinicia.
- **Flags de seguridad:** Activar siempre `HttpOnly` y `Secure` en las cookies para mitigar ataques XSS y sniffing.

## Seguridad

### Riesgos Críticos en la Gestión de Sesiones

| Riesgo | Descripción | Mitigación |
|--------|-------------|-------------|
| **Session Hijacking** (Robo de sesión) | Un atacante intercepta el ID de sesión válido de un usuario (por sniffing en redes inseguras o XSS) y lo utiliza para suplantar su identidad. | HTTPS obligatorio, regenerar sesión tras login, flags `HttpOnly` y `Secure`. |
| **Session Fixation** (Fijación de sesión) | El atacante fuerza al usuario a usar un ID de sesión conocido previamente. Cuando el usuario se autentica, el atacante ya tiene acceso. | Regenerar el ID de sesión siempre después de autenticar (`req.session.regenerate()`). |
| **Acceso simultáneo no controlado** | Sin control de multisesiones, una cuenta comprometida puede ser usada desde múltiples ubicaciones sin que el usuario legítimo lo detecte. | Implementar sesión única con registro de actividad. |