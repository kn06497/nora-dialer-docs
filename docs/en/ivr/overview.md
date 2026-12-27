# Virtual assistant

It handles calls without an agent: it greets, offers options, queries your systems, holds a conversation with artificial intelligence and passes the call to the right team. The application also calls it an **IVR flow**.

**How to get there:** **Virtual assistant**.

![Assistant list with version and calls](/img/en/ivr_lista.webp)

## Creating one

1. Select **New flow**, enter a name and description, and select **Create and open editor**.
2. Add and connect the steps. [How to use the editor](/en/ivr/editor)
3. [Validate, simulate and publish](/en/ivr/test-publish).
4. Connect it to your calls.

## Connecting it to calls

| For | Where |
| --- | --- |
| Inbound calls | In [Contact numbers](/en/inbound/numbers), with the **Virtual assistant** route. |
| Outbound calls without agents | In an [automatic campaign](/en/campaigns/dialing#automatic-campaign). |

::: tip No one is left unattended
Choose a **fallback queue** in the first step. If something fails during the flow, the call goes to that team.
:::

## General settings

At the end of the list there are three sections for administrators:

- **Allowed internal hosts**: services in your network that flows can query.
- **Text to speech**: Azure Speech account, default voice and speed.
- **AI agent**: general account for each AI provider and recognition language.
