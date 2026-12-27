# Editor del asistente

El editor es un lienzo: cada tarjeta es un paso y cada línea dice qué ocurre después.

![Flujo completo: consulta el CRM, saluda, conversa con IA y transfiere](/img/es/ivr_lienzo.webp)

## Partes

- **Izquierda:** los pasos que puedes agregar.
- **Centro:** el lienzo. Acércalo, aléjalo o ajústalo con los controles de la esquina.
- **Derecha:** el paso seleccionado y las pestañas para validar, simular y publicar.

**Pantalla completa** y **Ocultar panel** dan más espacio.

## Armar un flujo

1. Selecciona un paso de la izquierda para agregarlo.
2. Arrastra desde una salida del paso anterior hasta el nuevo. También puedes elegir **Salida** y **Destino** en el panel y seleccionar **Conectar salida**.
3. Completa los campos del paso.
4. Selecciona **Guardar borrador**.

![Un paso seleccionado con sus campos en el panel](/img/es/ivrp_api.webp)

Guardar el borrador no cambia lo que oyen tus clientes: eso ocurre al [publicar](/ivr/test-publish).

## Variables

Una variable guarda un dato para usarlo después. Se escribe entre llaves dobles:

| Variable | Contiene |
| --- | --- |
| `{{call.ani}}` | Número que llama. |
| `{{call.did}}` | Número al que llamó. |
| `{{lead.first_name}}` | Nombre del cliente, si está en tus bases. |
| `{{vars.motivo}}` | Un dato que guardó un paso anterior. |
| `{{secret.NOMBRE}}` | Un valor protegido, como la clave de una API. |

**Variables de plantilla**, en el panel, muestra todas las disponibles.

::: warning Claves
No escribas claves en los pasos. Guárdalas en la pestaña **Secretos** y usa su variable. Después de guardarlas no se vuelven a mostrar.
:::
