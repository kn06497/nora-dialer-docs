# Answering machine detection

It tells whether a person or a machine answered, so voicemails are not passed to agents.

**How to get there:** **Settings › Answering machine detection**.

![Detector profile and parameters](/img/en/amd.webp)

## Choosing a profile

| Field | What it does |
| --- | --- |
| **Conservative** | Waits longer before deciding, with fewer errors and more delay. |
| **Balanced** | Balance between speed and accuracy. Recommended. |
| **Aggressive** | Decides quickly, saving time but potentially making more errors. |

1. Choose a profile. It fills in the parameters for you.
2. Select **Save and apply**.
3. Turn on detection in the [campaign](/en/campaigns/dialing), in **Answering machine detection**.

The change reaches the voice servers in about a minute. Further down you see the results of the last 7 and 30 days, and you can restore an earlier configuration.

::: warning It has a cost
The analysis adds a pause at the start of the call and sometimes mistakes a person for a machine. Start with **Balanced**, listen to some recordings and adjust.
:::
