# Agents: screen, CRM and recording

![Agents tab of a campaign](/img/en/camp_agentes.webp)

## Form and CRM

![Required form and CRM link](/img/en/camp_s_formulario.webp)

| Field | What it does |
| --- | --- |
| **Data collection form** | [Form](/en/campaigns/forms) the agent fills in during the call. Only published ones appear. |
| **Require form** | The call cannot be closed without completing it. |
| **When to open CRM** | **Manual**: with a button. **Automatic**: it opens when the call connects. |
| **Where to open CRM** | Inside the agent screen or in a new tab. |
| **CRM URL** | Link to your system. It must start with `http://` or `https://`. |
| **CRM URL 2** | A second, optional link. |

### Sending customer data to the CRM

Select a piece of data below the address and it is inserted at the cursor. When it opens, Nora replaces it with the customer's. This link:

```
https://crm.ejemplo.com/ficha?id=--A--lead_id--B--&tel=--A--phone_number--B--
```

opens like this:

```
https://crm.ejemplo.com/ficha?id=10452&tel=0991234567
```

The name of a custom field of the list also works, for example `--A--cedula--B--`.

::: tip The CRM does not show inside the screen
Some systems do not allow being shown inside another. Choose **In a new tab**.
:::

## Agent screen

![Options of the agent screen](/img/en/camp_s_pantalla.webp)

| Field | What it does |
| --- | --- |
| **Schedule callbacks** | The agent can schedule a callback. Their user must allow it too. |
| **Assign next call** | Which available agent gets it. See below. |
| **Music on hold** | What the customer hears on hold. Upload it in [Audio files](/en/settings/audio). |
| **Alert sound** | It plays when a call or a chat comes in. _(advanced option)_ |
| **Alert volume** | From 0 to 100. _(advanced option)_ |
| **Search leads** | **Enabled** shows the customer search; **Disabled** hides it. _(advanced option)_ |
| **Prevent editing customer** | They see the data, but their changes are not saved. _(advanced option)_ |
| **Prevent editing phone number** | **Yes**: they cannot change it. **HIDE**: it is also hidden in their lists. _(advanced option)_ |
| **Soundboard** | Audio clips they can play to the customer with a button. _(advanced option)_ |
| **Maximum inbound calls** | How many each agent can receive **per day**. Once reached, they stop receiving. 0 = no limit. _(advanced option)_ |
| **Maximum connected agents** | How many can be in the campaign at once. 0 = no limit. _(advanced option)_ |
| **Hide hangup button** | The agent cannot end the call; the customer hangs up. _(advanced option)_ |
| **Dead call limit (seconds)** | The current agent screen does not use it. Leave it at 0. _(advanced option)_ |

::: tip Two options that are enabled separately
**Maximum connected agents** and **Hide hangup button** only work if they are first turned on for the whole system in [Advanced settings](/en/settings/advanced).
:::

### Who gets the next call

| Option | It goes to |
| --- | --- |
| **Longest wait** | Whoever has waited the longest. It is the most even. |
| **Fewest calls** | Whoever has received the fewest. |
| **Oldest call start** | The one whose last call started earliest. |
| **Oldest call finish** | The one whose last call ended earliest. |
| **User level** | The one with the highest level. |
| **Campaign rank** | The one with the highest priority in the campaign. |
| **Grade and random** | At random, with better odds for the best graded. |
| **Random** | Anyone. |

Those that also mention the wait break ties by who has been available the longest.

## Recording

![Which calls are recorded](/img/en/camp_s_grabacion.webp)

| Option | What is recorded |
| --- | --- |
| **All calls, agent cannot stop recording** | Everything. It is the initial one and the one recommended for auditing. |
| **All calls, agent can stop recording** | Everything except what the agent stops. |
| **On demand (started by agent)** | Only what the agent decides. |
| **Never** | Nothing. |

**Mute recording button** lets the agent silence a stretch, for example while the customer reads out a card, without stopping the recording. It appears if it is enabled for the whole system. _(advanced option)_

When the recording is stereo, the agent is on the left and the customer on the right. That way the [transcript](/en/supervisor/recordings) tells who is speaking. A different permission on the user takes priority over the campaign's.

::: warning Say that you record
In many countries you must inform the customer. Add the notice to the script or the welcome message.
:::
