# Connecting with Meta

**Connect with Meta** gets a number ready in three steps. You only need two things from Meta: the access token and your app secret. Nora finds your numbers and sets up the one you choose.

**How to get there:** **Digital channels › WhatsApp accounts › Connect with Meta**.

## Before you start

In Meta you need:

- A business with a WhatsApp account, and your number added and verified by SMS or call.
- An app with WhatsApp in [Meta for Developers](https://developers.facebook.com/apps/), published.
- Administrator access to that business.

### Getting the token

1. In Meta's business settings, open [Users › System users](https://business.facebook.com/settings/system-users) and create one with the admin role.
2. Under **Assign assets**, give it full control of the app and of the WhatsApp account. If Meta shows the messaging account and the WhatsApp account separately, assign both.
3. Select **Generate token**, then choose the app and the expiration **Never**.
4. Check the permissions `business_management`, `whatsapp_business_management` and `whatsapp_business_messaging`.
5. Copy the token: Meta does not show it again.

::: warning Do not use the token from the test page
The one Meta for Developers offers on the WhatsApp test page lasts only a few hours. When it expires, messages stop going out.
:::

### Getting the secret

In Meta for Developers, open your app and go to **App settings › Basic › App secret**.

## Step 1: credentials

Select **Connect with Meta**, paste the token and the secret, and select **Find my numbers**.

![Window to paste the token and the app secret](/img/en/wa_meta_token.webp)

The token and the secret are stored encrypted. Do not share them by chat or email.

## Step 2: number

Choose the number Nora will handle.

![List of numbers with their status and account details](/img/en/wa_meta_numero.webp)

| Label | What it means |
| --- | --- |
| **Already reaches Nora** | That number's messages already come into Nora. |
| **Not registered yet** | Enter a six-digit PIN and Nora registers it. If the number already had two-step verification, use that same PIN. |
| **Not verified in Meta yet** | Finish the verification in Meta and try again. |
| **Goes to** another address | Another system receives its messages. To bring them to Nora you must check the confirmation box. |

Enter the account name, the country code and the campaign that will handle the chats. Then select **Connect**.

::: warning If the number already uses another system
Once you confirm, its messages reach Nora and stop going there. The app's other numbers do not change.
:::

## Step 3: connection

Nora shows the result of each part. Green is ready, orange has something pending and red failed.

![The six connection steps completed](/img/en/wa_meta_listo.webp)

If anything is red, do what it says and select **Try again**.

To check it, write to the number from your phone. The message should appear in [Conversations](/en/whatsapp/conversations).

## Connecting the campaign

A connected account does not deliver chats until a campaign uses it:

1. Open the campaign and go to **General › Channel**.
2. Choose **Chat** or **Voice and chat**, the new account and the list for the contacts.
3. Check that the campaign is active.

Each campaign uses a single account. If you choose another, it stops handling the previous one's chats.

## Renewing the token

Nora checks the tokens every hour. It warns you in the panel from seven days before one expires, and also if Meta stops accepting it.

1. Generate a new token in Meta, with the expiration **Never**.
2. Select **Renew** in the notice, or open the account and select **Renew token**.
3. Paste the token. The secret is only needed if the app changed.

Chats and templates are kept. To review the whole connection at any time, use **Connect again**.

## If something does not work

| Message or symptom | What to do |
| --- | --- |
| The token did not show any number | Assign the WhatsApp account to the system user and generate another token. You can also enter the account identifier in the box that appears. |
| Meta does not accept the token | It expired or was copied incompletely. Generate a new one. |
| The token is missing permissions | Generate another and check the permissions listed above. |
| The secret does not belong to the app | Copy the secret of the same app you generated the token with. |
| Meta did not allow the webhook to be set up from Nora | Copy the address and the verification token Nora shows. Paste them in Meta for Developers, in the WhatsApp configuration, and turn on the `messages` field. |
| It connects, but no messages arrive | Check that the app is published and has the `messages` field turned on. |
| Messages arrive, but no agent receives them | Check the account chosen in the campaign and that there are agents with **Receive chats** turned on. |

## Connecting by hand

If you prefer to enter the identifiers, use **New account** and choose **Meta (direct API)**. The fields are explained in [WhatsApp accounts](/en/whatsapp/accounts#fields).
