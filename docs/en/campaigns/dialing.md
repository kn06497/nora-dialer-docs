# Dialing: how calls go out

![Campaign type and dialing intensity](/img/en/camp_marcacion.webp)

## Choosing the campaign type

| Type | How it works | When to use it |
| --- | --- | --- |
| **Manual** | The agent decides each call. | Consultative sales or small teams. |
| **Progressive** | One call per available agent. | When you do not want to lose any answered call. |
| **Predictive** | Several calls per available agent, to make up for those not answered. | Large teams with large lists. |
| **Inbound** | It only receives calls. | Customer service. |
| **Automatic** | It dials and connects to a virtual assistant, without agents. | Reminders, notices and surveys. |

| Field | What it does |
| --- | --- |
| **Campaign type** | Manual: the agent dials. Progressive and Predictive: the system dials. Automatic: plays a message or runs a virtual assistant. |
| **Calls per available agent** | Simultaneous calls per available agent. 1 = progressive; above 1 = predictive. |
| **Maximum predictive dial level** | Maximum dial level used to compensate for voicemail and unanswered calls. _(advanced option)_ |
| **Dial timeout** | Seconds the phone rings before being marked unanswered. |
| **Answering machine detection** | Whether the system filters answering machines before passing a call to an agent. |
| **Count only available agents** | Calculates the dial level using available agents only. _(advanced option)_ |
| **Manual dialing list** | List used to save manually dialed numbers. |
| **Dial alternate numbers** | Allows agents to dial a lead's alternate phone number or alternate address. _(advanced option)_ |

::: tip Tuning predictive dialing
Raise the intensity gradually, for example from 1.5 to 2, and watch the abandonment rate in [Live now](/en/supervisor/live). If customers answer and there is no agent, lower it.
:::

## Trunk

| Field | What it does |
| --- | --- |
| **Outbound trunk** | Trunk used for outbound calls from this campaign. |

## Outbound numbers

| Field | What it does |
| --- | --- |
| **Fixed outbound caller ID** | Number shown to the customer when no number group is used. |

### Rotating several numbers

With **Rotate numbers**, the campaign spreads calls across several numbers. It helps show a local one and avoid overloading the same number.

![Numbers in the rotation with label, weight and limit](/img/en/camp_marcacion3.webp)

| Field | What it does |
| --- | --- |
| **Number in international format** | Number the customer will see. |
| **Label** | Name to recognize it, for example the city. |
| **Weight (1 to 10)** | With weighted rotation, a number with more weight is used more often. |
| **Daily limit** | Maximum calls per day with that number. |
| **Active** | Takes the number out of the rotation without deleting it. |

The modes are **Round-robin rotation**, **Weighted rotation**, **Random selection** and **Least used today**. At the end of the section, **Number usage** shows how many calls each one placed and what percentage was answered.

::: warning Caution
Use only numbers your provider has assigned to you. The carrier may reject others.
:::

## Automatic campaign

| Field | What it does |
| --- | --- |
| **Virtual assistant** | Virtual assistant (published IVR flow) that handles each answered call. Required. |
| **Detect voicemail** | Detects voicemail and prevents playing the message to it. |
| **Call server** | Server that originates automatic calls. |
| **Simultaneous calls** | Number of calls that can be active at once. _(advanced option)_ |

See [Virtual assistant](/en/ivr/overview).
