# WhatsApp accounts

Connect your company's WhatsApp numbers.

**How to get there:** **Digital channels › WhatsApp accounts**.

## What you need

A WhatsApp Business number connected through one of these providers. You choose it when creating the account and it cannot be changed later.

| | Meta (direct API) | 360dialog |
| --- | --- | --- |
| Credentials | Access token, app secret and verification token | One API key per number |
| Receiving messages | Set up by hand in Meta | Nora registers it when connecting |

## Connecting with Meta

1. In Meta for Developers, create a Business app with WhatsApp and generate a token that can send messages and manage the account.
2. In Nora, select **New account**, choose **Meta (direct API)** and complete the fields.
3. Select **Save account** and then **Verify connection**.
4. Copy the **Meta webhook URL** and paste it in Meta with the verification token. Subscribe the app to messages.
5. Write to the number from your phone. The account will show when the last notice was received.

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
| **Verification token** | Text you make up and repeat in Meta. |
| **Default campaign** | Handles chats when there is no menu. |
| **Welcome message** | The first thing the customer receives. |

## Getting it ready for your agents

1. In the campaign, choose the **Chat** or **Voice and chat** channel, this account and a list for the contacts. [More detail](/en/campaigns/general#channel)
2. Go back to the account and choose the default campaign.
3. If the number covers several topics, add two or more **Menu options**: the customer replies with a number and reaches the right campaign.

## Receiving WhatsApp calls

In **Inbound calls**, choose the queue that will answer and select **Turn calls on**. The call arrives like any other and the agent takes it in the console.

- WhatsApp requires a limit of at least 2,000 business-initiated conversations every 24 hours.
- Your installer must enable the voice connection with WhatsApp.
- The chosen queue will record **all** of its calls. Say so in the welcome message.
