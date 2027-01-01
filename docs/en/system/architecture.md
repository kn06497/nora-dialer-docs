# Architecture

A summary of the components, for those who evaluate or manage the platform.

```text
 Agents and supervisors            Customers
    (browser, HTTPS)           (phone, WhatsApp)
          │                             │
          ▼                             ▼
 ┌──────────────────┐        ┌────────────────────┐
 │  Web server      │◄──────►│  Voice server      │
 │  panel, console  │        │  Asterisk, dialer  │
 │  and reports     │        │  and assistant     │
 └────────┬─────────┘        └────────────────────┘
          ▼
 ┌──────────────────┐
 │  Database        │
 └──────────────────┘
```

| Component | What it does |
| --- | --- |
| Panel and console | Web application. Nothing is installed on users' computers. |
| Telephony | Asterisk and VICIdial place and receive calls. |
| Web phone | Agents talk from the browser, with encrypted audio. |
| Real time | Sends changes instantly to open screens. |
| Virtual assistant | Runs the published flows on each voice server. |
| Digital channels | Connects to WhatsApp providers. |
| Conversation analysis | Transcribes on your servers, without sending audio to third parties. |
| Database | MariaDB with customers, calls and configuration. |

## Ways to install it

- **One server:** everything together. Suitable for starting out and for small teams.
- **Cluster:** web and database on one side, voice on the other. Recommended as the number of simultaneous calls grows.

## Optional external services

They are used only if you set them up: WhatsApp (Meta or 360dialog), Azure Speech for synthesized voice, an AI provider for the assistant and a storage (NAS, network folder or S3) for the recordings.
