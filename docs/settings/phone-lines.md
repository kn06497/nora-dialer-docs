# Líneas telefónicas

Una línea, o troncal, conecta Nora con tu proveedor de telefonía.

**Cómo llegar:** **Ajustes › Líneas telefónicas**.

![Troncales con su estado, uso y costo](/img/es/lineas.webp)

La lista muestra si cada troncal está activa, cuántas llamadas tiene en curso y cuánto lleva gastado en el ciclo.

## Agregar una troncal

1. Pide a tu proveedor la dirección, el puerto y la forma de autenticación.
2. Selecciona **Nueva troncal** y completa los campos.
3. Guarda y espera a que aparezca activa.
4. Elígela en una [campaña](/campaigns/dialing) y usa **Probar llamada**.

![Conexión y costos de una troncal](/img/es/linea_editar.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Nombre** | Sin espacios ni acentos. |
| **Tipo de troncal** | Proveedor de telefonía u otra central de tu empresa. |
| **Host** | Dirección que te dio el proveedor. |
| **Puerto** | Normalmente 5060. |
| **Motor SIP** | Forma de conexión. PJSIP se recomienda para muchas llamadas. |
| **Autenticación** | Por dirección IP, o con usuario y clave. |
| **Registrar en el proveedor** | Actívalo solo si tu proveedor lo pide. |

## Calcular el costo

Activa **Calcular el costo de esta troncal** y escribe las tarifas de tu contrato: día de corte, precio por minuto a teléfonos convencionales y celulares, forma de cobro, minutos incluidos e IVA. Verás el resultado en [Costo de las líneas](/reports/business#costo-de-las-lineas).

::: danger Cuidado
Cambiar una troncal en uso puede cortar las llamadas. Hazlo fuera del horario de atención.
:::
