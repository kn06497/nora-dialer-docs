# General: datos, canal y horario

![Pestaña General de una campaña](/img/es/camp_general.webp)

## Datos de la campaña

| Campo | Para qué sirve |
| --- | --- |
| **Nombre de campaña** | Nombre que ven los supervisores y los agentes. |
| **Descripción** | Opcional. Una nota para quien administre la campaña. |
| **Grupo de usuarios** | Grupo dueño de la campaña; define quién puede verla y editarla. |
| **Activa** | Una campaña inactiva no marca ni recibe agentes. |
| **Recibir llamadas entrantes** | La campaña también recibe llamadas entrantes. |
| **Grupos atendidos** | Grupos de atención entrante cuyas llamadas atiende esta campaña. |
| **El agente elige sus grupos entrantes** | No: cada agente atiende todos los grupos de la campaña, sin elegir nada. Sí: los elige al iniciar sesión. El cambio aplica a los agentes que inicien sesión después. |

## Canal

Define si el equipo atiende llamadas, WhatsApp o ambos.

![Llamadas entrantes y canal de la campaña](/img/es/camp_general2.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Canal** | Define si el agente atiende llamadas, conversaciones digitales o ambas. |
| **Cuenta digital** | Número de WhatsApp que atiende la campaña. Se crea en Canales digitales. |
| **Chats simultáneos por agente** | Cuántas conversaciones atiende a la vez cada agente, de 1 a 10. |
| **Recibir voz con chats abiertos** | Si el agente sigue recibiendo llamadas mientras tiene chats abiertos. |
| **Lista para nuevos contactos** | Los contactos nuevos se guardan en una lista de esta campaña. |
| **Minutos hasta el cierre por inactividad** | Tiempo sin actividad tras el cual se cierra el chat. El valor inicial es 60. |
| **Minutos hasta el aviso de espera** | Tiempo de espera en cola antes de avisar al cliente. El valor inicial es 5. |
| **Mensaje fuera de horario** | El cliente recibe este mensaje y permanece en cola hasta la apertura. |

Para usar WhatsApp necesitas antes una [cuenta](/whatsapp/accounts).

## Horario

| Campo | Para qué sirve |
| --- | --- |
| **Horario de llamada** | Horario permitido para llamar, según la hora del cliente. |

Los horarios se crean en [Horarios para llamar](/inbound/schedules).

## Listas de bloqueo

| Campo | Para qué sirve |
| --- | --- |
| **Usar lista general de bloqueo** | Respeta la lista general de números bloqueados. |
| **Usar lista de esta campaña** | Respeta la lista de bloqueo propia de esta campaña. |
| **Lista de bloqueo de otra campaña** | Usa también la lista de bloqueo de otra campaña. _(opción avanzada)_ |

::: warning Atención
Al crear una campaña, las listas de bloqueo vienen apagadas. Actívalas si tu empresa registra a quienes pidieron no ser llamados. Consulta [Lista «No llamar»](/settings/do-not-call).
:::
