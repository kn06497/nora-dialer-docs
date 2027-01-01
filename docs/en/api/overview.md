# Integration API

Your CRM or any other system can use Nora without access to its database.

| API | What it is for | Authentication |
| --- | --- | --- |
| [Loading customers](/en/api/leads) | Fill the dialing lists | System token |
| [Recordings](/en/api/recordings) | Search recordings and download their audio | System token |
| [Video call links](/en/api/video-links) | Create a link for a customer to come in by video | System token |
| [Agent (click to call)](/en/api/agent) | Dial, hang up and record the outcome from the CRM | System key and agent token |

Every request goes over **HTTPS** and uses JSON. In the examples, `nora.example.com` is your Nora address.

## Registering a system

The administrator does it on the Nora web server, from the application folder:

```bash
bin/nora-engine agentapi client-create "Sales CRM" https://crm.example.com             # any IP
bin/nora-engine agentapi client-create "Sales CRM" https://crm.example.com 203.0.113.7  # that IP only
bin/nora-engine agentapi client-list
bin/nora-engine agentapi client-leads <id> on      # allows loading customers; off removes it
bin/nora-engine agentapi client-recordings <id> on # allows reading the recordings; off removes it
bin/nora-engine agentapi client-video <id> on      # allows creating video call links; off removes it
bin/nora-engine agentapi client-disable <id>       # revokes the key and its tokens
```

- **Key:** shown only once. Keep it on the CRM server, never in the browser.
- **CRM address:** the HTTPS origin of the pages that embed the agent's phone.
- **IP:** optional. Limits where the key can be used from. Ranges such as `203.0.113.0/24` work too.

## Authentication

Requests carry a **token** in the `Authorization: Bearer` header. Each API has its own:

| API | How to get the token | How long it lasts |
| --- | --- | --- |
| Loading customers | [With the system key](#getting-the-token) | 1 hour |
| Recordings | [With the system key](#getting-the-token) | 1 hour |
| Video call links | [With the system key](#getting-the-token) | 1 hour |
| Agent | [`login`](/en/api/agent#signing-in-and-getting-the-token), with the system key and the agent's user | 12 hours |

## Getting the token

```bash
NORA=https://nora.example.com
KEY=…     # the system key
curl -s -X POST $NORA/api/v1/token -H "X-Nora-Client: $KEY"
```

Response:

```json
{ "token": "…", "token_type": "Bearer", "expires_in": 3600 }
```

The key is only sent to get the token. Keep the token and reuse it until it expires; when a request answers `401 invalid_token`, get another one.

| HTTP | Error | What to do |
| --- | --- | --- |
| 401 | `invalid_client` | Check the key |
| 403 | `ip_not_allowed`, `https_required` | Check the allowed IP and use HTTPS |

## Audit

Every action is recorded with the system, the result and the IP address. Keys and passwords are not stored.
