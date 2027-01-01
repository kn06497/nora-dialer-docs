# General: details, channel and schedule

![General tab of a campaign](/img/en/camp_general.webp)

## Campaign details

![Name, owner group and inbound calls](/img/en/camp_s_datos.webp)

| Field | What it does |
| --- | --- |
| **Campaign name** | The one supervisors and agents see, up to 40 characters. |
| **Description** | Optional. A note for whoever manages the campaign. |
| **User group** | Owner group: it defines which administrators can see and edit it. |
| **Active** | When off, it does not dial and nobody can sign in to it. |
| **Receive inbound calls** | The agents of this campaign also take incoming calls. |
| **Groups served** | Which [inbound teams](/en/inbound/teams) they take calls from. With none checked, nothing comes in. |
| **The agent chooses their inbound groups** | No: they take all the checked ones. Yes: they choose when signing in. |

::: warning Manual campaigns do not receive calls
If the type is **Manual**, agents do not receive inbound calls even if you turn this on. Use **Inbound**, **Progressive** or **Predictive**.
:::

## Channel

It defines whether the team handles calls, WhatsApp or both.

![Voice and chat channel with mixed distribution](/img/en/camp_s_canal.webp)

| Field | What it does |
| --- | --- |
| **Channel** | **Voice**, **Chat** or **Voice and chat**. The other fields appear when chat is included. |
| **Digital account** | WhatsApp number the campaign handles. It is created in [Accounts](/en/whatsapp/accounts). |
| **Simultaneous chats per agent** | How many conversations each one handles at once, from 1 to 10. |
| **Chat distribution** | How each conversation reaches an agent. See below. |
| **Minutes in the pool before assigning it** | Only with mixed distribution: how long it waits for somebody to take it. |
| **Minutes without an answer before reassigning it** | If the agent does not reply in that time and another one is available, the chat goes back to the queue. 0 = never. |
| **Receive voice calls with open chats** | No: while they have chats, no calls come in. |
| **List for new contacts** | List of this campaign where first-time contacts are saved. It is required to activate the campaign. |
| **Minutes until inactivity closure** | With no messages for that long, the chat is closed. Initial: 60. |
| **Minutes until waiting notice** | How long the customer waits in the queue before getting a notice. Initial: 5. |
| **After-hours message** | Sent to whoever writes while the campaign is closed. Their chat stays in the queue until opening time. |

### How chats are distributed

| Option | What happens | When it fits |
| --- | --- | --- |
| **Automatic** | The system assigns each chat to an available agent. | You want quick replies and an even load. |
| **Pool** | Agents see who is waiting and take the one they will handle. | The team knows its customers. |
| **Mixed** | It starts in the pool and, if nobody takes it, it is assigned. | You want both without anyone left waiting. |

::: tip Campaign type and chat
With **Chat**, the campaign becomes **Manual** because it does not dial by itself. With **Voice and chat**, **Automatic** cannot be used.
:::

## Schedule

**Calling schedule** is the time range in which calls are allowed, **by the customer's time** and not yours. Outside it their numbers wait. It also defines when the off-hours message is sent on WhatsApp.

Schedules are created in [Calling schedules](/en/inbound/schedules).

## Block lists

![Lists of numbers that are not called](/img/en/camp_s_bloqueo.webp)

| Field | What it does |
| --- | --- |
| **Use global blocklist** | Does not call the numbers on the company-wide list. |
| **Use this campaign's blocklist** | Does not call those who asked not to get calls from this campaign. |
| **Other campaign's blocklist** | Also respects another campaign's list. _(advanced option)_ |

In the first two, **AREACODE** also blocks whole prefixes; it is meant for United States numbering. Elsewhere use **Yes**.

::: warning They start off
When you create a campaign the block lists are set to **No**. Turn them on if you record those who asked not to be called. See [Do not call list](/en/settings/do-not-call).
:::
