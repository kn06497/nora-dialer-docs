# Marcación: cómo salen las llamadas

![Tipo de campaña e intensidad de marcado](/img/es/camp_marcacion.webp)

## Elegir el tipo de campaña

| Tipo | Cómo funciona | Cuándo usarlo |
| --- | --- | --- |
| **Manual** | El agente decide cada llamada. | Ventas consultivas o equipos pequeños. |
| **Progresiva** | Una llamada por cada agente libre. | Cuando no quieres perder ninguna llamada contestada. |
| **Predictiva** | Varias llamadas por agente libre, para compensar las que no contestan. | Equipos grandes con bases amplias. |
| **Entrante** | Solo recibe llamadas. | Atención al cliente. |
| **Automática** | Marca y conecta con un asistente virtual, sin agentes. | Recordatorios, avisos y encuestas. |

| Campo | Para qué sirve |
| --- | --- |
| **Tipo de campaña** | Manual: el agente marca. Progresiva y Predictiva: el sistema marca. Automática: reproduce un mensaje o un asistente virtual. |
| **Llamadas por agente libre** | Llamadas simultáneas por cada agente libre. 1 = progresiva; más de 1 = predictiva. |
| **Intensidad máxima del predictivo** | Tope al que el marcador puede subir la intensidad para cubrir buzones y no contestadas. _(opción avanzada)_ |
| **Tiempo de marcado** | Segundos que suena el teléfono antes de darse por no contestado. |
| **Detección de contestadora** | Si el sistema descarta contestadoras antes de pasar la llamada a un agente. |
| **Contar solo agentes disponibles** | Calcula la intensidad solo con agentes disponibles, no con los que están en llamada. _(opción avanzada)_ |
| **Lista para marcado manual** | Lista a la que se guardan los números marcados a mano. |
| **Marcar números alternativos** | Permite al agente marcar el teléfono alterno o la dirección alterna del lead. _(opción avanzada)_ |

::: tip Ajustar la predictiva
Sube la intensidad poco a poco, por ejemplo de 1.5 a 2, y vigila el abandono en [En vivo ahora](/supervisor/live). Si los clientes contestan y no hay agente, bájala.
:::

## Troncal

| Campo | Para qué sirve |
| --- | --- |
| **Troncal de salida** | Troncal por la que salen las llamadas de esta campaña. |

## Números de salida

| Campo | Para qué sirve |
| --- | --- |
| **Número fijo de salida** | Número que verá el cliente cuando no se use un grupo de números. |

### Rotar varios números

Con **Rotar números** la campaña reparte las llamadas entre varios números. Ayuda a mostrar uno local y a no cargar siempre el mismo.

![Números de la rotación con su etiqueta, peso y tope](/img/es/camp_marcacion3.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Número en formato internacional** | Número que verá el cliente. |
| **Etiqueta** | Nombre para reconocerlo, por ejemplo la ciudad. |
| **Peso (1 a 10)** | Con la rotación por peso, un número con más peso se usa más. |
| **Tope diario** | Máximo de llamadas por día con ese número. |
| **Activo** | Quita el número de la rotación sin borrarlo. |

Los modos son **Rotación por turnos**, **Rotación por peso**, **Selección aleatoria** y **Menos usado hoy**. Al final de la sección, **Uso de los números** muestra cuántas llamadas hizo cada uno y qué porcentaje contestó.

::: warning Atención
Usa solo números que tu proveedor te haya asignado. El operador puede rechazar los demás.
:::

## Campaña automática

| Campo | Para qué sirve |
| --- | --- |
| **Asistente virtual** | Asistente virtual (flujo IVR publicado) que atiende cada llamada contestada. Obligatorio. |
| **Detectar buzón de voz** | Detecta buzones de voz y evita reproducirles el mensaje. |
| **Servidor de llamadas** | Servidor que originará las llamadas automáticas. |
| **Llamadas simultáneas** | Cuántas llamadas pueden estar activas a la vez. _(opción avanzada)_ |

Consulta [Asistente virtual](/ivr/overview).
