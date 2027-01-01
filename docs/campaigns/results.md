# Resultados: estados, pausas y reintentos

![Pestaña Resultados de una campaña](/img/es/camp_resultados.webp)

## Estados y calificación

| Campo | Para qué sirve |
| --- | --- |
| **Estados marcables** | Solo se llama a los clientes cuyo último resultado esté marcado aquí. |
| **Calificación al terminar la llamada o el chat** | Si el agente debe elegir un resultado. Ver abajo. |
| **Resultado automático** | El que se guarda cuando la calificación no está habilitada. |

| Calificación | Qué pasa al terminar |
| --- | --- |
| **Habilitada** | El agente elige el resultado antes de seguir. |
| **Deshabilitada** | Se guarda el resultado automático y sigue de inmediato. |
| **La elige un sistema externo (API)** | Otro sistema debe enviar el resultado. Úsala solo con una integración hecha. |

::: tip Qué estados marcar
**Nuevo**, **No contesta** y **Ocupado** suelen ser marcables. **Venta**, **No interesado** y **No llamar** no deberían serlo: volverías a llamar a quien ya respondió.
:::

::: warning Si nadie recibe llamadas
Comprueba que **Nuevo** esté entre los marcables. Sin él, los clientes recién cargados no se llaman nunca.
:::

## Estados de campaña

Son resultados que solo usa esta campaña, como «Promesa de pago». Los comunes a todas están en [Resultados de llamada](/settings/outcomes).

![Resultados propios de la campaña](/img/es/camp_s_propios.webp)

Escribe un código de hasta 6 letras o números, la descripción que verá el agente y qué representa. Eso último decide cómo cuenta en los reportes:

| Marca | Cómo cuenta |
| --- | --- |
| **Respuesta humana** | Contestó una persona. |
| **Contacto** | Se habló con el cliente. |
| **Venta** | Suma como venta. |
| **Sin interés** | El cliente rechazó la oferta. |
| **Devolución** | Hay que volver a llamarlo. |
| **No llamar** | Pidió no recibir más llamadas. |
| **No gestionable** | El número o los datos no sirven. |
| **Completado** | La gestión terminó. |

Puedes marcar varias: una promesa de pago es **Respuesta humana** y **Contacto**.

## Motivos de pausa

Es lo que el agente elige al pausar.

![Motivos de pausa con su límite en minutos](/img/es/camp_s_pausas.webp)

1. Selecciona una sugerencia o **Otro motivo** y escribe el nombre. El código se genera solo.
2. Si quieres, pon un límite en minutos. Al superarlo, el supervisor ve una alerta. Vacío = sin límite.
3. Guarda los cambios.

Si la campaña tiene motivos, elegir uno es obligatorio. Si no tiene, la pausa se registra sin motivo.

## Reciclaje de leads

Vuelve a intentar con quien no contestó, el mismo día y sin restablecer la base.

![Reglas de reintento y sugerencias](/img/es/camp_s_reciclaje.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Estado a reciclar** | Qué resultado se reintenta. |
| **Espera entre intentos (minutos)** | Cuánto espera antes de volver a llamar. |
| **Máximo de intentos** | Cuántas veces insiste. |
| **Activa** | Apaga la regla sin borrarla. |

Las reglas sugeridas se agregan con un clic:

| Resultado | Espera | Intentos |
| --- | --- | --- |
| No contesta | 30 minutos | 3 |
| Ocupado | 15 minutos | 3 |
| Contestadora | 2 horas | 2 |
| Sin agente disponible | 5 minutos | 3 |
| Llamada caída | 10 minutos | 2 |

## Cola de marcado (hopper)

Son los clientes ya listos para marcarse. Nora la rellena sola con los que cumplen el estado, el horario, el filtro y las listas de bloqueo.

![Nivel, orden y opciones avanzadas de la cola](/img/es/camp_s_hopper.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Nivel mínimo del hopper** | Cuántos clientes mantiene listos. En predictivas conviene 500 o más. |
| **Vaciar el hopper al guardar** | Descarta los cargados y los vuelve a cargar. Úsalo si cambiaste bases, orden o filtro y quieres que se note ya. |
| **Orden de carga** | Por qué clientes empieza. Ver abajo. |
| **Aleatorizar orden** | Mezcla el orden elegido. _(opción avanzada)_ |
| **Orden secundario** | Desempata: `LEAD` por orden de carga, `CALLTIME` por última llamada y `VENDOR` por código del cliente, ascendente o descendente. _(opción avanzada)_ |
| **Mezcla de listas** | Reparte las llamadas entre varias bases en proporción, si tienes una mezcla creada. _(opción avanzada)_ |
| **Filtro de leads** | Limita a quién se llama, por ejemplo a una provincia. _(opción avanzada)_ |
| **Permitir login sin leads** | Sí: el agente puede entrar aunque no haya a quién llamar. _(opción avanzada)_ |

| Quieres empezar por | Elige |
| --- | --- |
| Los primeros que se cargaron | **Descendente** |
| Los últimos que se cargaron | **Ascendente** |
| Los que menos se han llamado | **Descendente por intentos** |
| Los que llevan más tiempo sin llamarse | **Descendente por última llamada** |
| Los de mayor prioridad en la base | **Ascendente por prioridad** |
| Sin orden | **Aleatorio** |

::: warning Los nombres se leen al revés
Aquí «descendente» recorre la lista de arriba abajo: empieza por el valor más bajo. Por eso **Descendente por intentos** llama primero a los que tienen menos.
:::

Las que dicen «cada 2.º nuevo», «cada 3.º nuevo» y así intercalan un cliente nuevo cada tantos, para no dejarlos al final.

Debajo se ven los clientes que están en la cola ahora:

![Clientes listos para marcarse](/img/es/camp_s_hopper_tabla.webp)

### La cola está vacía

Revisa en este orden: que la campaña y la base estén activas, que haya **Marcables** en [Datos y acciones](/campaigns/data-actions), que los estados marcables incluyan el de tus clientes, que sea hora de llamarlos y que el filtro no los excluya.
