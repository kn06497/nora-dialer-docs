# Solución de problemas

## El agente

::: details No escucho o no me escuchan
1. Ponte en pausa y abre **Prueba de audio** en el menú de tres líneas.
2. Si no oyes el tono, revisa el volumen y la salida de audio del equipo.
3. Si la barra del micrófono no se mueve, permite el micrófono en el candado junto a la dirección del navegador.
4. Si aparece **Activar audio de la llamada**, selecciónalo: el navegador necesita un clic para reproducir sonido.
5. Si el audio se corta, conecta el equipo por cable.
:::

::: details No recibo llamadas
Comprueba que tu estado sea **Disponible** y no **En pausa**. Si lo es, tu supervisor debe revisar que la campaña tenga clientes por marcar o llamadas en cola.
:::

::: details No puedo cerrar la llamada
La campaña puede exigir el formulario. Complétalo, guárdalo y registra el resultado.
:::

::: details No aparece mi campaña al entrar
Tu equipo no la tiene permitida o está inactiva. Pide que revisen **Mi equipo › Equipos de trabajo**.
:::

## La campaña

::: details No marca
Revisa que esté activa, que haya agentes disponibles, que la base tenga registros marcables y que la hora del cliente esté dentro del horario. [En vivo ahora](/supervisor/live) muestra por campaña cuántos quedan por marcar.
:::

::: details Se acabaron los clientes marcables
Carga una base nueva, agrega estados marcables, crea una regla de reciclaje o [restablece por estados](/campaigns/data-actions).
:::

::: details Mi archivo no cargó todos los clientes
El resultado de la carga dice qué filas se rechazaron y por qué. Lo más común es que Excel haya cambiado los teléfonos a algo como `5.93991E+11`. [Cómo corregir cada motivo](/customers/import#revisar-el-resultado).
:::

::: details Hay muchas llamadas abandonadas
Baja las llamadas por agente libre o conecta más agentes.
:::

::: details Todas las llamadas fallan
Revisa que la troncal esté activa en **Ajustes › Líneas telefónicas** y usa **Probar llamada**. Si no sale, consulta con tu proveedor.
:::

## Atención entrante

::: details Las llamadas no llegan a los agentes
Comprueba, en orden: la ruta del número, el horario del equipo de atención, que la campaña reciba llamadas entrantes con ese grupo marcado y que haya agentes disponibles en ella.
:::

::: details El asistente virtual no usa mis cambios
Guardar el borrador no los publica. Selecciona **Publicar**.
:::

## WhatsApp

::: details No llegan mensajes
Abre la cuenta y mira la hora del último webhook. Si es antigua, usa **Verificar conexión** y revisa la configuración en el proveedor. Comprueba también que la cuenta y la campaña estén activas.
:::

::: details El agente no puede escribir
Pasaron más de 24 horas desde el último mensaje del cliente. Hay que enviar una plantilla aprobada.
:::

::: details Los mensajes dejaron de salir
Suele ser el token de Meta: venció o Meta dejó de aceptarlo. El panel muestra un aviso. Genera otro con vencimiento **Nunca** y [renuévalo en la cuenta](/whatsapp/meta#renovar-el-token).
:::

::: details Recibo llamadas de WhatsApp, pero no puedo hacerlas
Casi siempre falta un método de pago válido en la cuenta de WhatsApp de Meta, o el cliente no ha dado permiso. Revisa [Llamadas por WhatsApp](/whatsapp/calls#si-algo-no-funciona).
:::

## El panel

::: details No veo una opción del menú
No tienes el permiso. Pídelo a tu administrador. Si acaban de dártelo, cierra sesión y vuelve a entrar.
:::

::: details Un reporte sale vacío
Amplía las fechas y revisa los filtros. Algunos piden elegir al menos una campaña o cola. Si la información es antigua, consulta los datos archivados.
:::

::: details No hay transcripción de una llamada
Puede estar en espera, ser más corta que la duración mínima o no tener grabación. Revisa [Análisis de conversaciones](/settings/analysis).
:::

## Antes de pedir ayuda

Anota la hora exacta, el usuario, la campaña, el teléfono y lo que aparece en pantalla. Con eso se puede encontrar la llamada. Nunca envíes tu contraseña.
