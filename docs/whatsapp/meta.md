# Conectar con Meta

**Conectar con Meta** deja un número listo en tres pasos. Solo necesitas dos datos de Meta: el token de acceso y el secreto de tu aplicación. Nora busca tus números y configura el que elijas.

**Cómo llegar:** **Canales digitales › Cuentas de WhatsApp › Conectar con Meta**.

## Antes de empezar

En Meta necesitas:

- Un negocio con una cuenta de WhatsApp y tu número agregado y confirmado por SMS o llamada.
- Una aplicación con WhatsApp en [Meta for Developers](https://developers.facebook.com/apps/), publicada.
- Permiso de administrador en ese negocio.

### Obtener el token

1. En la configuración del negocio de Meta abre [Usuarios › Usuarios del sistema](https://business.facebook.com/settings/system-users) y crea uno con rol de administrador.
2. En **Asignar activos**, dale control total de la aplicación y de la cuenta de WhatsApp. Si Meta muestra por separado la cuenta de mensajes y la de WhatsApp, asigna las dos.
3. Selecciona **Generar token**, elige la aplicación y el vencimiento **Nunca**.
4. Marca los permisos `business_management`, `whatsapp_business_management` y `whatsapp_business_messaging`.
5. Copia el token: Meta no lo vuelve a mostrar.

::: warning No uses el token de la página de prueba
El que ofrece Meta for Developers en la página de prueba de WhatsApp dura pocas horas. Cuando vence, los mensajes dejan de salir.
:::

### Obtener el secreto

En Meta for Developers abre tu aplicación y ve a **Configuración de la app › Básica › Clave secreta de la app**.

## Paso 1: credenciales

Selecciona **Conectar con Meta**, pega el token y el secreto, y selecciona **Buscar mis números**.

![Ventana para pegar el token y el secreto de la aplicación](/img/es/wa_meta_token.webp)

El token y el secreto se guardan cifrados. No los compartas por chat ni por correo.

## Paso 2: número

Elige el número que atenderá Nora.

![Lista de números con su estado y datos de la cuenta](/img/es/wa_meta_numero.webp)

| Etiqueta | Qué significa |
| --- | --- |
| **Ya llega a Nora** | Los mensajes de ese número ya entran a Nora. |
| **Falta registrarlo** | Escribe un PIN de seis dígitos y Nora lo registra. Si el número ya tenía verificación en dos pasos, usa ese mismo PIN. |
| **Falta confirmarlo en Meta** | Termina la verificación en Meta y vuelve a intentarlo. |
| **Va a** otra dirección | Otro sistema recibe sus mensajes. Para traerlos a Nora debes marcar la casilla de confirmación. |

Escribe el nombre de la cuenta, el código de país y la campaña que atenderá los chats. Luego selecciona **Conectar**.

::: warning Si el número ya usa otro sistema
Al confirmar, sus mensajes llegan a Nora y dejan de llegar allí. Los demás números de la aplicación no cambian.
:::

## Paso 3: conexión

Nora muestra el resultado de cada parte. En verde está listo, en naranja queda algo pendiente y en rojo falló.

![Los seis pasos de la conexión completados](/img/es/wa_meta_listo.webp)

Si algo queda en rojo, haz lo que indica y selecciona **Volver a intentar**.

Para comprobarlo, escribe al número desde tu teléfono. El mensaje debe aparecer en [Conversaciones](/whatsapp/conversations).

## Conectar la campaña

Una cuenta conectada no entrega chats hasta que una campaña la use:

1. Abre la campaña y ve a **General › Canal**.
2. Elige **Chat** o **Voz y chat**, la cuenta nueva y la lista para los contactos.
3. Comprueba que la campaña esté activa.

Cada campaña usa una sola cuenta. Si eliges otra, deja de atender los chats de la anterior.

## Renovar el token

Nora revisa los tokens cada hora. Avisa en el panel desde siete días antes de que venza uno, y también si Meta deja de aceptarlo.

1. Genera un token nuevo en Meta, con vencimiento **Nunca**.
2. Selecciona **Renovar** en el aviso, o abre la cuenta y selecciona **Renovar token**.
3. Pega el token. El secreto solo hace falta si cambió la aplicación.

Los chats y las plantillas se conservan. Para revisar toda la conexión en cualquier momento, usa **Volver a conectar**.

## Si algo no funciona

| Mensaje o síntoma | Qué hacer |
| --- | --- |
| **El token no mostró ningún número** | Asigna la cuenta de WhatsApp al usuario del sistema y genera otro token. También puedes escribir el identificador de la cuenta en la casilla que aparece. |
| **Meta no acepta este token** | Venció o se copió incompleto. Genera uno nuevo. |
| **Al token le faltan permisos** | Genera otro y marca los permisos indicados arriba. |
| **El secreto no es el de la aplicación** | Copia el secreto de la misma aplicación con la que generaste el token. |
| **Meta no dejó configurar el webhook desde aquí** | Copia la dirección y el token de verificación que muestra Nora. Pégalos en Meta for Developers, en la configuración de WhatsApp, y activa el campo `messages`. |
| Conecta, pero no llegan mensajes | Comprueba que la aplicación esté publicada y tenga activo el campo `messages`. |
| Llegan mensajes, pero ningún agente los recibe | Revisa la cuenta elegida en la campaña y que haya agentes con **Recibir chats** activado. |

## Conectar a mano

Si prefieres escribir los identificadores, usa **Nueva cuenta** y elige **Meta (API directa)**. Los campos se explican en [Cuentas de WhatsApp](/whatsapp/accounts#campos).
