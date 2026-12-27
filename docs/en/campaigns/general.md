# General: details, channel and schedule

![A campaign's General tab](/img/en/camp_general.webp)

## Campaign details

| Field | What it does |
| --- | --- |
| **Campaign name** | Name shown to supervisors and agents. |
| **Description** | Optional note for campaign administrators. |
| **User group** | Owner group defining who can view and edit the campaign. |
| **Active** | An inactive campaign does not dial or accept agents. |
| **Receive inbound calls** | The campaign also receives inbound calls. |
| **Groups served** | Inbound groups whose calls are handled by this campaign. |
| **The agent chooses their inbound groups** | No: every agent answers all the groups of the campaign without choosing. Yes: they choose when signing in. The change applies to agents who sign in afterwards. |

## Channel

It defines whether the team handles calls, WhatsApp or both.

![Inbound calls and campaign channel](/img/en/camp_general2.webp)

| Field | What it does |
| --- | --- |
| **Channel** | Choose whether the agent handles calls, digital conversations or both. |
| **Digital account** | WhatsApp number this campaign serves. Create it under Digital channels. |
| **Simultaneous chats per agent** | How many conversations each agent handles at once, from 1 to 10. |
| **Receive voice calls with open chats** | Whether the agent keeps receiving calls while chats are open. |
| **List for new contacts** | New contacts are saved in a list belonging to this campaign. |
| **Minutes until inactivity closure** | Idle time after which the chat closes. The initial value is 60. |
| **Minutes until waiting notice** | Time in the queue before the customer is notified. The initial value is 5. |
| **After-hours message** | The customer receives this message and remains queued until opening time. |

To use WhatsApp, you first need an [account](/en/whatsapp/accounts).

## Schedule

| Field | What it does |
| --- | --- |
| **Calling schedule** | Allowed calling hours in the customer's local time. |

Schedules are created in [Calling schedules](/en/inbound/schedules).

## Block lists

| Field | What it does |
| --- | --- |
| **Use global blocklist** | Honors the global blocked-number list. |
| **Use this campaign's blocklist** | Honors this campaign's blocklist. |
| **Other campaign's blocklist** | Also uses another campaign's blocklist. _(advanced option)_ |

::: warning Caution
When you create a campaign, block lists are off. Turn them on if your company records people who asked not to be called. See [Do not call list](/en/settings/do-not-call).
:::
