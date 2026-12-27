# Results: statuses, pauses and retries

![Dialable statuses of the campaign](/img/en/camp_resultados.webp)

## Statuses and pauses

| Field | What it does |
| --- | --- |
| **Dialable statuses** | Only leads with one of these statuses are dialed. |
| **Disposition screen** | Whether the agent must choose a disposition when ending the call. _(advanced option)_ |
| **Disposition status** | Status assigned when the disposition screen is hidden. _(advanced option)_ |

::: tip Tip
“No answer” and “Busy” are usually dialable. “Sale” and “Not interested” should not be: you would call people who already answered.
:::

### Campaign statuses

These are outcomes only this campaign uses, such as “Payment promise”. Add the code, the description and what it represents: sale, customer contact, not interested, callback or other. Those shared by all campaigns are in [Call outcomes](/en/settings/outcomes).

### Pause reasons

They are what the agent chooses when pausing. Write the name; the code is generated for you. You can set a limit in minutes: when it is exceeded, the supervisor sees an alert. If the campaign has reasons, choosing one is required.

### Lead recycling

It retries without waiting for the list to be reset. Each rule says which outcome is retried, how many minutes to wait and how many times. There are suggested rules:

| Outcome | Wait | Attempts |
| --- | --- | --- |
| No answer | 30 minutes | 3 |
| Busy | 15 minutes | 3 |
| Answering machine | 2 hours | 2 |
| No agent available | 5 minutes | 3 |
| Dropped call | 10 minutes | 2 |

## Dialing queue (hopper)

The hopper is the group of customers ready to be dialed. Nora refills it automatically.

| Field | What it does |
| --- | --- |
| **Minimum hopper level** | Leads kept ready for dialing. 500 or more is recommended for predictive campaigns. |
| **Clear hopper when saving** | Clears loaded leads and reloads them. Use after changing lists, order or filters. |
| **Load order** | Order in which leads are loaded for dialing. |
| **Randomize order** | Shuffles the load order. _(advanced option)_ |
| **Secondary order** | Tie-breaking criterion for the load order. _(advanced option)_ |
| **List mix** | Active list mix for the campaign. _(advanced option)_ |
| **Lead filter** | Filter limiting which leads are loaded. _(advanced option)_ |
| **Allow sign-in without leads** | Allows agents to sign in even when there are no leads. _(advanced option)_ |
