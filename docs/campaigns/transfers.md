# Transferencias de la campaña

Define a qué equipos y números puede pasar llamadas el agente.

![Destinos permitidos para transferir](/img/es/camp_transfer.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Permitir transferencias** | Apagado, el agente no puede pasar llamadas a otros equipos. |
| **Destinos permitidos** | [Equipos de atención](/inbound/teams) a los que puede transferir. |
| **Destino predeterminado** | El que aparece elegido al abrir la transferencia. |

## Preajustes

Guardan un número externo con nombre, para que el agente no lo escriba.

![Dos destinos guardados con nombre](/img/es/camp_s_preajustes.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Nombre del preajuste** | Lo que ve el agente, por ejemplo «Bodega». |
| **Número** | A dónde se llama. |
| **Tonos DTMF** | Teclas que se marcan al conectar, si el destino tiene un menú. Una coma es una pausa: `1,2`. |
| **Ocultar número** | El agente ve el nombre, no el número. |

El agente los encuentra en [Transferir una llamada](/agent/transfers).

## Opciones avanzadas

![Números de conferencia y llamada de tres](/img/es/camp_s_transfer.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Número de conferencia 1 a 5** | Destinos rápidos para transferir o llamar a tres. Los preajustes hacen lo mismo y muestran un nombre. |
| **Prefijo tripartito** | Línea por la que sale la llamada al tercero. Vacío = la troncal de la campaña. |

::: tip Opciones que hoy no cambian nada
**CID tripartito**, **Registrar colgado tripartito**, **Segundos de colgado tripartito**, **Acción al colgar**, **Detener grabación tripartita** y **Grabar al colgar en transferencia** vienen de versiones anteriores y la pantalla actual del agente no las usa. Déjalas como están.
:::
