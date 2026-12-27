# Pasos disponibles

Los pasos se agrupan igual que en el editor. Cada salida se conecta con el paso siguiente.

## Inicio

Es el primer paso de cada llamada.

| Campo | Para qué sirve |
| --- | --- |
| **Cola de respaldo si el flujo falla** | La llamada se envía a esta cola si ocurre un error inesperado. |

## Voz

### Reproducir audio

Reproduce uno o más audios en orden.

| Campo | Para qué sirve |
| --- | --- |
| **Audios** | Audios de la biblioteca o subidos aquí. Suenan en el orden de la lista. |

### Texto a voz

Lee un texto con voz sintetizada. Salidas: siguiente y error.

![Campos del paso Texto a voz](/img/es/ivrp_tts.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Texto que se leerá** | Usa `{{lead.first_name}}` para el nombre o `{{lead.valor \| dinero}}` para leer un monto. |
| **Voz** | Voz con la que se lee el texto. |
| **Velocidad** | Más lenta · Lenta · Normal · Rápida · Más rápida |
| **Audio de respaldo** | Suena si la voz falla antes de seguir por la salida de error. _(opción avanzada)_ |

### Menú de opciones

Dirige la llamada según la tecla marcada. Tiene una salida por opción y otras para cuando no marca, marca mal o agota los intentos.

| Campo | Para qué sirve |
| --- | --- |
| **Audio con las opciones** | Locución que enumera las opciones, por ejemplo «Para ventas, marque 1». |
| **Opciones** | Cada elemento lleva: Tecla, Descripción. |
| **Guardar tecla en variable** | Nombre de la variable donde queda la tecla marcada, para usarla después. |
| **Espera por intento (segundos)** | Segundos que se espera la respuesta del cliente en cada intento. _(opción avanzada)_ |
| **Intentos máximos** | Al alcanzar el límite se usa la salida de máximo de intentos. _(opción avanzada)_ |
| **Audio si no marca nada** | Se reproduce cuando el cliente no marca nada. _(opción avanzada)_ |
| **Audio si la entrada es inválida** | Se reproduce cuando marca algo que no corresponde. _(opción avanzada)_ |

### Capturar dígitos

Guarda un número marcado por el cliente, como su cédula o el número de factura.

| Campo | Para qué sirve |
| --- | --- |
| **Audio que pide los dígitos** | El cliente termina con # o al alcanzar el máximo. |
| **Variable donde guardar los dígitos** | Nombre con el que usarás el número en los pasos siguientes. |
| **Mínimo de dígitos** | Con menos dígitos, la entrada es inválida. |
| **Máximo de dígitos** | Al llegar a este número se continúa sin esperar la tecla #. |
| **Validación extra (regex)** | Si el número no coincide, se usa la salida de entrada inválida. _(opción avanzada)_ |
| **Espera por intento (segundos)** | Segundos que se espera la respuesta del cliente en cada intento. _(opción avanzada)_ |
| **Intentos máximos** | Al alcanzar el límite se usa la salida de máximo de intentos. _(opción avanzada)_ |
| **Audio si no marca nada** | Se reproduce cuando el cliente no marca nada. _(opción avanzada)_ |
| **Audio si la entrada es inválida** | Se reproduce cuando marca algo que no corresponde. _(opción avanzada)_ |

### Agente de IA

Conversa por voz con el cliente. Tiene su propia página: [Agente de IA](/ivr/ai-agent).

## Datos y decisiones

### Consultar API

Consulta un servicio de tu empresa y guarda datos de su respuesta. Salidas: éxito y error.

| Campo | Para qué sirve |
| --- | --- |
| **Método** | GET · POST · PUT · PATCH · DELETE |
| **Dirección de la API (URL)** | Puedes insertar variables con `{{vars.nombre \| urlencode}}`. |
| **Espera máxima (segundos)** | Si el servicio tarda más, se usa la salida de error. _(opción avanzada)_ |
| **Encabezados HTTP** | Cada elemento lleva: Nombre, Valor. _(opción avanzada)_ |
| **Formato del cuerpo** | JSON · Formulario (x-www-form-urlencoded) · Texto _(opción avanzada)_ |
| **Cuerpo de la petición** | En JSON usa `{{vars.nombre \| json}}` para insertar un valor. _(opción avanzada)_ |
| **Audio de espera mientras responde** | Se reproduce mientras se espera la respuesta. _(opción avanzada)_ |
| **La respuesta debe ser JSON** | Trata como error una respuesta que no sea JSON. _(opción avanzada)_ |
| **Datos que se guardan de la respuesta** | Cada elemento lleva: Ruta JSON, Variable. |

Usa **Probar petición** para ver la respuesta y elegir los datos que quieres guardar.

### Condición

Compara valores y sigue por sí o por no.

| Campo | Para qué sirve |
| --- | --- |
| **Se cumple cuando** | Todas las reglas son ciertas (Y) · Alguna regla es cierta (O) |
| **Reglas** | Cada elemento lleva: Valor a comparar, Operador, Valor esperado. |

### Según valor

Elige una salida según el valor de una variable. Lo que no coincide sale por la opción predeterminada.

![Paso que reparte la llamada según el motivo](/img/es/ivrp_valor.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Valor a evaluar** | Normalmente una variable, por ejemplo `{{vars.motivo}}`. |
| **Casos** | Cada elemento lleva: Valor, Etiqueta. |
| **Ignorar mayúsculas y minúsculas** | «Pago» y «pago» cuentan como el mismo valor. _(opción avanzada)_ |

### Asignar variable

Guarda valores para los pasos siguientes.

| Campo | Para qué sirve |
| --- | --- |
| **Variables** | Cada elemento lleva: Variable, Valor. |

### Asignar estado

Registra el resultado del cliente en las campañas automáticas.

| Campo | Para qué sirve |
| --- | --- |
| **Estado del lead** | Resultado que se guarda en el cliente. |

## Fin de la llamada

### Transferir a cola

Envía la llamada a un equipo de atención.

![Paso que transfiere la llamada a un equipo](/img/es/ivrp_cola.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Cola (grupo entrante)** | Equipo de atención que recibe la llamada. |
| **Audio antes de transferir** | Se reproduce antes de pasar la llamada. |
| **Manejo del lead** | En campañas automáticas se usa CLOSER para entregar el mismo lead. CID — crear lead con el número · CIDLOOKUP — buscar lead por número · CIDLOOKUPRL — buscar en la lista · CIDLOOKUPRC — buscar en listas de la campaña · ANI · ANILOOKUP · ANILOOKUPRL · VIDLOOKUP — buscar por código (vendor) · VIDLOOKUPRL · VIDLOOKUPRC · CLOSER _(opción avanzada)_ |
| **Búsqueda de agente** | LB — balanceo en todo el sistema · LO — balanceo con prioridad local · SO — solo este servidor _(opción avanzada)_ |
| **Lista para leads nuevos** | Base donde se guarda el cliente si no existía. _(opción avanzada)_ |
| **Código de país** | Código de país con el que se guarda el número. _(opción avanzada)_ |
| **Campaña para métodos RC** | Campaña cuyas listas se consultan. _(opción avanzada)_ |
| **Código vendor para VIDLOOKUP** | Código del cliente que se busca. _(opción avanzada)_ |

### Colgar

Termina la llamada, con una despedida opcional.

| Campo | Para qué sirve |
| --- | --- |
| **Audio de despedida** | Se reproduce antes de colgar. |

## Documentación

### Nota

Deja una explicación para quien edite el flujo.

| Campo | Para qué sirve |
| --- | --- |
| **Texto de la nota** | No se ejecuta: solo se ve en el lienzo. |
