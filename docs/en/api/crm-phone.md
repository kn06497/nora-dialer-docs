# Phone inside your CRM

A small Nora phone that you place in your CRM. The agent presses **Call** on the customer's record, talks and saves the outcome **without leaving the CRM**.

![Nora phone inside a CRM](/img/en/crm-telefono.webp)

_The CRM in the screenshots is made up. The phone is the bar at the top right._

Two parts work together:

- **The phone**, embedded in the page. It carries the audio and shows the state.
- **The [agent API](/en/api/agent)**, which your CRM's server uses to give the orders: dial, hang up and save the outcome.

It is for **manual dialing**. While using the CRM's phone, the agent is paused and receives no automatic or inbound calls.

## What it shows

![Phone states](/img/en/crm-estados.webp)

| State | What it means | Name for your program |
| --- | --- | --- |
| Gray · Connecting | It is opening the session | `LOGIN` |
| Green · Available | Ready to call | `PAUSED` |
| Orange · number | Dialing | `DIALING` |
| Red · number and time | On a call | `INCALL` |
| Purple · Outcome pending | The call ended and its outcome is still to be saved | `DISPO_PENDING` |
| Gray · Signed out | There is no session | `OFFLINE` |

The red button **hangs up**. The one with the arrows opens the [full console](#showing-the-full-console).

## Where to get it

**There is nothing to download or install in your CRM.** The phone is served by your own Nora and shown with the code on this page. You only need a **key**: the administrator creates it on the Nora server with [`client-create`](/en/api/overview) and gives it to whoever develops the CRM.

The phone's address is not fixed: Nora provides a new one each time the agent signs in.

## Before you start

| Where | What it needs |
| --- | --- |
| **Your CRM** | To be served over **HTTPS** and have a server that can call the API |
| **Nora** | A key for your CRM, created with [`client-create`](/en/api/overview) and your CRM's **exact address**, for example `https://crm.example.com` |
| **The agent** | An active user with **Manual call** allowed, an assigned phone and access to the campaign |

::: warning The address must match
Only that address can show the phone. If your CRM is also opened with another name or port, the browser blocks it.
:::

## Step by step

### 1. Your server signs in

When the agent enters the CRM, your server calls `login` and receives two things: the **token**, which stays on your server, and `embed_url`, which is sent to the page.

```bash
curl -s -X POST https://nora.example.com/api/v1/agent/login \
  -H "X-Nora-Client: $KEY" -H 'Content-Type: application/json' \
  -d '{"user":"1001","pass":"…","campaign":"SALES"}'
```

::: danger The key and the token never go in the page
Whoever has them can call on the agent's behalf. The browser only receives `embed_url`, which works **once** and expires in **60 seconds**.
:::

### 2. The page shows the phone

```html
<iframe id="nora" allow="microphone; autoplay" title="Phone"
        style="width:280px;height:40px;border:0"></iframe>

<script>
  // "/nora/…" are addresses on your server, which calls Nora's API.
  const ask = (what, data) => fetch('/nora/' + what, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data || {}),
  }).then((answer) => answer.json())

  ask('login').then(({ embed_url }) => {
    document.getElementById('nora').src = embed_url
  })
</script>
```

The first time, the browser asks for permission to use the microphone.

### 3. The Call button

```html
<button id="call" disabled>Call</button>

<script>
  document.getElementById('call').onclick = () => ask('dial', {
    phone_number: '0991234567',
    phone_code: '593',
    crm_ref: 'CLI-42',
  })
</script>
```

Your server passes that data to `POST /api/v1/agent/dial`. The phone dials within one or two seconds.

| Field | What it is for |
| --- | --- |
| `phone_number` | The number, as an agent would dial it |
| `phone_code` | The country code. If missing, `1` is used |
| `crm_ref` | The customer's number in your CRM. Nora stores it, so you can match the reports |

Nora looks for the phone number in the campaign's lists. If it is not there, it creates the customer in the manual dialing list.

### 4. Following the call

The phone tells your page whenever something changes:

```html
<script>
  window.addEventListener('message', (event) => {
    if (event.origin !== 'https://nora.example.com') return
    if (!event.data || event.data.source !== 'nora-agent') return

    const { state, phone_number, lead_id } = event.data
    document.getElementById('call').disabled = state !== 'PAUSED'
    if (state === 'DISPO_PENDING') showOutcomes()
  })
</script>
```

Always check `origin`, so messages from another page are ignored. Your server can read the same with `GET /api/v1/agent/status`.

### 5. Saving the outcome

```bash
curl -s -X POST https://nora.example.com/api/v1/agent/disposition \
  -H "X-Nora-Client: $KEY" -H "Authorization: Bearer $T" -H 'Content-Type: application/json' \
  -d '{"status":"SALE"}'
```

`status` is one of the campaign's [call outcomes](/en/settings/outcomes). Until it is saved, **the agent cannot place another call**.

To schedule a callback, add the date:

```json
{ "status": "CALLBK", "callback_at": "2027-01-15 10:00:00", "comments": "Prefers mornings" }
```

## Showing the full console

The arrows button replaces the bar with the agent's console, with the customer's record, transfers and outcomes:

![Full console inside the CRM](/img/en/crm-consola.webp)

The frame does not resize by itself: add a button to your CRM that enlarges it, for example to the whole screen. The same button, at the bottom left, goes back to the bar.

It helps when something is needed that the CRM does not offer, such as transferring the call or filling in a form the campaign requires.

## Recommendations

- **Keep it visible at all times.** With `display:none` the browser slows it down and orders arrive late or not at all.
- **Place it in a part that does not reload**, such as the header of a single-page application. If it reloads in the middle of a call, the call is cut off and left without an outcome.
- **After a reload**, ask for a new address with `login` or `embed`. If the answer is `session_active`, the previous session has not closed yet: wait up to 75 seconds and try again.
- **If the agent already has Nora open** in another tab, `login` answers `session: existing`. Do not show the phone: orders are carried out in that tab.
- **When leaving the CRM**, call `logout`.

## If something fails

| What happens | What to check |
| --- | --- |
| The frame is empty or blocked | The CRM's address is not the one registered with `client-create` |
| It says the widget code is not valid or was already used | `embed_url` expired or was used twice. Ask for another one |
| It says "Turn on audio" | `allow="microphone; autoplay"` is missing, or the browser is waiting for a click. Open the full console and turn it on |
| `agent_offline` when dialing | The phone is not open in the page |
| `agent_busy` when dialing | There is a call in progress or an outcome still to be saved |
| It stays on "Outcome pending" after saving | The campaign requires a form. Open the full console and fill it in |
| `last_dial` says `not_executed` | The phone did not take the order within 15 seconds and it was discarded. Dial again |

The full list of errors is in the [agent API](/en/api/agent).
