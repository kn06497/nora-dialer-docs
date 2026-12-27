# Phone lines

A line, or trunk, connects Nora to your phone provider.

**How to get there:** **Settings › Phone lines**.

![Trunks with status, usage and cost](/img/en/lineas.webp)

The list shows whether each trunk is active, how many calls are in progress and how much has been spent in the cycle.

## Adding a trunk

1. Ask your provider for the address, port and authentication method.
2. Select **New trunk** and complete the fields.
3. Save and wait for it to appear as active.
4. Choose it in a [campaign](/en/campaigns/dialing) and use **Test call**.

![Connection and costs of a trunk](/img/en/linea_editar.webp)

| Field | What it does |
| --- | --- |
| **Name** | No spaces or accents. |
| **Trunk type** | Phone provider or another switchboard in your company. |
| **Host** | Address your provider gave you. |
| **Port** | Usually 5060. |
| **SIP engine** | Connection method. PJSIP is recommended for many calls. |
| **Authentication** | By IP address, or with a username and password. |
| **Register with provider** | Turn it on only if your provider asks for it. |

## Calculating the cost

Turn on **Calculate cost for this trunk** and enter your contract's rates: cutoff day, price per minute to landlines and mobiles, billing method, included minutes and tax. The result appears in [Trunk costs](/en/reports/business#trunk-costs).

::: danger Warning
Changing a trunk in use can cut off calls. Do it outside business hours.
:::
