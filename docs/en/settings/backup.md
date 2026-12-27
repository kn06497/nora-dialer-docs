# Recordings backup

It copies recordings to another place and deletes old ones from the server.

**How to get there:** **Settings › Recordings backup**.

![Destination, schedule and cleanup of recordings](/img/en/respaldo.webp)

## Setting it up

1. In **Keep the backup in**, choose **Another disk or network folder** or **Cloud storage (S3)**.
2. Complete the destination details. For the cloud you need an existing bucket and its keys.
3. Choose the hours for copying. Outside calling hours it does not take bandwidth from calls.
4. Set how many days to keep and save.
5. Wait for the destination to be checked.

| Field | What it does |
| --- | --- |
| **Days kept on the server** | At least 7. With 0 none is deleted. |
| **Days kept in the backup** | With 0 the backup is kept for ever. |

::: danger Before deleting
Make sure the last copy finished correctly. Without a backup, deleted audio cannot be recovered. The call record and its transcript are kept.
:::

## Recovering a recording

In **Bring back from the backup**, choose the day and, if you want, the name. It returns to the server for 7 days and can be played from the recordings report.
