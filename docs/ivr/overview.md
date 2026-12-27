# Asistente virtual

Atiende llamadas sin un agente: da la bienvenida, ofrece opciones, consulta tus sistemas, conversa con inteligencia artificial y pasa la llamada al equipo correcto. La aplicación lo llama también **flujo IVR**.

**Cómo llegar:** **Asistente virtual**.

![Lista de asistentes con su versión y llamadas](/img/es/ivr_lista.webp)

## Crear uno

1. Selecciona **Nuevo flujo**, escribe nombre y descripción, y selecciona **Crear y abrir editor**.
2. Agrega y conecta los pasos. [Cómo se usa el editor](/ivr/editor)
3. [Valida, simula y publica](/ivr/test-publish).
4. Conéctalo a las llamadas.

## Conectarlo a las llamadas

| Para | Dónde |
| --- | --- |
| Llamadas entrantes | En [Números de contacto](/inbound/numbers), con la ruta **Asistente virtual**. |
| Llamadas salientes sin agente | En una [campaña automática](/campaigns/dialing#campana-automatica). |

::: tip Nadie se queda sin atención
Elige una **cola de respaldo** en el paso de inicio. Si algo falla durante el flujo, la llamada pasa a ese equipo.
:::

## Configuración general

Al final de la lista hay tres secciones para administradores:

- **Hosts internos permitidos**: servicios de tu red que los flujos pueden consultar.
- **Texto a voz**: cuenta de Azure Speech, voz y velocidad predeterminadas.
- **Agente de IA**: cuenta general de cada proveedor de IA e idioma de reconocimiento.
