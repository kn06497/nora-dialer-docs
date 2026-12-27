# Call outcomes

These are the statuses used to classify each call in every campaign.

**How to get there:** **Settings › Call outcomes**.

![Outcome catalog with behavior](/img/en/resultados_llamada.webp)

## Creating an outcome

1. Select **New status**.
2. Enter a short code and the description the agent will see.
3. Set its behavior and save.

![An outcome's behavior](/img/en/resultado_nuevo.webp)

| Field | What it does |
| --- | --- |
| **Visible to agent** | It appears among the options at the end of the call. |
| **Human answer** | A person answered. |
| **Sale** | Counts as a sale. |
| **Do not call** | The customer asked not to be called. Adds the number to the do not call list if the campaign uses it. |
| **Customer contact** | The right customer was reached. |
| **Not interested** | They declined the offer. |
| **Unworkable** | The number is unusable: wrong or out of service. |
| **Scheduled callback** | Asks for a date and time to call back. |
| **Completed** | The case was closed. |
| **Answering machine** | A voicemail answered. |

The behavior defines how it counts in reports: if a sale is not marked as one, the sales indicators will be wrong.

::: tip Tip
If only one campaign needs it, create it in that campaign's [Results](/en/campaigns/results) tab. The dialing system assigns some codes in the catalog on its own.
:::
