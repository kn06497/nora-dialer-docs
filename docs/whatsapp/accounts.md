# Cuentas de WhatsApp

Conecta los números de WhatsApp de tu empresa.

**Cómo llegar:** **Canales digitales › Cuentas de WhatsApp**.

## Qué necesitas

Un número de WhatsApp Business conectado por uno de estos proveedores. Se elige al crear la cuenta y no se puede cambiar después.

| | Meta (API directa) | 360dialog |
| --- | --- | --- |
| Credenciales | Token de acceso y secreto de la aplicación | Una clave de API por número |
| Recepción de mensajes | Nora la configura al conectar | Nora la registra al conectar |

## Conectar con Meta

Selecciona **Conectar con Meta**, pega el token y el secreto de tu aplicación y elige el número. Nora hace el resto. La guía completa, con la forma de obtener esos datos, está en [Conectar con Meta](/whatsapp/meta).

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
| **Token de verificación** | Texto que debe ser igual en Nora y en Meta. **Conectar con Meta** lo crea solo. |
| **Campaña predeterminada** | Atiende los chats cuando no hay menú. |
| **Mensaje de bienvenida** | Lo primero que recibe el cliente. |

## Prepararlo para tus agentes

1. En la campaña, elige el canal **Chat** o **Voz y chat**, esta cuenta y una lista para los contactos. [Más detalle](/campaigns/general#canal)
2. Vuelve a la cuenta y elige la campaña predeterminada.
3. Si el número atiende varios temas, agrega dos o más **Opciones del menú**: el cliente responde con un número y llega a la campaña correcta.

## Llamadas

El mismo número puede recibir llamadas de WhatsApp y tus agentes pueden llamar a los clientes. Consulta [Llamadas por WhatsApp](/whatsapp/calls).
