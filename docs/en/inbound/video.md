# Video assistance

Serve your customers by **video call**. The customer presses a button on a tablet, a screen in your store or a web page, or opens a link on a phone; the call enters a queue and the agent answers it in the usual console, with both of them on camera.

**How to get there:** **Inbound service › Video assistance**.

![Video call as the customer sees it](/img/en/video-cliente-llamada.webp)

_The people in the screenshots are illustrations._

::: info Optional module
It is installed separately, because video needs its own server. Until then, the screen says "The video module is not installed yet". See [what it needs](#what-it-needs).
:::

## How the customer gets in

| Way | Example | Guide |
| --- | --- | --- |
| **A device at your premises** | A tablet in the store with Nora's page | [Prepare the device](#_3-prepare-the-device) |
| **A kiosk or page with your design** | A totem in your office that asks for details first | [Video call on your website](/en/api/video-widget) |
| **A link made by a person** | The agent or the supervisor sends an address and the customer opens it on a phone | [Create a link](#creating-a-link-for-a-customer) |
| **A link made by your system** | Your WhatsApp bot sends the address | [Links through the API](/en/api/video-links) |

## How it works

1. The customer opens the Video assistance page, agrees to be recorded and presses **Start video call**.
2. The call enters the **queue** you chose and waits for a free agent, like any inbound call.
3. The agent receives the call and the video opens. Both cameras turn on when they connect.
4. When either of them finishes, everything closes and the recording stays in the panel.

## Setting it up

Only an administrator can do these steps.

### 1. Enable the campaign

![Video assistance screen](/img/en/video-panel.webp)

In **Video-enabled campaigns**:

| Field | What it is for |
| --- | --- |
| **Campaign** | The campaign of the agents who will answer. Only those that accept inbound calls are listed |
| **Queue** | The [inbound team](/en/inbound/teams) that receives these video calls |
| **Recording retention** _(advanced option)_ | How many days each video is kept, from 1 to 3650. It is then deleted automatically |
| **Enable video** | Turns video on for that campaign |

::: warning Agents must sign in again
Video is added to the console at sign-in. Anyone already connected has to sign out and enter the campaign again.
:::

::: tip Use a campaign and a queue only for video
Regular calls do not mix with video calls, and reports stay separate.
:::

### 2. Register each device

Each tablet, screen or page needs its own **access**. In **Register access**, fill in:

| Field | What it is for |
| --- | --- |
| **Name** | To recognize the device in the list: "Checkout tablet 2" |
| **Store** | The location. The agent sees it during the video call |
| **Access campaign** | The campaign its video calls go to |

Press **Create access** and its **credential** appears:

![Access credential](/img/en/video-acceso.webp)

::: danger Copy it right away
It is shown only once. If you lose it, create another one with **New credential**.
:::

### 3. Prepare the device

1. On the device, open `https://nora.example.com/videoasistencia/`, with your Nora's address.
2. Paste the credential and press **Save**. The browser remembers it.
3. Run a test and allow the camera and microphone when the browser asks.

![Entering the credential](/img/en/video-credencial.webp)

In a store, keep the browser in full screen, with screen sleep turned off and the camera permission saved.

Would you rather have a kiosk with your brand? [Download the plugin](/en/api/video-widget#downloading-the-plugin).

## Creating a link for a customer

The customer opens the address on a phone or computer, with nothing to install, and enters the campaign's queue. Nora creates the link; you send it from wherever you already write to them: WhatsApp, email or SMS.

### From the agent's console

In the bottom bar, press **Video link**. If a customer is on screen, their name and phone are already filled in:

![The agent creates the link and copies it](/img/en/video-enlace-agente.webp)

Press **Create link** and the address is copied: paste it in your chat with the customer.

::: info The first free agent answers
The video call enters the campaign's queue, so another agent may answer it.
:::

The button is available if the campaign has video enabled.

### From the panel

In **Inbound service › Video assistance**, press **Create link**:

![Creating a link from the panel](/img/en/video-enlace-panel.webp)

| Field | What it is for |
| --- | --- |
| **Campaign** | Whose queue the video call enters |
| **Customer name** | The agent sees it next to the video |
| **Phone** _(optional)_ | With it, the call arrives with the customer's record |
| **Document** and **Reason** _(optional)_ | The agent sees them next to the video |
| **Valid for** | 1 hour, 24 hours or 7 days |

::: danger Copy it right away
It is shown only once. Anyone who has the address can use it: send it only to that customer.
:::

The link is good for **one session**. If nobody answered or the connection dropped, the customer can come back until it expires.

### Seeing and cancelling links

**Customer links** shows the latest 50, no matter who created them:

![List of customer links](/img/en/video-enlaces-lista.webp)

**Created by** shows the user or the system that asked for it. With **⋯ › Cancel link** it stops working and, if the customer is in a call, the call ends.

## What the customer sees

![Customer waiting for an advisor](/img/en/video-cliente-espera.webp)

- **I agree to audio and video recording of this interaction:** required to start.
- **While waiting,** customers see themselves, but their camera is not sent until an agent answers. Their voice is recorded from the moment they start waiting.
- **Finish:** ends the video call at any time.
- **Mute** and **Switch camera:** the second one appears if the device has more than one, like a phone.
- **Change credential:** only for whoever sets up the device.

The page is shown in Spanish or English, depending on the language chosen in that browser.

## What the agent sees

The call arrives like any other. The video opens by itself on top of the console:

![Video call in the agent's console](/img/en/video-agente.webp)

![The agent's video window](/img/en/video-agente-panel.webp)

- The title shows the **store** that is calling.
- The blue box has the **customer's details**, if they were typed on a kiosk or came with the link. If the customer typed them, it asks to confirm them.
- **Audio stays on the console's phone**: mute and volume work as usual.
- The corner buttons **enlarge** or **minimize** the window.
- **Finalizar atención** (finish) closes the video and also hangs up the call. The outcome is then saved as in any call.

This window and the supervisor's are in Spanish only for now.

::: warning The camera must turn on within 20 seconds
If the agent does not allow the camera, or has none, the video call is closed. Have agents test it before their first shift.
:::

A video call **cannot be transferred**: if another agent takes it, the video ends.

## Live supervision

In **Team performance › Live now**, open the agent's **⋯** menu and choose **Monitor video**:

![Supervising a video call](/img/en/video-supervisor.webp)

- Both cameras are shown. **Neither the customer nor the agent is notified**, and the supervisor does not appear in the recording.
- Sound starts off. Press **Sonido** (sound) to listen.
- Every viewing is logged.

It requires the same permission as [listening to calls](/en/supervisor/live).

## Accesses and sessions

![Registered accesses and latest sessions](/img/en/video-atenciones.webp)

In **Logged access**, each device's **⋯** menu offers:

| Action | What it does |
| --- | --- |
| **New credential** | Creates another credential. The previous one stops working |
| **Revoke** | Disables the device, for example if the tablet is lost |
| **Reactivate** | Enables it again, with a new credential |

All three close any video call that device has open.

**Latest 100 interactions** shows when each one started, where from (those from a link say "Link" and the customer's name), who answered, how long it lasted and how it ended. **View / download** opens the recording until its expiry date.

## Limits

- **One video call at a time per access.** For two tablets, create two accesses.
- **10 video calls at a time** overall, including those waiting in the queue.
- **1 hour** at most for each one.
- **Recording is mandatory.** If it fails, the session is closed.

## What it needs

Whoever installs Nora prepares this:

- To use [links](#creating-a-link-for-a-customer), a **customer page reachable from the Internet**.
- A **separate server for video**, with a public address and an HTTPS certificate. Each video call is recorded as it happens, which takes a good deal of processor: size it for how many there will be at once.
- **Storage** for the recordings, S3-compatible.
- A **camera** on each agent's computer.
- **HTTPS** on Nora. Without it, the browser does not give access to the camera.

## If something fails

| Message or problem | What to check |
| --- | --- |
| The panel says the video service is not available | The service is stopped or unreachable. Contact support |
| The customer is told no advisors are available | No agent is connected to that campaign and queue |
| The customer is told it is outside business hours | The queue's [schedule](/en/inbound/schedules) |
| The browser asks to allow the camera and microphone | Permission was denied. Change it in the padlock of the address bar |
| The advisor's camera did not connect in time | The agent did not allow the camera |
| The access is no longer authorized | It was revoked or has another credential. Paste the new one |
| The agent does not see the video or the **Video link** button | They entered the campaign before it was enabled. They need to sign in again |
