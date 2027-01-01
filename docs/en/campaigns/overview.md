# Creating and managing campaigns

A campaign brings together everything that defines an operation: who is called, how, at what times, what the agent sees and what is recorded.

**How to get there:** **Campaigns › My campaigns**.

![Campaign list with type, channel and status](/img/en/campanas.webp)

For each campaign the list shows its type, its channel, how many calls it places per agent, how many customers are ready to be dialed and whether it is active.

## Before you start

Depending on what you are going to do, have this ready:

| For | You need |
| --- | --- |
| Calling | A [phone line](/en/settings/phone-lines) and a [customer list](/en/customers/lists). |
| Receiving calls | An [inbound team](/en/inbound/teams) and its [number](/en/inbound/numbers). |
| WhatsApp | A [connected account](/en/whatsapp/accounts) and a list for new contacts. |
| Calls without agents | A published [virtual assistant](/en/ivr/overview). |

## Creating a campaign

1. Select **New campaign**.
2. Type the **Campaign ID**: up to 8 letters or numbers. It cannot be changed later.
3. Type the name and choose the group that owns it.
4. In [Dialing](/en/campaigns/dialing), choose the campaign type and the trunk.
5. Select **Create campaign**.
6. Assign it at least one list from [Customer lists](/en/customers/lists).

![Form for creating a campaign](/img/en/camp_nueva.webp)

The rest comes with initial values: 60 seconds of ringing, every call recorded and 500 customers in the queue. Check two of them before calling: the [schedule](/en/campaigns/general#schedule) and the [block lists](/en/campaigns/general#block-lists), which are off.

## What to set up for your operation

| You want | Type | Main settings |
| --- | --- | --- |
| The agent to decide who to call | **Manual** | An assigned list and **Manual dialing list**. |
| To call without losing anyone who answers | **Progressive** | **Calls per available agent** at 1. |
| To call a large list with several agents | **Predictive** | Start at 1.5, maximum of 2 to 2.5 and 500 customers in the queue. |
| Only to take calls | **Inbound** | **Groups served**. |
| Only WhatsApp | **Manual** | **Channel** set to **Chat**, an account and a contact list. |
| Calls and WhatsApp with the same team | Any except **Automatic** | **Channel** set to **Voice and chat**. |
| Notices or surveys without agents | **Automatic** | **Virtual assistant** and **Simultaneous calls**. |

## The tabs

| Tab | What you define |
| --- | --- |
| [General](/en/campaigns/general) | Name, inbound calls, channel, schedule and block lists. |
| [Dialing](/en/campaigns/dialing) | Campaign type, trunk and the numbers the customer sees. |
| [Agents](/en/campaigns/agents) | Form, CRM, agent screen and recording. |
| [Results](/en/campaigns/results) | Outcomes, pauses, retries and customer order. |
| [Transfers](/en/campaigns/transfers) | Where the agent can pass calls. |
| [Data and actions](/en/campaigns/data-actions) | Campaign lists and one-off operations. |

Each tab is saved with its own **Save changes** button. The number next to the name shows how many changes are not saved; a red dot, that there is an error. **Advanced options** is closed: open it only if you need it.

::: tip Connected agents
Many settings of the agent screen are read when signing in. If you do not see the change, ask the agent to sign out and back in.
:::

## Quick actions

The **⋯** button of each campaign:

![A campaign's action menu](/img/en/camp_menu.webp)

| Action | What it does |
| --- | --- |
| **Duplicate** | Creates a copy with another code. Useful for testing changes without touching the original. |
| **Disable** | The campaign stops dialing and accepting agents. |
| **View hopper** | Shows the customers ready to be dialed now. |
| **View datasets** | Shows the campaign's lists. |
| **Test call** | Dials a number with the saved configuration. |
| **Reset lists** | Customers already called become available again. |
| **Sign out agents** | Signs every agent out of the campaign. |
| **Delete campaign** | Deletes it with its configuration. |

::: danger Deleting cannot be undone
If you only want to stop the campaign, disable it.
:::
