# Video call on your website

Show [Video assistance](/en/inbound/video) inside your own page, so customers can talk by video without leaving it.

![Video call inside a web page](/img/en/video-incrustado.webp)

_The people in the screenshot are illustrations._

::: warning Meant for your own devices
Each access allows **one video call at a time**, and its credential is stored in the browser. It suits the website you show on your tablets, kiosks or store computers. It does not suit a public website with many visitors: each one would have to enter a credential.
:::

## Where to get it

**There is nothing to download or install on your page.** The component comes with the video module and is served by your own Nora. You only need two things:

| What | Where it is |
| --- | --- |
| **The address** | In **Inbound service › Video assistance**, the **Open video assistance plugin** link. It goes in the code below |
| **The credential** | On that same screen, when you [register an access](/en/inbound/video#_2-register-each-device) |

When Nora is updated, the component is updated too.

## Before you start

1. The video module must be [installed](/en/inbound/video#what-it-needs) and the campaign [enabled](/en/inbound/video#_1-enable-the-campaign).
2. Register an [access](/en/inbound/video#_2-register-each-device) for each device and copy its credential.
3. Your page must be served over **HTTPS**.

## Embedding it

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

## First time on each device

1. Open **your page**, not Nora's.
2. Paste the credential in the box and press **Save**.
3. Start a test video call and allow the camera and microphone.

::: tip The credential is stored per page
If you had already saved it by opening Nora directly, you need to enter it again inside your page: the browser keeps them apart.
:::

The credential cannot be sent in the address or written in the code. That is on purpose: anyone could see it.

## Just a button

If you would rather not embed it, add a link that opens it in another tab. It does not need `allow`:

```html
<a href="https://nora.example.com/videoasistencia/" target="_blank" rel="noopener">Talk by video</a>
```

## Appearance

It uses the logo and colors of your Nora's [brand](/en/settings/branding). Your page cannot change its design and is not told what happens in the video call.

## If something fails

| What happens | What to check |
| --- | --- |
| It does not ask for the camera, or says to allow it | `allow="camera; microphone; autoplay"` is missing, or permission was denied before |
| It says to open Video assistance over HTTPS | Your page was opened over HTTP |
| It asks for the credential again | The browser is in private mode or clears its data on closing |
| The advisor cannot be heard | Press **Enable sound** |

Other messages are listed in [Video assistance](/en/inbound/video#if-something-fails).
