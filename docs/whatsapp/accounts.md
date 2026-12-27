# Cuentas de WhatsApp

Conecta los números de WhatsApp de tu empresa.

**Cómo llegar:** **Canales digitales › Cuentas de WhatsApp**.

## Qué necesitas

Un número de WhatsApp Business conectado por uno de estos proveedores. Se elige al crear la cuenta y no se puede cambiar después.

| | Meta (API directa) | 360dialog |
| --- | --- | --- |
| Credenciales | Token de acceso, secreto de la aplicación y token de verificación | Una clave de API por número |
| Recepción de mensajes | Se configura a mano en Meta | Nora la registra al conectar |

## Conectar con Meta

1. En Meta for Developers crea una aplicación de tipo Business con WhatsApp y genera un token para enviar mensajes y administrar la cuenta.
2. En Nora selecciona **Nueva cuenta**, elige **Meta (API directa)** y completa los campos.
3. Selecciona **Guardar cuenta** y luego **Verificar conexión**.
4. Copia la **URL del webhook en Meta** y pégala en Meta junto con el token de verificación. Suscribe la aplicación a los mensajes.
5. Escribe al número desde tu teléfono. La cuenta mostrará la hora del último aviso recibido.

## Conectar con 360dialog

1. Genera la clave de API en el panel de 360dialog.
2. En Nora selecciona **Nueva cuenta**, elige **360dialog**, escribe la clave y guarda.
3. Selecciona **Conectar con 360dialog**.

::: warning Atención
Al conectar, el número deja de enviar mensajes al sistema que usara antes.
:::

## Campos

| Campo | Para qué sirve |
| --- | --- |
| **ID del número en Meta** | Identificador que muestra Meta. No es el número de teléfono. |
| **ID de la cuenta de WhatsApp Business** | Identificador de la cuenta dueña del número. |
| **Código de país** | Se agrega a los números que se escriban sin él. |
| **Token de acceso** | Permite a Nora enviar mensajes. No se vuelve a mostrar. |
| **Secreto de la aplicación** | Comprueba que los avisos vienen de Meta. |
| **Token de verificación** | Texto que inventas tú y repites en Meta. |
| **Campaña predeterminada** | Atiende los chats cuando no hay menú. |
| **Mensaje de bienvenida** | Lo primero que recibe el cliente. |

## Prepararlo para tus agentes

1. En la campaña, elige el canal **Chat** o **Voz y chat**, esta cuenta y una lista para los contactos. [Más detalle](/campaigns/general#canal)
2. Vuelve a la cuenta y elige la campaña predeterminada.
3. Si el número atiende varios temas, agrega dos o más **Opciones del menú**: el cliente responde con un número y llega a la campaña correcta.

## Recibir llamadas de WhatsApp

En **Llamadas entrantes**, elige la cola que atenderá y selecciona **Activar llamadas**. La llamada entra como cualquier otra y el agente la contesta en su consola.

- WhatsApp exige un límite de al menos 2.000 conversaciones iniciadas por la empresa cada 24 horas.
- Tu instalador debe habilitar la conexión de voz con WhatsApp.
- La cola elegida grabará **todas** sus llamadas. Avísalo en el mensaje de bienvenida.
