# Advanced settings

General dialing, audio and access options. They affect the whole system.

**How to get there:** **Settings › Advanced settings**.

![System dialing and audio settings](/img/en/avanzados.webp)

::: warning Change one thing at a time
The initial values suit most cases. Write down the previous one and test with a call.
:::

## Dialing

| Field | What it does |
| --- | --- |
| **Manual dialing filter** | Hyphen-separated rules that clean numbers before dialing: DO (digits only), DPO (digits and +), DLO (digits and letters), DLPO (digits, letters and +), L1 and L0 (remove leading 1 or 0), R10 (last 10 digits). Example: DO-L0. Empty = disabled. |
| **Three-way dialing filter** | The same rules apply to numbers dialed by agents for transfers or three-way calls. |
| **Strip number prefix** | Text removed from the start of manually dialed numbers (for example 593 or 0). Leave empty to keep the prefix. |
| **Dial failure message** | The custom message is configured in FAILED_DIAL_MESSAGE_OVERRIDE. Without it, agents see the original dial failure message. |
| **Allow hiding the hangup button** | Enables the per-campaign option below. When disabled, no campaign hides the button. |

## Browser alerts

| Field | What it does |
| --- | --- |
| **Incoming call sound** | Plays the campaign or inbound group sound when a call arrives. |
| **Sound when screen is hidden** | Repeats while the agent has the Nora screen hidden or in another window. |
| **Interval in seconds** | 0 = disabled. When enabled, minimum 5 seconds. |
| **Volume (%)** | Adjust the value to your operation. |
| **Agent notifications** | Displays notices and confetti scheduled by supervisors for agents. |

## Call logs

| Field | What it does |
| --- | --- |
| **Log unanswered automatic calls** | Stores unanswered automatic dialer calls in a separate table. |
| **Log inbound calls by number and agent** | Stores the inbound number, group and agent for each inbound call in a separate table. |
| **Enhanced network error call logging** | Level 3 changes the contact's resulting status. Review your reports before using it. |

## System access

| Field | What it does |
| --- | --- |
| **Agent limit per campaign** | Enables the per-campaign limit below. |
| **End previous sessions at sign-in** | When an agent signs in, disconnect anyone still connected to the same conference. |
| **Minimum password length** | Applies when creating and changing passwords in the panel. Minimum 4 characters. |
| **Two-factor authentication: validity hours** | 0 = disabled. The agent confirms a code and is not asked again for the specified hours. |
| **Two-factor authentication: container** | Configuration container with email, call and SMS methods. Saving is rejected if enabled without a valid container because users would be unable to sign in. |

## Per campaign

At the end you choose a campaign and adjust these options only for it:

| Field | What it does |
| --- | --- |
| **Hide hangup button** | Requires the global permission above. |
| **On hangup, send call to** | None: hang up normally · A recorded message · An extension · An inbound group · A call menu |
| **Destination** | Message name, extension number, group ID or menu ID, depending on the selected destination. |
| **Post-call survey takes precedence** | Yes (survey first) · No (use destination) |
| **Incoming call sound** | Adjust the value to your operation. |
| **Volume (%)** | Adjust the value to your operation. |
| **Maximum connected agents** | 0 = unlimited. Requires the global permission above. |
