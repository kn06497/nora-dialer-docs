# Crear y administrar campañas

Una campaña reúne todo lo que define una operación: a quién se llama, cómo, en qué horario, qué ve el agente y qué se graba.

**Cómo llegar:** **Campañas › Mis campañas**.

![Lista de campañas con su tipo, canal y estado](/img/es/campanas.webp)

La lista muestra de cada campaña su tipo, su canal, cuántas llamadas lanza por agente, cuántos clientes tiene listos para marcar y si está activa.

## Antes de empezar

Según lo que vayas a hacer, ten creado lo siguiente:

| Para | Necesitas |
| --- | --- |
| Llamar | Una [línea telefónica](/settings/phone-lines) y una [base de clientes](/customers/lists). |
| Recibir llamadas | Un [equipo de atención](/inbound/teams) y su [número](/inbound/numbers). |
| WhatsApp | Una [cuenta conectada](/whatsapp/accounts) y una base para los contactos nuevos. |
| Llamadas sin agentes | Un [asistente virtual](/ivr/overview) publicado. |

## Crear una campaña

1. Selecciona **Nueva campaña**.
2. Escribe el **ID de campaña**: hasta 8 letras o números. No se puede cambiar después.
3. Escribe el nombre y elige el grupo dueño.
4. En [Marcación](/campaigns/dialing) elige el tipo de campaña y la troncal.
5. Selecciona **Crear campaña**.
6. Asígnale al menos una base desde [Bases de clientes](/customers/lists).

![Formulario para crear una campaña](/img/es/camp_nueva.webp)

Lo demás trae valores iniciales: 60 segundos de timbrado, grabar todas las llamadas y 500 clientes en cola. Revisa dos antes de llamar: el [horario](/campaigns/general#horario) y las [listas de bloqueo](/campaigns/general#listas-de-bloqueo), que vienen apagadas.

## Qué configurar según tu operación

| Quieres | Tipo | Ajustes principales |
| --- | --- | --- |
| Que el agente decida a quién llama | **Manual** | Base asignada y **Lista para marcado manual**. |
| Llamar sin perder a nadie que conteste | **Progresiva** | **Llamadas por agente libre** en 1. |
| Llamar a una base grande con varios agentes | **Predictiva** | Empezar en 1.5, tope de 2 a 2.5 y 500 clientes en cola. |
| Solo atender | **Entrante** | **Grupos atendidos**. |
| Solo WhatsApp | **Manual** | **Canal** en **Chat**, cuenta y lista de contactos. |
| Llamadas y WhatsApp con el mismo equipo | Cualquiera menos **Automática** | **Canal** en **Voz y chat**. |
| Avisos o encuestas sin agentes | **Automática** | **Asistente virtual** y **Llamadas simultáneas**. |

## Las pestañas

| Pestaña | Qué defines |
| --- | --- |
| [General](/campaigns/general) | Nombre, llamadas entrantes, canal, horario y listas de bloqueo. |
| [Marcación](/campaigns/dialing) | Tipo de campaña, troncal y números que ve el cliente. |
| [Agentes](/campaigns/agents) | Formulario, CRM, pantalla del agente y grabación. |
| [Resultados](/campaigns/results) | Resultados, pausas, reintentos y orden de los clientes. |
| [Transferencias](/campaigns/transfers) | A dónde puede pasar llamadas el agente. |
| [Datos y acciones](/campaigns/data-actions) | Bases de la campaña y operaciones puntuales. |

Cada pestaña se guarda con su propio botón **Guardar cambios**. El número junto al nombre indica cuántos cambios tiene sin guardar; un punto rojo, que hay un error. **Opciones avanzadas** está cerrada: ábrela solo si la necesitas.

::: tip Los agentes conectados
Muchos ajustes de la pantalla del agente se leen al iniciar sesión. Si no ves el cambio, pide al agente que salga y vuelva a entrar.
:::

## Acciones rápidas

El botón **⋯** de cada campaña:

![Menú de acciones de una campaña](/img/es/camp_menu.webp)

| Acción | Qué hace |
| --- | --- |
| **Duplicar** | Crea una copia con otro código. Sirve para probar cambios sin tocar la original. |
| **Desactivar** | La campaña deja de marcar y de recibir agentes. |
| **Ver hopper** | Muestra los clientes listos para marcarse ahora. |
| **Ver datasets** | Muestra las bases de la campaña. |
| **Probar llamada** | Marca un número con la configuración guardada. |
| **Restablecer listas** | Los clientes ya llamados vuelven a estar disponibles. |
| **Cerrar sesiones de agentes** | Saca a todos los agentes de la campaña. |
| **Eliminar campaña** | La borra con su configuración. |

::: danger Eliminar no se puede deshacer
Si solo quieres detener la campaña, desactívala.
:::
