# Campaign transfers

It defines which teams and numbers the agent can pass calls to.

![Allowed transfer destinations](/img/en/camp_transfer.webp)

| Field | What it does |
| --- | --- |
| **Allow transfers** | When off, the agent cannot pass calls to other teams. |
| **Allowed destinations** | [Inbound teams](/en/inbound/teams) they can transfer to. |
| **Default destination** | The one selected when the transfer opens. |

## Presets

They keep an external number with a name, so the agent does not type it.

![Two destinations saved with a name](/img/en/camp_s_preajustes.webp)

| Field | What it does |
| --- | --- |
| **Preset name** | What the agent sees, for example "Warehouse". |
| **Number** | Where it calls. |
| **DTMF tones** | Keys pressed when it connects, if the destination has a menu. A comma is a pause: `1,2`. |
| **Hide number** | The agent sees the name, not the number. |

The agent finds them in [Transferring a call](/en/agent/transfers).

## Advanced options

![Conference numbers and three-way call](/img/en/camp_s_transfer.webp)

| Field | What it does |
| --- | --- |
| **Conference numbers 1 to 5** | Quick destinations for transferring or three-way calls. Presets do the same and show a name. |
| **Three-way dial prefix** | Line used for the call to the third party. Empty = the campaign's trunk. |

::: tip Options that change nothing today
**Three-way caller ID**, **Log three-way hangup**, **Three-way hangup seconds**, **Hangup action**, **Stop three-way recording** and **Record after agent hangs up on transfer** come from earlier versions and the current agent screen does not use them. Leave them as they are.
:::
