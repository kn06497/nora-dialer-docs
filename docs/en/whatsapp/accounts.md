# WhatsApp accounts

Connect your company's WhatsApp numbers.

**How to get there:** **Digital channels › WhatsApp accounts**.

## What you need

A WhatsApp Business number connected through one of these providers. You choose it when creating the account and it cannot be changed later.

| | Meta (direct API) | 360dialog |
| --- | --- | --- |
| Credentials | Access token and app secret | One API key per number |
| Receiving messages | Nora sets it up when connecting | Nora registers it when connecting |

## Connecting with Meta

Select **Connect with Meta**, paste your app's token and secret, and choose the number. Nora does the rest. The full guide, including how to get those details, is in [Connecting with Meta](/en/whatsapp/meta).

## Connecting with 360dialog

1. Generate the API key in the 360dialog panel.
2. In Nora, select **New account**, choose **360dialog**, enter the key and save.
3. Select **Connect to 360dialog**.

::: warning Caution
Once connected, the number stops sending messages to the system it used before.
:::

## Fields

| Field | What it does |
| --- | --- |
| **Meta phone number ID** | Identifier shown by Meta. It is not the phone number. |
| **WhatsApp Business account ID** | Identifier of the account that owns the number. |
| **Country code** | Added to numbers entered without one. |
| **Access token** | Lets Nora send messages. It is not shown again. |
| **App secret** | Verifies that notices come from Meta. |
| **Verification token** | Text that must be the same in Nora and in Meta. **Connect with Meta** creates it for you. |
| **Default campaign** | Handles chats when there is no menu. |
| **Welcome message** | The first thing the customer receives. |

## Getting it ready for your agents

1. In the campaign, choose the **Chat** or **Voice and chat** channel, this account and a list for the contacts. [More detail](/en/campaigns/general#channel)
2. Go back to the account and choose the default campaign.
3. If the number covers several topics, add two or more **Menu options**: the customer replies with a number and reaches the right campaign.

## Calls

The same number can receive WhatsApp calls, and your agents can call customers. See [WhatsApp calls](/en/whatsapp/calls).
