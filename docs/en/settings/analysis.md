# Conversation analysis

It turns recordings into text and detects the customer's sentiment. Processing is done on your own servers.

**How to get there:** **Settings › Conversation analysis**.

![Processing schedule, quality and vocabulary](/img/en/transcripcion.webp)

## Scheduling it

1. Turn on **Enable scheduled processing**.
2. Select the hours on the grid. **Out of office 18:00–08:00** avoids competing with calls.
3. Adjust the limits and save.

| Field | What it does |
| --- | --- |
| **Minimum duration (s)** | Skips shorter calls. |
| **Active calls threshold** | Above this threshold, the batch is limited to one process. Set to 0 to disable the threshold. |
| **Days back** | How many days back it looks for unprocessed recordings. |
| **Parallel processes** | More processes finish sooner and use more of the server. |
| **Quality of the scheduled processing** | High makes fewer mistakes and takes twice as long. Transcriptions requested by hand always use high. |

## Improving the text

In **Company vocabulary**, write your brands, products and acronyms, one per line. You can add others by campaign or queue.

## Checking progress

The service status shows what it is doing, how many calls are waiting and the coverage for the last 7 days.

Results are in [Recordings and analysis](/en/supervisor/recordings) and [Today's to-do list](/en/supervisor/pending).
