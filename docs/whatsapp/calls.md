# Llamadas por WhatsApp

Los clientes pueden llamar a tu número desde WhatsApp y tus agentes pueden llamarlos a ellos. El agente habla desde su consola de siempre, y la llamada se graba y aparece en los reportes.

| | El cliente llama | El agente llama |
| --- | --- | --- |
| Entra o sale por | La cola que elijas | El chat del cliente |
| Permiso del cliente | No hace falta | Obligatorio |
| Costo de WhatsApp | Gratis | Se cobra por duración, según el país del cliente |
| Método de pago en Meta | Recomendado | Obligatorio |

## Requisitos

- El número conectado en [Cuentas de WhatsApp](/whatsapp/accounts).
- Un límite de al menos 2.000 destinatarios cada 24 horas en ese número. Lo exige WhatsApp para habilitar las llamadas.
- Que el número no se use también en la aplicación WhatsApp Business del teléfono.
- La conexión de voz con WhatsApp habilitada por tu instalador. Consulta [Requisitos e instalación](/system/installation#llamadas-por-whatsapp).

Para que los agentes llamen, además:

- **Un método de pago válido en Meta**, en la cuenta de WhatsApp dueña del número. Se agrega en el Administrador de WhatsApp. Una tarjeta en la cuenta de anuncios o en otro negocio no sirve.
- Una campaña con canal **Voz y chat** que use esa cuenta.
- Permiso de marcación manual para el agente o la campaña.
- Un número de un país admitido. WhatsApp no permite estas llamadas desde números de Estados Unidos, Canadá, Egipto, Vietnam ni Nigeria.

## Activar las llamadas

1. Crea o elige la [cola](/inbound/teams) que atenderá y asígnale agentes.
2. Abre la cuenta en **Canales digitales › Cuentas de WhatsApp** y baja hasta **Llamadas de WhatsApp**.
3. Elige la **Cola que atiende las llamadas** y selecciona **Activar llamadas**.
4. Espera hasta un minuto. El estado pasa de **Activando en la central** a **Activas**.

![Sección Llamadas de WhatsApp con la cola elegida y el estado Activas](/img/es/wa_llamadas.webp)

Llama al número desde un teléfono con WhatsApp para probarlo.

::: warning Grabación
La cola elegida graba **todas** sus llamadas, no solo las de WhatsApp. Avisa al cliente, por ejemplo en el mensaje de bienvenida de la cola.
:::

## Cuando el cliente llama

La llamada entra a la cola y el agente la contesta como cualquier otra. Si el número ya tenía un asistente virtual como destino, se conserva.

Al llamar, el cliente también te da permiso para devolverle la llamada durante unos días.

## Cuando el agente llama

El agente abre el chat y selecciona el icono del teléfono. Nora consulta el permiso del cliente y muestra lo que se puede hacer. Los pasos están en [WhatsApp del agente](/agent/whatsapp#llamar-por-whatsapp).

### El permiso del cliente

WhatsApp no permite llamar a nadie sin su permiso:

- El permiso temporal dura 7 días. El cliente también puede darlo de forma permanente, y retirarlo cuando quiera.
- Se puede pedir una vez cada 24 horas y dos veces cada 7 días.
- Tras cuatro llamadas seguidas sin contestar, WhatsApp retira el permiso.

Meta puede cambiar estos límites. Consulta sus [condiciones vigentes](https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/user-call-permissions).

### Pedir permiso después de 24 horas

Si el cliente no escribe hace más de 24 horas, el permiso se pide con una plantilla. Créala en [Plantillas de mensajes](/whatsapp/templates#pedir-permiso-para-llamar) antes de que tus agentes la necesiten.

## Dónde se ven

- **En vivo:** Supervisar en vivo distingue las llamadas de WhatsApp de las normales.
- **Grabaciones:** en [Grabaciones y análisis](/supervisor/recordings) llevan el icono de WhatsApp y el nombre de la cuenta. El filtro **Origen** las separa de las de telefonía.

## Si algo no funciona

| Síntoma | Causa probable y solución |
| --- | --- |
| Recibes llamadas, pero no puedes hacerlas | Falta el método de pago en Meta, está vencido o fue rechazado. Agrégalo o corrígelo en la cuenta de WhatsApp dueña del número y vuelve a llamar. |
| No aparece el icono del teléfono | La campaña no usa **Voz y chat**, o el número no tiene las llamadas activas. |
| El botón de llamar está apagado | El agente está en otra llamada o no tiene permiso para marcar. |
| No se activan las llamadas | El número no llega al límite de 2.000 destinatarios o se usa en la aplicación WhatsApp Business. La cuenta muestra el motivo. |
| Suena y se corta en uno o dos segundos | Meta rechazó la llamada. Mira el motivo como se explica abajo. |
| Conecta, pero no se oye | Revisa primero el micrófono con **Prueba de audio**. Si le pasa a todos, avisa a tu instalador: suele ser la red de la central. |

### Ver el motivo de un rechazo

En el panel, abre la dirección terminada en `/reports/carrier_log`, elige la fecha y mira **Motivo SIP**. Los textos vienen de Meta, en inglés:

| Motivo | Qué significa |
| --- | --- |
| `Business eligibility payment issue` | Falta un método de pago válido en Meta. |
| Otros con código 403 | Suele faltar el permiso del cliente, o ya venció. |

Después de corregirlo en Meta no hay que cambiar nada en Nora. Si las llamadas se activaron hace tiempo y solo recibes, abre la cuenta y selecciona **Volver a aplicar**.
