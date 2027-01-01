# Dialing: how calls go out

![Dialing tab of a campaign](/img/en/camp_marcacion.webp)

## Choosing the campaign type

| Type | How it works | When to use it |
| --- | --- | --- |
| **Manual** | The agent decides each call. | Consultative sales or small teams. |
| **Progressive** | It always places the same number of calls per available agent. At 1, every call has an agent waiting. | Valuable lists: you do not want anyone to answer and find no agent. |
| **Predictive** | It starts at the number you set and adjusts it by itself, up to a maximum, depending on how many answer. | Large teams with large lists. |
| **Inbound** | It takes calls. The agent can also dial by hand. | Customer service. |
| **Automatic** | It dials and connects to a virtual assistant, without agents. | Reminders, notices and surveys. |

### Progressive

![Progressive campaign with one call per agent](/img/en/camp_s_progresiva.webp)

### Predictive

![Predictive campaign with its advanced options](/img/en/camp_s_predictiva.webp)

## Dialing options

| Field | What it does |
| --- | --- |
| **Campaign type** | One of the five above. |
| **Calls per available agent** | How many are placed for each available agent. With 1.5 and 10 available agents, 15 go out. Not used in **Manual**. |
| **Dial timeout** | Seconds it rings before counting as unanswered, from 1 to 120. Between 25 and 35 usually avoids reaching voicemail. |
| **Answering machine detection** | When on, voicemails are discarded and do not reach the agent. It is tuned in [Answering machine detection](/en/settings/amd). |
| **Manual dialing list** | Code of the list where numbers dialed by hand are saved. Use one of this campaign to find them later. |
| **Maximum predictive dial level** | Maximum calls per agent predictive dialing can reach. _(advanced option)_ |
| **Count only available agents** | Yes: it counts only those who are available. No: it also counts those on a call, and more calls go out. _(advanced option)_ |
| **Dial alternate numbers** | With **Yes**, in the preview the agent can call the customer's alternate phone. _(advanced option)_ |

::: tip Tuning predictive dialing
Start at 1.5 with a maximum of 2 and watch the abandonment in [Live now](/en/supervisor/live). If customers answer and there is no agent, lower the maximum. If agents wait a long time between calls, raise it by 0.5 at a time.
:::

::: warning More intensity is not always more sales
Every answered call without an agent is an annoyed customer and is saved as having no agent available. With fewer than 5 agents use progressive.
:::

## Outbound trunk

![Trunk used for outbound calls](/img/en/camp_s_troncal.webp)

It is the line the campaign's calls go out through, both automatic and manual. Without a trunk no calls can be made. How many calls at once and per second it allows is set in [Phone lines](/en/settings/phone-lines), and applies to all the campaigns that share it.

## Outbound numbers

**Fixed outbound caller ID** is the one the customer will see. With rotation off, it is always used.

### Rotating several numbers

With **Rotate numbers**, the campaign spreads calls across several. It helps show a local one and avoid overloading the same number.

![Rotation by weight with two numbers](/img/en/camp_s_numeros.webp)

| Mode | How it chooses |
| --- | --- |
| **Round-robin rotation** | One after another, in order. |
| **Weighted rotation** | More often those with more weight. |
| **Random selection** | At random. |
| **Least used today** | The one with the fewest calls that day. |

| Field | What it does |
| --- | --- |
| **Number in international format** | With country code and no signs, for example `593400000001`. |
| **Label** | A name to recognise it, for example the city. |
| **Weight (1 to 10)** | It only counts in rotation by weight. One with 8 is used more than one with 5. |
| **Daily limit** | Maximum calls per day with that number. Empty = no limit. |
| **Active** | Takes it out of the rotation without deleting it. |

### Knowing if a number is wearing out

**Number usage** shows how many calls each one made and how many were answered, today, in 7 or in 30 days. If one drops far below the others, customers may be seeing it as unwanted: turn it off for a few days.

![Calls and answered percentage of each number](/img/en/camp_s_uso.webp)

::: warning Only your own numbers
Use those your provider assigned to you. The operator can reject the rest.
:::

## Automatic campaign

It calls and connects to a virtual assistant. It does not use agents.

![Virtual assistant and voicemail detection](/img/en/camp_s_automatica.webp)

| Field | What it does |
| --- | --- |
| **Virtual assistant** | Flow that handles each answered call. It must be active and published. |
| **Detect voicemail** | Avoids playing the message to voicemails. |
| **Call server** | Where calls are placed from. If there is only one, choose it. |
| **Simultaneous calls** | How many can be active at once, from 1 to 255. Do not set more than the trunk allows. _(advanced option)_ |

To change the simultaneous calls, disable the campaign first. It also cannot be turned into an automatic one while agents are connected.
