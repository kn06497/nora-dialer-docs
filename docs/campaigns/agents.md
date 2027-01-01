# Agentes: pantalla, CRM y grabación

![Pestaña Agentes de una campaña](/img/es/camp_agentes.webp)

## Formulario y CRM

![Formulario obligatorio y enlace al CRM](/img/es/camp_s_formulario.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Formulario de captura** | [Formulario](/campaigns/forms) que el agente llena durante la llamada. Solo aparecen los publicados. |
| **Exigir formulario** | No puede cerrar la llamada sin completarlo. |
| **Cuándo abrir el CRM** | **Manual**: con un botón. **Automática**: se abre solo al conectar la llamada. |
| **Dónde abrir el CRM** | Dentro de la pantalla del agente o en una pestaña nueva. |
| **Dirección del CRM** | Enlace a tu sistema. Debe empezar por `http://` o `https://`. |
| **Dirección del CRM 2** | Un segundo enlace opcional. |

### Enviar datos del cliente al CRM

Selecciona un dato bajo la dirección y se inserta donde está el cursor. Al abrirse, Nora lo reemplaza por el del cliente. Este enlace:

```
https://crm.ejemplo.com/ficha?id=--A--lead_id--B--&tel=--A--phone_number--B--
```

se abre así:

```
https://crm.ejemplo.com/ficha?id=10452&tel=0991234567
```

También sirve el nombre de un campo propio de la base, por ejemplo `--A--cedula--B--`.

::: tip El CRM no se ve dentro de la pantalla
Algunos sistemas no permiten mostrarse dentro de otro. Elige **En una pestaña nueva**.
:::

## Pantalla del agente

![Opciones de la pantalla del agente](/img/es/camp_s_pantalla.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Reprogramar llamadas** | El agente puede agendar una devolución. También debe tenerlo permitido en su usuario. |
| **Asignar la próxima llamada** | A qué agente libre le llega. Ver abajo. |
| **Música en espera** | Lo que oye el cliente en espera. Súbela en [Audios](/settings/audio). |
| **Sonido de alerta** | Suena al entrar una llamada o un chat. _(opción avanzada)_ |
| **Volumen de alerta** | De 0 a 100. _(opción avanzada)_ |
| **Buscar leads** | **Habilitado** le muestra el buscador de clientes; **Deshabilitado** lo oculta. _(opción avanzada)_ |
| **Bloquear edición de cliente** | Ve los datos, pero sus cambios no se guardan. _(opción avanzada)_ |
| **Bloquear edición de teléfono** | **Sí**: no lo cambia. **HIDE**: además se le oculta en los listados. _(opción avanzada)_ |
| **Audio rápido** | Audios que puede reproducir al cliente con un botón. _(opción avanzada)_ |
| **Máximo de llamadas entrantes** | Cuántas puede recibir cada agente **en el día**. Al llegar, deja de recibir. 0 = sin límite. _(opción avanzada)_ |
| **Máximo de agentes conectados** | Cuántos pueden estar en la campaña a la vez. 0 = sin límite. _(opción avanzada)_ |
| **Ocultar botón de colgar** | El agente no puede terminar la llamada; cuelga el cliente. _(opción avanzada)_ |
| **Límite de llamada muerta (segundos)** | La pantalla actual del agente no lo usa. Déjalo en 0. _(opción avanzada)_ |

::: tip Dos opciones que se habilitan aparte
**Máximo de agentes conectados** y **Ocultar botón de colgar** solo funcionan si antes se activan para todo el sistema en [Ajustes avanzados](/settings/advanced).
:::

### A quién le llega la próxima llamada

| Opción | Le llega a |
| --- | --- |
| **Mayor espera** | Quien lleva más tiempo esperando. Es la más pareja. |
| **Menos llamadas** | Quien ha recibido menos. |
| **Empezó hace más tiempo** | Aquel cuya última llamada empezó antes. |
| **Terminó hace más tiempo** | Aquel cuya última llamada terminó antes. |
| **Nivel del usuario** | El de mayor nivel. |
| **Prioridad en la campaña** | El de mayor prioridad asignada en la campaña. |
| **Nivel y azar** | Al azar, con más posibilidades para los mejor calificados. |
| **Aleatorio** | Cualquiera. |

Las que terminan en «y mayor espera» desempatan por quien lleva más tiempo libre.

## Grabación

![Qué llamadas se graban](/img/es/camp_s_grabacion.webp)

| Opción | Qué se graba |
| --- | --- |
| **Todas las llamadas, el agente no puede detenerla** | Todo. Es la inicial y la recomendada para auditar. |
| **Todas las llamadas, el agente puede detenerla** | Todo, salvo lo que el agente detenga. |
| **Bajo demanda (la inicia el agente)** | Solo lo que el agente decida. |
| **Nunca** | Nada. |

**Botón de grabación silenciada** deja al agente silenciar un tramo, por ejemplo mientras el cliente dicta su tarjeta, sin detener la grabación. Aparece si está habilitado para todo el sistema. _(opción avanzada)_

Cuando la grabación es estéreo, el agente queda a la izquierda y el cliente a la derecha. Así la [transcripción](/supervisor/recordings) distingue quién habla. Un permiso distinto en el usuario tiene prioridad sobre el de la campaña.

::: warning Avisa que grabas
En muchos países es obligatorio informar al cliente. Agrega el aviso al guion o al mensaje de bienvenida.
:::
