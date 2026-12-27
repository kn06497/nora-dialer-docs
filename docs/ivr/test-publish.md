# Probar y publicar

## Validar

Selecciona **Validar**. Nora revisa el flujo y muestra los errores, que impiden publicar, y los avisos.

![Flujo validado sin errores](/img/es/ivr_validar.webp)

## Simular

La pestaña **Simular** recorre el flujo sin hacer una llamada real.

![Datos para iniciar una llamada simulada](/img/es/ivr_simular.webp)

1. Escribe el número de quien llama y, si quieres, un cliente de prueba.
2. Selecciona **Iniciar llamada simulada**.
3. Cuando el flujo espere una respuesta, marca una tecla, envía dígitos o elige **No marcar nada**.
4. Sigue el recorrido en el lienzo y revisa las variables.

El simulador no conversa con el agente de IA: sale por la conexión de error. Pruébalo con una llamada real antes de ponerlo en servicio.

::: warning Atención
La simulación puede ejecutar las consultas a tus sistemas. Usa datos de prueba si alguna crea o modifica información.
:::

## Publicar

1. Selecciona **Publicar**.
2. Escribe qué cambió.
3. Confirma. Las llamadas nuevas usan esta versión; las que están en curso terminan con la anterior.

![Comentario de la versión al publicar](/img/es/ivr_publicar.webp)

## Volver a una versión anterior

![Historial de versiones con sus comentarios](/img/es/ivr_versiones.webp)

En **Versiones**, selecciona **Volver a publicar** en la que quieras. También reemplaza el borrador.

## Revisar llamadas reales

La pestaña **Llamadas** busca por número, cliente o campaña y muestra el recorrido de cada una. En [En vivo ahora](/supervisor/live) ves en qué paso está cada cliente.
