# Resultados: estados, pausas y reintentos

![Estados marcables de la campaña](/img/es/camp_resultados.webp)

## Estados y pausas

| Campo | Para qué sirve |
| --- | --- |
| **Estados marcables** | Solo se marcan los leads con alguno de estos estados. |
| **Pantalla de disposición** | Si el agente debe elegir una disposición al terminar la llamada. _(opción avanzada)_ |
| **Estado de disposición** | Estado que se asigna cuando no se muestra la pantalla de disposición. _(opción avanzada)_ |

::: tip Consejo
«No contesta» y «Ocupado» suelen ser marcables. «Venta» y «No interesado» no deberían serlo: volverías a llamar a quien ya respondió.
:::

### Estados de campaña

Son resultados que solo usa esta campaña, como «Promesa de pago». Agrega el código, la descripción y qué representa: venta, contacto con el cliente, no interesado, devolución u otro. Los comunes a todas las campañas están en [Resultados de llamada](/settings/outcomes).

### Motivos de pausa

Es lo que el agente elige al pausar. Escribe el nombre; el código se genera solo. Puedes poner un límite en minutos: al superarlo, el supervisor ve una alerta. Si la campaña tiene motivos, elegir uno es obligatorio.

### Reciclaje de leads

Vuelve a intentar sin esperar a restablecer la base. Cada regla dice qué resultado se reintenta, cuántos minutos se espera y cuántas veces. Hay reglas sugeridas:

| Resultado | Espera | Intentos |
| --- | --- | --- |
| No contesta | 30 minutos | 3 |
| Ocupado | 15 minutos | 3 |
| Contestadora | 2 horas | 2 |
| Sin agente disponible | 5 minutos | 3 |
| Llamada caída | 10 minutos | 2 |

## Cola de marcado (hopper)

El hopper es el grupo de clientes ya listos para marcarse. Nora lo rellena solo.

| Campo | Para qué sirve |
| --- | --- |
| **Nivel mínimo del hopper** | Leads que el sistema mantiene listos para marcar. En predictivas conviene 500 o más. |
| **Vaciar el hopper al guardar** | Borra los leads cargados y los vuelve a cargar. Úsalo si cambiaste listas, orden o filtros. |
| **Orden de carga** | Orden en que se cargan los leads para marcar. |
| **Aleatorizar orden** | Mezcla el orden de carga. _(opción avanzada)_ |
| **Orden secundario** | Criterio de desempate del orden de carga. _(opción avanzada)_ |
| **Mezcla de listas** | Mezcla de listas activa en la campaña. _(opción avanzada)_ |
| **Filtro de leads** | Filtro que limita qué leads se cargan. _(opción avanzada)_ |
| **Permitir login sin leads** | Permite que los agentes inicien sesión aunque no haya leads. _(opción avanzada)_ |
