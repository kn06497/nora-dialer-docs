# Data and actions

It appears when editing a campaign that already exists. It shows its lists and gathers the one-off operations.

## Campaign lists

![Lists with their total and dialable customers](/img/en/camp_s_bases.webp)

| Column | What it shows |
| --- | --- |
| **Restarts** | How many times it was reset. |
| **Leads** | Customers it has. |
| **Dialable** | Those that can be called now. |
| **Status** | The power button turns it on or off. |

An inactive list is not called, even if the campaign is active. To add another, assign it from [Customer lists](/en/customers/lists).

## Operations

![One-off operations of the campaign](/img/en/camp_s_operaciones.webp)

### Test call

It checks the trunk and the outbound number before you start. Choose the server, type the country code and your number, and select **Dial**. It is a real call and uses the **saved** configuration.

![Details for the test call](/img/en/camp_d_probar.webp)

### Duplicating the campaign

It copies the configuration with another code and name. Customers are not copied and the copy starts disabled: turn it on when it is ready.

![Code and name of the copy](/img/en/camp_d_duplicar.webp)

### Reset by status

It makes available again only the customers with the outcomes you choose. For example, no answer and busy when starting a second day.

![Choosing the statuses to reset](/img/en/camp_d_estados.webp)

### The rest

| Operation | What it does |
| --- | --- |
| **Reset lists** | Makes the customers of all the lists available again. Only those with a dialable status will be called. |
| **Sign out agents** | Signs out the connected agents. Use it if somebody left the session open. |
| **Delete campaign** | Deletes it with its configuration. It cannot be undone. |

::: warning Resetting calls again
First make sure that those who already bought or asked not to be called have a status that is not dialable.
:::
