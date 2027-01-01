# Recordings API

Lets another system, such as a transcription tool, search the [recordings](/en/supervisor/recordings) and download their audio. It uses the [system token](/en/api/overview#getting-the-token), and the administrator has to grant it permission to read:

```bash
bin/nora-engine agentapi client-recordings <id> on      # off removes it
```

::: warning Personal data
A system with this permission reads the recordings of **every** campaign. Give it its own key, limit it to its IP address and disable it when it is no longer used.
:::

## Operations

| Method and path | Returns |
| --- | --- |
| `GET /api/v1/recordings` | The recordings between two dates, with the details of their call |
| `GET /api/v1/recordings/<recording_id>/audio` | The audio file |

## Searching recordings

```bash
TOKEN=$(curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY" | jq -r .token)

curl -s "$NORA/api/v1/recordings?from=2026-12-23&to=2026-12-23&min_seconds=30&limit=1" \
  -H "Authorization: Bearer $TOKEN"
```

Response:

```json
{
  "recordings": [
    {
      "recording_id": 1700123,
      "uniqueid": "1798035900.4821",
      "start_time": "2026-12-23 08:25:05",
      "seconds": 184,
      "user": "1025",
      "agent": "Ana Pérez",
      "lead_id": 845210,
      "crm_id": "77812",
      "phone": "0991234567",
      "campaign_id": "SALES",
      "status": "SALE",
      "direction": "outbound",
      "stereo": true,
      "format": "mp3",
      "audio": "/api/v1/recordings/1700123/audio"
    }
  ],
  "next": "2026-12-23T08:25:05_1700123"
}
```

| Filter | Required | Detail |
| --- | --- | --- |
| `from` | Yes | `YYYY-MM-DD` or `YYYY-MM-DDTHH:MM:SS`, in the server's time |
| `to` | No | Same as `from`; a date alone counts as the whole day. Now if missing. At most 31 days after `from` |
| `campaign_id` | No | Campaign, or queue when the call was inbound |
| `direction` | No | `outbound` or `inbound` |
| `user` | No | The agent's user |
| `lead_id` | No | Customer number in Nora |
| `phone` | No | Phone, as written in the customer's record |
| `min_seconds` | No | Minimum duration |
| `limit` | No | Recordings per page: 100 if missing, 500 at most |
| `after` | No | The `next` of the previous page |

## Details of each recording

| Field | What it is |
| --- | --- |
| `recording_id` | Recording number |
| `uniqueid` | Unique identifier of the call. Repeated when the call has several recordings; empty when no call is recorded for it |
| `start_time`, `seconds` | When it started and how long it is |
| `user`, `agent` | The agent's user and name |
| `lead_id`, `crm_id` | Customer number in Nora and in your CRM |
| `phone` | Phone of the call |
| `campaign_id` | Campaign, or queue when it was inbound |
| `status` | Code of the call outcome |
| `direction` | `outbound` or `inbound` |
| `stereo` | `true` when the agent and the customer are on separate channels |
| `format` | `mp3` or `wav` |
| `audio` | Path to download it |

When a call was recorded in both stereo and mono, only the stereo recording is listed.

## Pages

When `next` has a value there are more recordings: repeat the request with `after=<next>` until it is `null`.

With `campaign_id` or `direction`, a page may come with few recordings or none. Continue while there is a `next`.

## Downloading the audio

```bash
curl -s -o 1700123.mp3 $NORA/api/v1/recordings/1700123/audio -H "Authorization: Bearer $TOKEN"
```

The response is the file, not JSON. Run at most 4 downloads at once and keep each audio so you do not request it again.

## Reading continuously

A recording is listed once it has been processed, a few minutes after the call. To avoid missing any, ask up to 15 minutes ago and start the next search where the previous one ended.

Archived calls are not included.

## Errors

| HTTP | Error | What to do |
| --- | --- | --- |
| 401 | `invalid_token` | The token is missing or expired: [get another](/en/api/overview#getting-the-token) |
| 403 | `recordings_not_allowed` | Ask for permission to read |
| 403 | `ip_not_allowed`, `https_required` | Check the allowed IP and use HTTPS |
| 404 | `recording_not_found` | It does not exist or its audio was deleted |
| 503 | `storage_unavailable` | The audio is in a storage that is not responding now. Ask for it again later |
| 422 | `invalid_request` | Check the dates and filters: `message` says which one |
| 500 | `internal_error` | Retry |
