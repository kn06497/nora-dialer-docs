# General: datos, canal y horario

![Pestaña General de una campaña](/img/es/camp_general.webp)

## Datos de la campaña

![Nombre, grupo dueño y llamadas entrantes](/img/es/camp_s_datos.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Nombre de campaña** | El que ven supervisores y agentes, hasta 40 caracteres. |
| **Descripción** | Opcional. Una nota para quien administre la campaña. |
| **Grupo de usuarios** | Grupo dueño: define qué administradores pueden verla y editarla. |
| **Activa** | Apagada, no marca y nadie puede entrar en ella. |
| **Recibir llamadas entrantes** | Los agentes de esta campaña también atienden llamadas que entran. |
| **Grupos atendidos** | De qué [equipos de atención](/inbound/teams) reciben llamadas. Sin ninguno marcado, no entra nada. |
| **El agente elige sus grupos entrantes** | No: atiende todos los marcados. Sí: los escoge al iniciar sesión. |

::: warning Las campañas manuales no reciben llamadas
Si el tipo es **Manual**, los agentes no reciben llamadas entrantes aunque lo actives. Usa **Entrante**, **Progresiva** o **Predictiva**.
:::

## Canal

Define si el equipo atiende llamadas, WhatsApp o ambos.

![Canal de voz y chat con reparto mixto](/img/es/camp_s_canal.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Canal** | **Voz**, **Chat** o **Voz y chat**. Los demás campos aparecen al incluir chat. |
| **Cuenta digital** | Número de WhatsApp que atiende la campaña. Se crea en [Cuentas](/whatsapp/accounts). |
| **Chats simultáneos por agente** | Cuántas conversaciones lleva a la vez cada uno, de 1 a 10. |
| **Reparto de chats** | Cómo llega cada conversación a un agente. Ver abajo. |
| **Minutos en el pool antes de asignarlo** | Solo en el reparto mixto: cuánto espera a que alguien lo tome. |
| **Minutos sin respuesta para reasignarlo** | Si el agente no contesta en ese tiempo y hay otro disponible, el chat vuelve a la cola. 0 = nunca. |
| **Recibir voz con chats abiertos** | No: mientras tenga chats, no le entran llamadas. |
| **Lista para nuevos contactos** | Base de esta campaña donde se guarda a quien escribe por primera vez. Es obligatoria para activar la campaña. |
| **Minutos hasta el cierre por inactividad** | Sin mensajes durante ese tiempo, el chat se cierra. Inicial: 60. |
| **Minutos hasta el aviso de espera** | Cuánto espera el cliente en cola antes de recibir un aviso. Inicial: 5. |
| **Mensaje fuera de horario** | Lo recibe quien escribe con la campaña cerrada. Su chat queda en cola hasta la apertura. |

### Cómo se reparten los chats

| Opción | Qué pasa | Cuándo conviene |
| --- | --- | --- |
| **Automático** | El sistema asigna cada chat a un agente disponible. | Quieres respuesta rápida y carga pareja. |
| **Pool** | Los agentes ven quién espera y toman el que van a atender. | El equipo reconoce a sus clientes. |
| **Mixto** | Empieza en el pool y, si nadie lo toma, se asigna solo. | Quieres las dos cosas sin que nadie quede esperando. |

::: tip Tipo de campaña y chat
Con **Chat**, la campaña pasa a **Manual** porque no marca sola. Con **Voz y chat** no se puede usar **Automática**.
:::

## Horario

**Horario de llamada** es la franja en que se permite llamar, **según la hora del cliente** y no la tuya. Fuera de ella sus números esperan. También define cuándo se envía el mensaje fuera de horario en WhatsApp.

Los horarios se crean en [Horarios para llamar](/inbound/schedules).

## Listas de bloqueo

![Listas de números que no se llaman](/img/es/camp_s_bloqueo.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Usar lista general de bloqueo** | No llama a los números de la lista de toda la empresa. |
| **Usar lista de esta campaña** | No llama a los que pidieron no recibir llamadas de esta campaña. |
| **Lista de bloqueo de otra campaña** | Respeta también la de otra campaña. _(opción avanzada)_ |

En las dos primeras, **AREACODE** bloquea además prefijos completos; está pensada para la numeración de Estados Unidos. Fuera de allí usa **Sí**.

::: warning Vienen apagadas
Al crear una campaña las listas de bloqueo están en **No**. Actívalas si registras a quienes pidieron no ser llamados. Consulta [Lista «No llamar»](/settings/do-not-call).
:::
