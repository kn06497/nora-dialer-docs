# Marcación: cómo salen las llamadas

![Pestaña Marcación de una campaña](/img/es/camp_marcacion.webp)

## Elegir el tipo de campaña

| Tipo | Cómo funciona | Cuándo usarlo |
| --- | --- | --- |
| **Manual** | El agente decide cada llamada. | Ventas consultivas o equipos pequeños. |
| **Progresiva** | Lanza siempre la misma cantidad de llamadas por agente libre. Con 1, a cada llamada le corresponde un agente. | Bases valiosas: no quieres que nadie conteste y no encuentre agente. |
| **Predictiva** | Empieza en la cantidad que indiques y la ajusta sola, hasta un tope, según cuántos contestan. | Equipos grandes con bases amplias. |
| **Entrante** | Atiende llamadas. El agente también puede marcar a mano. | Atención al cliente. |
| **Automática** | Marca y conecta con un asistente virtual, sin agentes. | Recordatorios, avisos y encuestas. |

### Progresiva

![Campaña progresiva con una llamada por agente](/img/es/camp_s_progresiva.webp)

### Predictiva

![Campaña predictiva con sus opciones avanzadas](/img/es/camp_s_predictiva.webp)

## Opciones de marcación

| Campo | Para qué sirve |
| --- | --- |
| **Tipo de campaña** | Uno de los cinco de arriba. |
| **Llamadas por agente libre** | Cuántas se lanzan por cada agente libre. Con 1.5 y 10 agentes libres salen 15. En **Manual** no se usa. |
| **Tiempo de marcado** | Segundos que suena antes de darlo por no contestado, de 1 a 120. Entre 25 y 35 suele evitar que salte el buzón. |
| **Detección de contestadora** | Activada, los buzones se descartan y no llegan al agente. Se ajusta en [Detección de contestadora](/settings/amd). |
| **Lista para marcado manual** | Código de la base donde se guardan los números que el agente marca a mano. Usa una de esta campaña para encontrarlos después. |
| **Intensidad máxima del predictivo** | Tope de llamadas por agente al que puede llegar la predictiva. _(opción avanzada)_ |
| **Contar solo agentes disponibles** | Sí: calcula solo con los que están libres. No: cuenta también a los que están en llamada, y salen más llamadas. _(opción avanzada)_ |
| **Marcar números alternativos** | Con **Sí**, en la vista previa el agente puede llamar al teléfono alternativo del cliente. _(opción avanzada)_ |

::: tip Ajustar la predictiva
Empieza en 1.5 con un tope de 2 y mira el abandono en [En vivo ahora](/supervisor/live). Si los clientes contestan y no hay agente, baja el tope. Si los agentes esperan mucho entre llamadas, súbelo de 0.5 en 0.5.
:::

::: warning Más intensidad no siempre son más ventas
Cada llamada contestada sin agente es un cliente molesto y queda como **Sin agente disponible**. Con menos de 5 agentes usa la progresiva.
:::

## Troncal de salida

![Troncal por la que salen las llamadas](/img/es/camp_s_troncal.webp)

Es la línea por la que salen las llamadas de la campaña, automáticas y manuales. Sin troncal no se puede llamar. Cuántas llamadas a la vez y por segundo admite se define en [Líneas telefónicas](/settings/phone-lines), y vale para todas las campañas que la comparten.

## Números de salida

**Número fijo de salida** es el que verá el cliente. Con la rotación apagada se usa siempre ese.

### Rotar varios números

Con **Rotar números** la campaña reparte las llamadas entre varios. Ayuda a mostrar uno local y a no cargar siempre el mismo.

![Rotación por peso con dos números](/img/es/camp_s_numeros.webp)

| Modo | Cómo elige |
| --- | --- |
| **Rotación por turnos** | Uno tras otro, en orden. |
| **Rotación por peso** | Más veces los de mayor peso. |
| **Selección aleatoria** | Al azar. |
| **Menos usado hoy** | El que lleva menos llamadas en el día. |

| Campo | Para qué sirve |
| --- | --- |
| **Número en formato internacional** | Con código de país y sin signos, por ejemplo `593400000001`. |
| **Etiqueta** | Nombre para reconocerlo, por ejemplo la ciudad. |
| **Peso (1 a 10)** | Solo cuenta en la rotación por peso. Uno de 8 se usa más que uno de 5. |
| **Tope diario** | Máximo de llamadas por día con ese número. Vacío = sin tope. |
| **Activo** | Lo saca de la rotación sin borrarlo. |

### Saber si un número se está quemando

**Uso de los números** muestra cuántas llamadas hizo cada uno y cuántas contestaron, hoy, en 7 o en 30 días. Si uno baja mucho respecto a los demás, es posible que los clientes lo vean como no deseado: desactívalo unos días.

![Llamadas y porcentaje contestado de cada número](/img/es/camp_s_uso.webp)

::: warning Solo números tuyos
Usa los que tu proveedor te haya asignado. El operador puede rechazar los demás.
:::

## Campaña automática

Llama y conecta con un asistente virtual. No usa agentes.

![Asistente virtual y detección de buzón](/img/es/camp_s_automatica.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Asistente virtual** | Flujo que atiende cada llamada contestada. Debe estar activo y publicado. |
| **Detectar buzón de voz** | Evita reproducir el mensaje a los buzones. |
| **Servidor de llamadas** | Desde dónde se llama. Si solo hay uno, elige ese. |
| **Llamadas simultáneas** | Cuántas pueden estar activas a la vez, de 1 a 255. No pongas más de las que admite la troncal. _(opción avanzada)_ |

Para cambiar las llamadas simultáneas, desactiva antes la campaña. Tampoco se puede convertir en automática mientras tenga agentes conectados.
