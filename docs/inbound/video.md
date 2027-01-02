# Videoasistencia

Atiende a tus clientes por **videollamada**. El cliente pulsa un botón en una tablet, una pantalla de tu tienda o una página web, o abre un enlace en su celular; la llamada entra a una cola y el agente la contesta en su consola de siempre, viéndose los dos.

**Cómo llegar:** **Atención entrante › Videoasistencia**.

![Videollamada vista por el cliente](/img/es/video-cliente-llamada.webp)

_Las personas de las capturas son ilustraciones._

::: info Módulo opcional
Se instala aparte, porque el video necesita su propio servidor. Mientras no esté, la pantalla muestra «El módulo de video aún no está instalado». Mira [qué hace falta](#que-hace-falta).
:::

## Por dónde entra el cliente

| Forma | Ejemplo | Guía |
| --- | --- | --- |
| **Dispositivo de tu local** | Una tablet en la tienda con la página de Nora | [Preparar el dispositivo](#_3-preparar-el-dispositivo) |
| **Kiosko o página con tu diseño** | Un tótem en tu oficina que primero pide los datos | [Videollamada en tu página web](/api/video-widget) |
| **Enlace que crea una persona** | El agente o el supervisor le envía una dirección y el cliente la abre en su celular | [Crear un enlace](#crear-un-enlace-para-un-cliente) |
| **Enlace que crea tu sistema** | Tu bot de WhatsApp le envía la dirección | [Enlaces por API](/api/video-links) |

## Cómo funciona

1. El cliente abre la página de Videoasistencia, acepta que se grabe y pulsa **Iniciar videollamada**.
2. La llamada entra a la **cola** que elegiste y espera a un agente libre, como cualquier llamada entrante.
3. Al agente le entra la llamada y se abre el video. Las dos cámaras se encienden al conectar.
4. Cuando alguien termina, se cierra todo y la grabación queda en el panel.

## Poner en marcha

Solo un administrador puede hacer estos pasos.

### 1. Habilitar la campaña

![Pantalla de Videoasistencia](/img/es/video-panel.webp)

En **Campañas con video**:

| Campo | Para qué sirve |
| --- | --- |
| **Campaña** | La campaña de los agentes que atenderán. Solo aparecen las que aceptan llamadas entrantes |
| **Cola** | El [equipo de atención](/inbound/teams) que recibe estas videollamadas |
| **Retención de grabaciones** _(opción avanzada)_ | Cuántos días se guarda cada video, de 1 a 3650. Después se borra solo |
| **Habilitar video** | Enciende el video para esa campaña |

::: warning Los agentes deben volver a entrar
El video aparece en la consola al iniciar sesión. Quien ya estaba conectado tiene que salir y volver a entrar a la campaña.
:::

::: tip Usa una campaña y una cola solo para video
Así las llamadas normales no se mezclan con las de video, y los reportes salen separados.
:::

### 2. Registrar cada dispositivo

Cada tablet, pantalla o página necesita su propio **acceso**. En **Registrar acceso** escribe:

| Campo | Para qué sirve |
| --- | --- |
| **Nombre** | Para reconocer el dispositivo en la lista: «Tablet caja 2» |
| **Tienda** | La ubicación. El agente la ve durante la videollamada |
| **Campaña del acceso** | A qué campaña entran sus videollamadas |

Al pulsar **Crear acceso** aparece su **credencial**:

![Credencial del acceso](/img/es/video-acceso.webp)

::: danger Cópiala en ese momento
Se muestra una sola vez. Si la pierdes, genera otra con **Nueva credencial**.
:::

### 3. Preparar el dispositivo

1. En el dispositivo, abre `https://nora.example.com/videoasistencia/`, con la dirección de tu Nora.
2. Pega la credencial y pulsa **Guardar**. El navegador la recuerda.
3. Haz una prueba y permite la cámara y el micrófono cuando el navegador lo pregunte.

![Configurar la credencial](/img/es/video-credencial.webp)

Para una tienda conviene dejar el navegador a pantalla completa, sin suspensión de pantalla y con el permiso de cámara guardado.

¿Prefieres un kiosko con tu marca? [Descarga el plugin](/api/video-widget#descargar-el-plugin).

## Crear un enlace para un cliente

El cliente abre la dirección en su celular o computador, sin instalar nada, y entra a la cola de la campaña. Nora crea el enlace; tú lo envías por donde ya le escribes: WhatsApp, correo o SMS.

### Desde la consola del agente

En la barra de abajo, pulsa **Enlace de video**. Si hay un cliente en pantalla, su nombre y su teléfono ya vienen puestos:

![El agente crea el enlace y lo copia](/img/es/video-enlace-agente.webp)

Al pulsar **Crear enlace**, la dirección queda copiada: pégala en el chat con el cliente.

::: info Lo atiende el primer agente libre
La videollamada entra a la cola de la campaña, así que puede contestarla otro agente.
:::

El botón está disponible si la campaña tiene el video habilitado.

### Desde el panel

En **Atención entrante › Videoasistencia**, pulsa **Crear enlace**:

![Crear un enlace desde el panel](/img/es/video-enlace-panel.webp)

| Campo | Para qué sirve |
| --- | --- |
| **Campaña** | A qué cola entra la videollamada |
| **Nombre del cliente** | El agente lo ve junto al video |
| **Teléfono** _(opcional)_ | Con él, la llamada llega con la ficha del cliente |
| **Documento** y **Motivo** _(opcionales)_ | El agente los ve junto al video |
| **Válido por** | 1 hora, 24 horas o 7 días |

::: danger Cópialo en ese momento
Se muestra una sola vez. Quien tenga la dirección puede usarla: envíala solo a ese cliente.
:::

El enlace sirve para **una atención**. Si nadie lo atendió o se cortó la conexión, el cliente puede volver a entrar hasta que venza.

### Ver y anular los enlaces

**Enlaces para clientes** muestra los últimos 50, sin importar quién los creó:

![Lista de enlaces para clientes](/img/es/video-enlaces-lista.webp)

En **Creado por** aparece el usuario o el sistema que lo pidió. Con **⋯ › Anular enlace** deja de servir y, si el cliente está en una llamada, se corta.

## Lo que ve el cliente

![Cliente esperando a un asesor](/img/es/video-cliente-espera.webp)

- **Acepto que esta atención se grabe:** es obligatorio para empezar.
- **Mientras espera** se ve a sí mismo, pero su cámara no se envía hasta que un agente lo atiende. Su voz sí se graba desde que empieza a esperar.
- **Finalizar:** cierra la videollamada en cualquier momento.
- **Silenciar** y **Cambiar cámara:** la segunda aparece si el equipo tiene más de una, como un celular.
- **Cambiar credencial:** solo para quien configura el dispositivo.

La página sale en español o en inglés según el idioma elegido en ese navegador.

## Lo que ve el agente

La llamada entra igual que las demás. El video se abre solo, encima de la consola:

![Videollamada en la consola del agente](/img/es/video-agente.webp)

![Ventana de video del agente](/img/es/video-agente-panel.webp)

- El título muestra la **tienda** desde la que llaman.
- El recuadro azul trae los **datos del cliente**, si los escribió en un kiosko o venían en el enlace. Si los escribió el cliente, pide confirmarlos.
- El **audio sigue en el teléfono de la consola**: silenciar y el volumen funcionan como siempre.
- Con los botones de la esquina se **agranda** o se **minimiza**.
- **Finalizar atención** cierra el video y también cuelga la llamada. Después se registra el resultado, como en cualquier llamada.

::: warning La cámara debe encender en 20 segundos
Si el agente no permite la cámara, o no tiene, la videollamada se cierra. Haz que la prueben antes de su primer turno.
:::

Una videollamada **no se puede transferir**: si la toma otro agente, el video termina.

## Supervisar en vivo

En **Rendimiento del equipo › En vivo ahora**, abre el menú **⋯** del agente y elige **Supervisar video**:

![Supervisión de una videollamada](/img/es/video-supervisor.webp)

- Se ven las dos cámaras. **Ni el cliente ni el agente reciben un aviso**, y quien supervisa no aparece en la grabación.
- El sonido empieza apagado. Pulsa **Sonido** para escuchar.
- Cada vez que alguien mira queda registrado.

Hace falta el mismo permiso que para [escuchar llamadas](/supervisor/live).

## Accesos y atenciones

![Accesos registrados y últimas atenciones](/img/es/video-atenciones.webp)

En **Accesos registrados**, el menú **⋯** de cada dispositivo permite:

| Acción | Qué hace |
| --- | --- |
| **Nueva credencial** | Crea otra credencial. La anterior deja de servir |
| **Revocar** | Desactiva el dispositivo, por ejemplo si se perdió la tablet |
| **Reactivar** | Lo vuelve a activar, con una credencial nueva |

Las tres cierran la videollamada que ese dispositivo tenga abierta.

**Últimas 100 atenciones** muestra cuándo empezó cada una, desde dónde (las de un enlace dicen «Enlace» y el nombre del cliente), quién atendió, cuánto duró y cómo terminó. Con **Ver / descargar** se abre la grabación, hasta la fecha en que vence.

## Límites

- **Una videollamada a la vez por acceso.** Para dos tablets, crea dos accesos.
- **10 videollamadas a la vez** en total, contando las que esperan en la cola.
- **1 hora** como máximo cada una.
- La **grabación es obligatoria**. Si falla, la atención se cierra.

## Qué hace falta

Lo prepara quien instala Nora:

- Para usar [enlaces](#crear-un-enlace-para-un-cliente), que la **página del cliente se abra desde Internet**.
- Un **servidor aparte para el video**, con dirección pública y certificado HTTPS. Cada videollamada se graba en el momento, y eso consume bastante procesador: hay que dimensionarlo según cuántas habrá a la vez.
- **Espacio** para las grabaciones, compatible con S3.
- **Cámara** en el equipo de cada agente.
- **HTTPS** en Nora. Sin él, el navegador no da acceso a la cámara.

## Si algo falla

| Mensaje | Qué revisar |
| --- | --- |
| «El servicio de video no está disponible» | El servicio está detenido o no se alcanza. Avisa a soporte |
| «No hay asesores disponibles en este momento» | Ningún agente conectado a esa campaña y cola |
| «Estamos fuera del horario de atención» | El [horario](/inbound/schedules) de la cola |
| «Permite el acceso a la cámara y al micrófono en el navegador» | El permiso se negó. Cámbialo en el candado de la barra de direcciones |
| «La cámara del asesor no se conectó a tiempo» | El agente no permitió su cámara |
| «El acceso ya no está autorizado» | Se revocó o tiene otra credencial. Pega la nueva |
| El agente no ve el video ni el botón **Enlace de video** | Entró a la campaña antes de habilitarlo. Que vuelva a iniciar sesión |
