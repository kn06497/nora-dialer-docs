# Video call on your website

Show [Video assistance](/en/inbound/video) inside your own page, so customers can talk by video without leaving it.

![Video call inside a web page](/img/en/video-incrustado.webp)

_The people in the screenshot are illustrations._

## Choosing how to do it

| Way | When it suits | What has to be programmed |
| --- | --- | --- |
| [Embedding Nora's page](#embedding-nora-s-page) | You want it ready quickly | Nothing: paste a snippet |
| [Example kiosk](#kiosk-for-an-office) | A screen or tablet with your brand that asks for the customer's details | Little: edit one file |
| [Library](#using-the-library-in-your-page) | The video call is part of your own system, with your design | A developer does it |

::: warning All three are for your own devices
Each access allows **one video call at a time**, and its credential is stored in the browser. They suit tablets, kiosks or store computers. To serve many customers, each on their own phone, use [links](/en/api/video-links).
:::

## Downloading the plugin

In **Inbound service › Video assistance**, press **Download plugin**:

![Download plugin button](/img/en/video-panel.webp)

You get a `.zip` file that already has your Nora's address:

| Folder or file | What it is |
| --- | --- |
| `kiosco/` | The complete kiosk page. Change it as you like |
| `kiosco/config.js` | Name, logo, color, language and the details it asks for |
| `kiosco/nora-video-sdk.js` | The library that talks to Nora. The only thing you must not modify |
| `enlaces/` | Examples to [create links](/en/api/video-links#ready-made-examples) from your server |

::: tip After updating Nora
Download it again and replace only `nora-video-sdk.js`. Your changes are kept.
:::

## Kiosk for an office

The customer walks up, touches **Talk to an advisor**, types their details and agrees to be recorded:

![Kiosk start screen and customer details](/img/en/video-kiosco-1.webp)

They see themselves while waiting, and then talk to the advisor:

![Waiting and video call on the kiosk](/img/en/video-kiosco-2.webp)

The agent sees those details next to the video, with a reminder to confirm them, because the customer typed them.

### Getting it running

1. [Download the plugin](#downloading-the-plugin) and unzip it.
2. Edit `kiosco/config.js`.
3. Publish the `kiosco` folder on your site, over **HTTPS**.
4. Register an [access](/en/inbound/video#_2-register-each-device) for that device and copy its credential.
5. Open the page on the device, paste the credential and allow the camera and microphone.

To change the credential later, open the page with `#configurar` at the end of the address.

### What can be changed in `config.js`

| Option | What it does |
| --- | --- |
| `servidor` | Your Nora's address. Already filled in |
| `empresa`, `logo`, `color` | Your brand: name, logo and color. Without a logo, the name is shown |
| `idioma` | The starting language: `es` or `en`. The customer can change it |
| `titulo`, `texto` | The greeting on the first screen |
| `datos` | What is asked before calling. With `obligatorio` (required), `numerico` (digits) or `opciones` (a list) |
| `inactividad` | Seconds without a touch before going back to the start and clearing what was typed |

A field with a name other than `name`, `document`, `phone` or `reason` reaches the agent as an extra detail:

```js
{ campo: 'Branch', es: 'Sucursal', en: 'Branch', obligatorio: true },
```

The design is in `estilo.css` and the page in `index.html`: you can change them completely.

## Using the library in your page

```html
<div id="advisor"></div>
<div id="customer"></div>
<button id="call">Talk by video</button>

<script src="nora-video-sdk.js"></script>
<script>
  const video = new NoraVideo({
    server: 'https://nora.example.com',
    access: credential,            // the device's
    language: 'en',
    advisor: document.getElementById('advisor'),
    self: document.getElementById('customer'),
  })

  video.on('phase', ({ phase, text }) => console.log(phase, text))
  video.on('ended', ({ code, text, attended }) => console.log(text))

  document.getElementById('call').onclick = () => video.start({
    consent: true,                 // the customer agreed to be recorded
    customer: { name: 'María Torres', phone: '0991234567', reason: 'Loan', data: { Plan: 'Gold' } },
  }).catch((error) => alert(error.message))
</script>
```

`access` also takes the secret of a [link](/en/api/video-links), which is what follows the `#`. That way you can receive your customers on your own page. With a link, the agent sees the details you gave when creating it.

::: danger Do not write the credential in the code
Anyone could see it. Ask for it once on the device and store it in the browser, as the kiosk does.
:::

| Function | What it does |
| --- | --- |
| `info()` | Tells whether the access works, before calling |
| `start({ consent, customer })` | Starts the call. If it cannot, the error has `code` and `message` |
| `end()` | Hangs up |
| `mute(true)`, `mute(false)` | Mutes or unmutes the microphone |
| `cameras()`, `switchCamera()` | How many cameras there are, and changing to the other one |
| `sound()` | Turns sound on if the browser blocked it. Call it from a button |
| `destroy()` | Hangs up and releases everything when leaving the page |

| Event | When it arrives |
| --- | --- |
| `phase` | The stage changed: `WAITING`, `INCALL` and others. It has a `text` to show |
| `ended` | It is over. `attended` tells whether an agent answered |
| `advisor`, `camera` | The advisor's or the customer's picture appeared or went away |
| `sound` | The browser blocked sound: show a button that calls `sound()` |
| `trouble` | The connection is failing and is being retried |

## Embedding Nora's page

There is nothing to download: your own Nora serves it and it updates by itself.

1. The video module must be [installed](/en/inbound/video#what-it-needs) and the campaign [enabled](/en/inbound/video#_1-enable-the-campaign).
2. Register an [access](/en/inbound/video#_2-register-each-device) for each device and copy its credential.
3. Your page must be served over **HTTPS**.

Paste this where you want it to appear, with your Nora's address:

```html
<iframe
  src="https://nora.example.com/videoasistencia/"
  allow="camera; microphone; autoplay"
  title="Video call"
  style="width:100%;height:610px;border:0;border-radius:14px">
</iframe>
```

| Part | What it is for |
| --- | --- |
| `src` | Your Nora's Video assistance page |
| `allow` | Lets it use the camera, the microphone and sound. **It does not work without this** |
| `height` | 610 px shows all of it on a computer. On a phone, use about 1000 px |

### First time on each device

1. Open **your page**, not Nora's.
2. Paste the credential in the box and press **Save**.
3. Start a test video call and allow the camera and microphone.

::: tip The credential is stored per page
If you had already saved it by opening Nora directly, you need to enter it again inside your page: the browser keeps them apart.
:::

### Just a button

If you would rather not embed it, add a link that opens it in another tab. It does not need `allow`:

```html
<a href="https://nora.example.com/videoasistencia/" target="_blank" rel="noopener">Talk by video</a>
```

### Appearance

It uses the logo and colors of your Nora's [brand](/en/settings/branding). Your page cannot change its design and is not told what happens in the video call: the [library](#using-the-library-in-your-page) is for that.

## If something fails

| What happens | What to check |
| --- | --- |
| It does not ask for the camera, or says to allow it | Permission was denied before. If you embedded the page, check that it has `allow="camera; microphone; autoplay"` |
| It says to open Video assistance over HTTPS | Your page was opened over HTTP |
| It asks for the credential again | The browser is in private mode or clears its data on closing |
| The advisor cannot be heard | Press **Enable sound** |

Other messages are listed in [Video assistance](/en/inbound/video#if-something-fails).
