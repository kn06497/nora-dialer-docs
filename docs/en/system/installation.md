# Requirements and installation

Installation is carried out by the Nora team or an authorized integrator. This page summarizes what you need to prepare.

## Server

- ViciBox 12 or 13, installed and working, on a physical or virtual server.
- Processor, memory and disk according to your agents, dialing and transcription. Ask your integrator for sizing.
- Space for recordings and a destination for their backup.

## Network

- A domain name for the panel, and another for voice if you use a cluster.
- A valid TLS certificate. It can be your own or from Let's Encrypt, with automatic renewal.
- Internet access during installation.
- A SIP trunk from your phone provider.

::: warning Security
Expose to the Internet only what users and your phone provider need. The database and internal services must be reachable only between the servers.
:::

## WhatsApp calls

Only if you are going to use [WhatsApp calls](/en/whatsapp/calls):

- The PBX must accept TCP 5061 (signaling) and UDP 10000-20000 (audio) from the Internet, and be able to go out through TCP 5061.
- Its domain needs a public certificate, such as those from Let's Encrypt. A self-signed one does not work.
- If it is behind a router or firewall, the installer needs its public IP. Without it the call connects, but there is no audio.

Limit TCP 5061 to Meta's networks if your firewall allows it.

## Workstations

| Item | Recommendation |
| --- | --- |
| Browser | Up-to-date Chrome, Edge or Firefox. |
| Audio | Headset with microphone, preferably USB. |
| Network | Stable connection, better wired than Wi-Fi. |

## What the process is like

1. The domain, certificate and installation type are confirmed.
2. A single installer prepares the database, web, telephony and services.
3. When it finishes, it checks each component and reports anything that fails.
4. The [license](/en/settings/license) is installed and the first administrator is created.
5. An outbound call, an inbound call and recording are tested.

Updates use the same installer and keep the configuration. Make a backup first.
