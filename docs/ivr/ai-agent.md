# Agente de IA

Es un paso que conversa por voz: entiende lo que dice el cliente, le responde, obtiene los datos que necesitas y los deja en variables.

![Instrucciones, saludo y datos que obtiene el agente de IA](/img/es/ivrp_ia.webp)

## Antes de empezar

Hacen falta dos cuentas, que guarda un administrador en la configuración del asistente virtual:

- **Un proveedor de IA** para conversar.
- **Azure Speech** para la voz y para entender al cliente.

Un flujo puede usar una clave propia en vez de la general. El consumo de ambos servicios lo cobra cada proveedor.

## Configurarlo

1. Agrega el paso **Agente de IA** y elige el proveedor.
2. Escribe las **Instrucciones**: quién es, qué debe lograr y qué no debe hacer. **Ejemplos de instrucciones** te da un punto de partida.
3. Escribe el saludo. Conviene avisar que es un asistente virtual.
4. Agrega los datos que debe obtener, por ejemplo `fecha_pago`.
5. Si puede necesitar información de tus sistemas, agrégala en **Consultas a tus sistemas**.
6. Decide si puede pasar la llamada a un asesor.
7. Conecta las salidas. Une la de error a una cola.
8. Pruébalo con una llamada real: el simulador no conversa con la IA.

## Campos

| Campo | Para qué sirve |
| --- | --- |
| **Proveedor** | Servicio de IA que conversa. Sin elegir, se usa el predeterminado. |
| **Modelo** | Modelo del proveedor. «Recomendado» es adecuado para voz. |
| **Instrucciones** | Describe quién es el asistente, qué debe lograr y qué límites tiene. |
| **Lo primero que dice** | Conviene avisar que es un asistente virtual. |
| **Datos que la IA obtiene del cliente** | La IA los pide conversando, sin interrogar: si el cliente ya dio un dato no lo vuelve a preguntar, confirma números y fechas, y los guarda como variables para los pasos siguientes (`{{vars.fecha_pago}}`). Los obligatorios que no consiga quedan en `{{vars.ai_missing}}`. Cada elemento lleva: Variable, ¿Qué dato es?, Tipo, Valores permitidos, Obligatorio. |
| **Consultas a tus sistemas** | Cada elemento lleva: Nombre de la consulta, ¿Cuándo debe usarla la IA?, Datos que se piden al cliente, Método, Dirección de la API (URL), Espera máxima (segundos), Encabezados HTTP, Formato del cuerpo, Cuerpo de la petición, Variable para guardar la respuesta. |
| **Puede pasar la llamada a un asesor** | Si se activa, aparece la salida para transferir. |
| **Despedida al llegar a un límite** | Lo que dice antes de terminar por tiempo o por número de respuestas. _(opción avanzada)_ |
| **Aviso al transferir** | Lo que dice antes de pasar la llamada. _(opción avanzada)_ |
| **Voz** | Voz con la que se lee el texto. _(opción avanzada)_ |
| **Velocidad** | Más lenta · Lenta · Normal · Rápida · Más rápida _(opción avanzada)_ |
| **Duración máxima (minutos)** | Duración máxima de la conversación. _(opción avanzada)_ |
| **Máximo de respuestas del cliente** | Número de respuestas del cliente tras el cual se despide. _(opción avanzada)_ |
| **Silencio antes de repreguntar (segundos)** | Cuánto silencio espera antes de volver a preguntar. _(opción avanzada)_ |
| **Repreguntas antes de colgar** | Cuántas veces vuelve a preguntar si no hay respuesta. _(opción avanzada)_ |
| **El cliente puede interrumpir al agente de IA** | El asistente deja de hablar cuando el cliente empieza. _(opción avanzada)_ |

## Ejemplo de instrucciones

```text
Eres Sofía, asistente virtual de Horizonte Servicios.
Tu objetivo: entender qué necesita el cliente e informar su saldo si lo pide.
- Sé breve y amable. Haz una sola pregunta a la vez.
- No prometas descuentos ni fechas que no te hayan dado.
- Si pide hablar con una persona, ofrécele un asesor.
```

::: warning Revisa las llamadas
La IA puede equivocarse. Escucha las primeras conversaciones, ajusta las instrucciones y ofrece siempre una salida hacia una persona.
:::
