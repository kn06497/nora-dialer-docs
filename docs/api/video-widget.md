# Videollamada en tu página web

Muestra la [Videoasistencia](/inbound/video) dentro de tu propia página, para que el cliente hable por video sin salir de ella.

![Videollamada dentro de una página web](/img/es/video-incrustado.webp)

_Las personas de la captura son ilustraciones._

## Elige cómo hacerlo

| Forma | Cuándo conviene | Qué hay que programar |
| --- | --- | --- |
| [Insertar la página de Nora](#insertar-la-pagina-de-nora) | Quieres tenerla lista rápido | Nada: se pega un código |
| [Kiosko de ejemplo](#kiosko-para-una-oficina) | Una pantalla o tablet con tu marca, que pide los datos del cliente | Poco: se edita un archivo |
| [Librería](#usar-la-libreria-en-tu-pagina) | La videollamada es parte de tu propio sistema, con tu diseño | Lo hace un desarrollador |

::: warning Las tres son para dispositivos tuyos
Cada acceso admite **una videollamada a la vez** y su credencial se guarda en el navegador. Sirven para tablets, tótems o computadores de tienda. Para atender a muchos clientes, cada uno desde su propio celular, usa [enlaces](/api/video-links).
:::

## Descargar el plugin

En **Atención entrante › Videoasistencia**, pulsa **Descargar plugin**:

![Botón Descargar plugin](/img/es/video-panel.webp)

Baja un archivo `.zip` que ya trae la dirección de tu Nora:

| Carpeta o archivo | Qué es |
| --- | --- |
| `kiosco/` | La página completa del kiosko. Cámbiala a tu gusto |
| `kiosco/config.js` | Nombre, logo, color, idioma y datos que se piden |
| `kiosco/nora-video-sdk.js` | La librería que habla con Nora. Es lo único que no debes modificar |
| `enlaces/` | Ejemplos para [crear enlaces](/api/video-links#ejemplos-listos) desde tu servidor |

::: tip Después de actualizar Nora
Descárgalo otra vez y reemplaza solo `nora-video-sdk.js`. Tus cambios se conservan.
:::

## Kiosko para una oficina

El cliente se acerca, toca **Hablar con un asesor**, escribe sus datos y acepta la grabación:

![Inicio del kiosko y datos del cliente](/img/es/video-kiosco-1.webp)

Espera viéndose a sí mismo y luego habla con el asesor:

![Espera y videollamada en el kiosko](/img/es/video-kiosco-2.webp)

El agente ve esos datos junto al video, con el aviso de confirmarlos, porque los escribió el cliente.

### Ponerlo en marcha

1. [Descarga el plugin](#descargar-el-plugin) y descomprímelo.
2. Edita `kiosco/config.js`.
3. Publica la carpeta `kiosco` en tu sitio, por **HTTPS**.
4. Registra un [acceso](/inbound/video#_2-registrar-cada-dispositivo) para ese equipo y copia su credencial.
5. Abre la página en el equipo, pega la credencial y permite la cámara y el micrófono.

Para cambiar la credencial más adelante, abre la página con `#configurar` al final de la dirección.

### Qué se puede cambiar en `config.js`

| Opción | Qué hace |
| --- | --- |
| `servidor` | La dirección de tu Nora. Ya viene puesta |
| `empresa`, `logo`, `color` | Tu marca. Sin logo se muestra el nombre |
| `idioma` | Con cuál empieza: `es` o `en`. El cliente puede cambiarlo |
| `titulo`, `texto` | El saludo de la primera pantalla |
| `datos` | Lo que se pide antes de llamar. Con `obligatorio`, `numerico` u `opciones` |
| `inactividad` | Segundos sin tocar la pantalla para volver al inicio y borrar lo escrito |

Un dato con un nombre distinto de `name`, `document`, `phone` o `reason` llega al agente como dato adicional:

```js
{ campo: 'Sucursal', es: 'Sucursal', en: 'Branch', obligatorio: true },
```

El diseño está en `estilo.css` y la página en `index.html`: puedes cambiarlos por completo.

## Usar la librería en tu página

```html
<div id="asesor"></div>
<div id="cliente"></div>
<button id="llamar">Hablar por video</button>

<script src="nora-video-sdk.js"></script>
<script>
  const video = new NoraVideo({
    server: 'https://nora.example.com',
    access: credencial,            // la del dispositivo
    language: 'es',
    advisor: document.getElementById('asesor'),
    self: document.getElementById('cliente'),
  })

  video.on('phase', ({ phase, text }) => console.log(phase, text))
  video.on('ended', ({ code, text, attended }) => console.log(text))

  document.getElementById('llamar').onclick = () => video.start({
    consent: true,                 // el cliente aceptó que se grabe
    customer: { name: 'María Torres', phone: '0991234567', reason: 'Crédito', data: { Plan: 'Oro' } },
  }).catch((error) => alert(error.message))
</script>
```

`access` también acepta el secreto de un [enlace](/api/video-links), que es lo que va después del `#`. Así puedes recibir a tus clientes en tu propia página. Con un enlace, el agente ve los datos que diste al crearlo.

::: danger No escribas la credencial en el código
Quedaría a la vista de cualquiera. Pídela una vez en el equipo y guárdala en el navegador, como hace el kiosko.
:::

| Función | Qué hace |
| --- | --- |
| `info()` | Dice si el acceso sirve, antes de llamar |
| `start({ consent, customer })` | Inicia la llamada. Si no puede, el error trae `code` y `message` |
| `end()` | Cuelga |
| `mute(true)`, `mute(false)` | Silencia o activa el micrófono |
| `cameras()`, `switchCamera()` | Cuántas cámaras hay, y pasar a la otra |
| `sound()` | Activa el sonido si el navegador lo bloqueó. Llámala desde un botón |
| `destroy()` | Cuelga y libera todo al salir de la página |

| Evento | Cuándo llega |
| --- | --- |
| `phase` | Cambió la etapa: `WAITING` (en espera), `INCALL` (en atención) y otras. Trae un `text` para mostrar |
| `ended` | Terminó. `attended` dice si lo atendió un agente |
| `advisor`, `camera` | Apareció o desapareció la imagen del asesor o del cliente |
| `sound` | El navegador bloqueó el sonido: muestra un botón que llame a `sound()` |
| `trouble` | La conexión falla y se está reintentando |

## Insertar la página de Nora

No se descarga nada: la sirve tu propio Nora y se actualiza sola.

1. El módulo de video debe estar [instalado](/inbound/video#que-hace-falta) y la campaña [habilitada](/inbound/video#_1-habilitar-la-campana).
2. Registra un [acceso](/inbound/video#_2-registrar-cada-dispositivo) por cada dispositivo y copia su credencial.
3. Tu página debe abrirse por **HTTPS**.

Pega esto donde quieras que aparezca, con la dirección de tu Nora:

```html
<iframe
  src="https://nora.example.com/videoasistencia/"
  allow="camera; microphone; autoplay"
  title="Videollamada"
  style="width:100%;height:610px;border:0;border-radius:14px">
</iframe>
```

| Parte | Para qué sirve |
| --- | --- |
| `src` | La página de Videoasistencia de tu Nora |
| `allow` | Deja usar la cámara, el micrófono y el sonido. **Sin esto no funciona** |
| `height` | Con 610 px se ve completa en un computador. En un celular usa unos 1000 px |

### Primera vez en cada dispositivo

1. Abre **tu página**, no la de Nora.
2. Pega la credencial en el recuadro y pulsa **Guardar**.
3. Inicia una videollamada de prueba y permite la cámara y el micrófono.

::: tip La credencial se guarda por página
Si ya la habías guardado abriendo Nora directamente, tendrás que ponerla otra vez dentro de tu página: el navegador las guarda por separado.
:::

### Solo un botón

Si prefieres no incrustarla, pon un enlace que la abra en otra pestaña. No necesita `allow`:

```html
<a href="https://nora.example.com/videoasistencia/" target="_blank" rel="noopener">Hablar por video</a>
```

### Apariencia

Usa el logotipo y los colores de la [marca](/settings/branding) de tu Nora. Tu página no puede cambiar su diseño ni recibe avisos de lo que pasa en la videollamada: para eso está la [librería](#usar-la-libreria-en-tu-pagina).

## Si algo falla

| Qué pasa | Qué revisar |
| --- | --- |
| No pide la cámara o dice que la permitas | El permiso se negó antes. Si insertaste la página, revisa que tenga `allow="camera; microphone; autoplay"` |
| «Abre Videoasistencia por HTTPS…» | Tu página se abrió por HTTP |
| Vuelve a pedir la credencial | El navegador está en modo incógnito o borra los datos al cerrar |
| No se oye al asesor | Pulsa **Activar sonido** |

Los demás mensajes están en [Videoasistencia](/inbound/video#si-algo-falla).
