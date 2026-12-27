# Importing customers

**How to get there:** **Customers › Import customers**.

![First import step: destination and file](/img/en/importar.webp)

## Uploading a file

1. **Choose the destination.** **Existing list** adds to a list you already have; **Create a new list** asks for a name and campaign.
2. **Drag the file**, CSV, XLS or XLSX up to 50 MB, and select **Prepare file**.
3. **Map the columns.** Say which one holds the phone number, which is required, and what each of the others corresponds to. Leave those you do not need as **Do not import**.
4. **Choose the options** for cleaning and duplicates.
5. Select **Import contacts**.

The import continues in the background. When it finishes you will see how many were imported and how many were discarded as duplicates.

## Options

| Field | What it does |
| --- | --- |
| **Skip duplicates in the list** | Discards phone numbers already in the destination list. |
| **Skip duplicates in the campaign** | Discards them if they are in any list of the campaign. |
| **Skip duplicates in the system** | Discards them if they are in any list. |
| **Remove special characters** | Removes spaces, dashes and parentheses from the phone number. |
| **Remove leading zeros** | Use it if your provider dials without that zero. |

::: tip Prepare the file
Keep one header row and one column per item. In Excel, format the phone column as text so leading zeros are not lost.
:::

## Adding a single customer

Use **Simple import** to register contacts one at a time.

::: tip Do the customers come from your CRM?
It can load them by itself, with the [customer loading API](/en/api/leads).
:::
