# Customer loading API

Lets your CRM fill the [dialing lists](/en/customers/lists). It uses the [system token](/en/api/overview#getting-the-token), and the administrator has to grant it permission to load.

## Operations

| Method and path | Sends | Returns |
| --- | --- | --- |
| `GET /api/v1/leads/campaigns` | Nothing | Active campaigns: `campaign_id` and `campaign_name` |
| `GET /api/v1/leads/lists?campaign_id=X` | Nothing | Active lists of that campaign: `list_id` and `list_name` |
| `POST /api/v1/leads/load` | The customers | How many were saved, the duplicates and the errors |

## Loading customers

```bash
TOKEN=$(curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY" | jq -r .token)

curl -s -X POST $NORA/api/v1/leads/load -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{
        "campaign_id": "SALES",
        "list_id": 101,
        "source_id": "CRM_BASE_5",
        "leads": [
          { "crm_id": 7, "phone": "0991234567", "name": "Ana Pérez" },
          { "crm_id": 8, "phone": "0987654321", "name": "Luis Mora" }
        ]
      }'
```

Response:

```json
{ "inserted": 2, "duplicates": [], "errors": [] }
```

| Field | Required | Detail |
| --- | --- | --- |
| `campaign_id` | Yes | Campaign of the list |
| `list_id` | Yes | List where they are saved |
| `source_id` | No | Where the load comes from, for reports. `CRM` if missing |
| `crm_id` | Yes | Customer number in your CRM: up to 20 letters, digits, `-`, `_` or `.` |
| `phone` | Yes | Only the digits are saved, 18 at most |
| `name` | No | Customer name |

## Large loads

Each request takes **up to 10,000 customers** and 4 MB. To load more, send several requests, one after another. There is no limit on the total.

Each request is saved **completely or not at all**. If you do not get the response, send it again: what was already saved comes back as duplicate.

## Duplicates

A customer is not saved when already in the list, or repeated in the same request:

- by `crm_id`;
- or by the last 10 digits of the phone, when it has 7 or more.

Duplicates come back in `duplicates`, with the `crm_id` you sent and the `lead_id` that already exists in Nora.

## The list's own fields

If the list has its [own form](/en/campaigns/forms), the first existing column of each group is filled:

| Data | Column names |
| --- | --- |
| CRM number | `id`, `crm_id`, `lead_crm_id`, `lead_id_crm` |
| Name | `nombre`, `nombres`, `first_name` |
| Phone | `celular`, `telefono`, `phone_number` |

## Errors

A customer with errors is listed in `errors` and the others are saved:

| Error | Cause |
| --- | --- |
| `invalid_crm_id` | Missing or with characters not allowed |
| `repeated_crm_id` | The same `crm_id` twice in the request |
| `missing_phone` | The phone is missing |
| `invalid_phone` | The phone has no digits or is too long |

When the whole request fails, nothing is saved:

| HTTP | Error | What to do |
| --- | --- | --- |
| 401 | `invalid_token` | The token is missing or expired: [get another](/en/api/overview#getting-the-token) |
| 403 | `leads_not_allowed` | Ask for permission to load |
| 403 | `ip_not_allowed`, `https_required` | Check the allowed IP and use HTTPS |
| 404 | `list_not_found` | The list does not exist, is inactive or belongs to another campaign |
| 409 | `list_busy` | Another load is running on that list: retry |
| 422 | `invalid_request` | Check the format and the size |
| 500 | `internal_error` | Retry; nothing was saved |
