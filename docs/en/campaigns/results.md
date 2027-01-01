# Results: statuses, pauses and retries

![Results tab of a campaign](/img/en/camp_resultados.webp)

## Statuses and outcome

| Field | What it does |
| --- | --- |
| **Dialable statuses** | Only customers whose last outcome is checked here are called. |
| **Outcome when the call or chat ends** | Whether the agent must choose an outcome. See below. |
| **Automatic outcome** | The one saved when choosing an outcome is not enabled. |

| Outcome | What happens at the end |
| --- | --- |
| **Enabled** | The agent chooses the outcome before continuing. |
| **Disabled** | The automatic outcome is saved and they continue right away. |
| **Chosen by an external system (API)** | Another system must send the outcome. Use it only with an integration in place. |

::: tip Which statuses to check
New, no answer and busy are usually dialable. Sale, not interested and do not call should not be: you would call again someone who already answered.
:::

::: warning If nobody gets calls
Check that the new status is among the dialable ones. Without it, customers just loaded are never called.
:::

## Campaign statuses

They are outcomes only this campaign uses, such as "Payment promise". Those shared by all campaigns are in [Call outcomes](/en/settings/outcomes).

![Outcomes of the campaign itself](/img/en/camp_s_propios.webp)

Type a code of up to 6 letters or numbers, the description the agent will see and what it represents. The latter decides how it counts in reports:

| Mark | How it counts |
| --- | --- |
| **Human answer** | A person answered. |
| **Contact** | The customer was reached. |
| **Sale** | It adds up as a sale. |
| **Not interested** | The customer turned down the offer. |
| **Callback** | They must be called back. |
| **Do not call** | They asked not to get more calls. |
| **Unworkable** | The number or the data is no use. |
| **Completed** | The work is finished. |

You can check several: a payment promise is **Human answer** and **Contact**.

## Pause reasons

What the agent chooses when pausing.

![Pause reasons with their limit in minutes](/img/en/camp_s_pausas.webp)

1. Select a suggestion or **Other reason** and type the name. The code is generated for you.
2. If you want, set a limit in minutes. When it is exceeded, the supervisor sees an alert. Empty = no limit.
3. Save the changes.

If the campaign has reasons, choosing one is required. If it has none, the pause is recorded without a reason.

## Lead recycling

It tries again those who did not answer, the same day and without resetting the list.

![Retry rules and suggestions](/img/en/camp_s_reciclaje.webp)

| Field | What it does |
| --- | --- |
| **Status to recycle** | Which outcome is tried again. |
| **Wait between attempts (minutes)** | How long it waits before calling again. |
| **Maximum attempts** | How many times it insists. |
| **Active** | Turns the rule off without deleting it. |

The suggested rules are added with one click:

| Outcome | Wait | Attempts |
| --- | --- | --- |
| No answer | 30 minutes | 3 |
| Busy | 15 minutes | 3 |
| Answering machine | 2 hours | 2 |
| No agent available | 5 minutes | 3 |
| Dropped call | 10 minutes | 2 |

## Dialing queue (hopper)

These are the customers ready to be dialed. Nora fills it with those that meet the status, the schedule, the filter and the block lists.

![Level, order and advanced options of the queue](/img/en/camp_s_hopper.webp)

| Field | What it does |
| --- | --- |
| **Minimum hopper level** | How many customers it keeps ready. For predictive, 500 or more is advisable. |
| **Clear hopper when saving** | Discards those loaded and loads them again. Use it if you changed lists, order or filter and want it to take effect now. |
| **Load order** | Which customers it starts with. See below. |
| **Randomize order** | Shuffles the chosen order. _(advanced option)_ |
| **Secondary order** | Breaks ties: `LEAD` by loading order, `CALLTIME` by last call and `VENDOR` by customer code, ascending or descending. _(advanced option)_ |
| **List mix** | Spreads calls across several lists in proportion, if you have a mix created. _(advanced option)_ |
| **Lead filter** | Limits who is called, for example to one province. _(advanced option)_ |
| **Allow sign-in without leads** | Yes: the agent can sign in even if there is nobody to call. _(advanced option)_ |

| You want to start with | Choose |
| --- | --- |
| The first ones loaded | **Descending** |
| The last ones loaded | **Ascending** |
| Those called the fewest times | Descending, by attempts |
| Those not called for the longest | Descending, by last call |
| Those with the highest priority in the list | Ascending, by priority |
| No order | **Random** |

::: warning The names read backwards
Here "descending" goes through the list from top to bottom: it starts with the lowest value. That is why descending by attempts calls first those with the fewest.
:::

The options that mention every 2nd, 3rd or later new lead insert a new customer every so many, so they are not left to the end.

Below you can see the customers in the queue right now:

![Customers ready to be dialed](/img/en/camp_s_hopper_tabla.webp)

### The queue is empty

Check in this order: that the campaign and the list are active, that there are dialable customers in [Data and actions](/en/campaigns/data-actions), that the dialable statuses include your customers' status, that it is time to call them and that the filter does not exclude them.
