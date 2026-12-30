# WhatsApp calls

Customers can call your number from WhatsApp and your agents can call them. The agent talks from their usual console, and the call is recorded and appears in the reports.

| | The customer calls | The agent calls |
| --- | --- | --- |
| Comes in or goes out through | The queue you choose | The customer's chat |
| Customer permission | Not needed | Required |
| WhatsApp cost | Free | Charged by duration, according to the customer's country |
| Payment method in Meta | Recommended | Required |

## Requirements

- The number connected in [WhatsApp accounts](/en/whatsapp/accounts).
- A limit of at least 2,000 recipients every 24 hours on that number. WhatsApp requires it to enable calls.
- The number must not also be used in the WhatsApp Business app on a phone.
- The voice connection with WhatsApp enabled by your installer. See [Requirements and installation](/en/system/installation#whatsapp-calls).

For agents to call, you also need:

- **A valid payment method in Meta**, on the WhatsApp account that owns the number. Add it in WhatsApp Manager. A card on the ad account or on another business does not count.
- A campaign with the **Voice and chat** channel that uses that account.
- Manual dialing permission for the agent or the campaign.
- A number from a supported country. WhatsApp does not allow these calls from numbers in the United States, Canada, Egypt, Vietnam or Nigeria.

## Turning calls on

1. Create or choose the [queue](/en/inbound/teams) that will answer and assign agents to it.
2. Open the account in **Digital channels › WhatsApp accounts** and scroll down to **WhatsApp calls**.
3. Choose the **Queue that takes the calls** and select **Turn calls on**.
4. Wait up to a minute. The status changes from **Turning on in the PBX** to **On**.

![WhatsApp calls section with the chosen queue and the status On](/img/en/wa_llamadas.webp)

Call the number from a phone with WhatsApp to test it.

::: warning Recording
The chosen queue records **all** of its calls, not only the WhatsApp ones. Let the customer know, for example in the queue's welcome message.
:::

## When the customer calls

The call enters the queue and the agent answers it like any other. If the number already had a virtual assistant as its destination, it is kept.

By calling, the customer also gives you permission to call them back for a few days.

## When the agent calls

The agent opens the chat and selects the phone icon. Nora checks the customer's permission and shows what can be done. The steps are in [WhatsApp for agents](/en/agent/whatsapp#calling-on-whatsapp).

### The customer's permission

WhatsApp does not allow calling anyone without their permission:

- Temporary permission lasts 7 days. The customer can also grant it permanently, and withdraw it at any time.
- It can be requested once every 24 hours and twice every 7 days.
- After four calls in a row without an answer, WhatsApp withdraws the permission.

Meta may change these limits. See its [current terms](https://developers.facebook.com/documentation/business-messaging/whatsapp/calling/user-call-permissions).

### Asking for permission after 24 hours

If the customer has not written for more than 24 hours, permission is requested with a template. Create it in [Message templates](/en/whatsapp/templates#asking-for-permission-to-call) before your agents need it.

## Where to see them

- **Live:** Live supervision tells WhatsApp calls apart from regular ones.
- **Recordings:** in [Recordings and analysis](/en/supervisor/recordings) they carry the WhatsApp icon and the account name. The **Source** filter separates them from phone calls.

## If something does not work

| Symptom | Likely cause and solution |
| --- | --- |
| You receive calls but cannot make them | The payment method in Meta is missing, expired or was declined. Add or fix it on the WhatsApp account that owns the number and call again. |
| The phone icon does not appear | The campaign does not use **Voice and chat**, or the number does not have calls turned on. |
| The call button is disabled | The agent is on another call or is not allowed to dial. |
| Calls cannot be turned on | The number does not reach the 2,000-recipient limit or is used in the WhatsApp Business app. The account shows the reason. |
| It rings and drops after a second or two | Meta rejected the call. Check the reason as explained below. |
| It connects, but there is no sound | First check the microphone with **Audio check**. If it happens to everyone, tell your installer: it is usually the PBX network. |

### Seeing why a call was rejected

In the panel, open the address ending in `/reports/carrier_log`, choose the date and look at **SIP reason**. The texts come from Meta:

| Reason | What it means |
| --- | --- |
| `Business eligibility payment issue` | A valid payment method is missing in Meta. |
| Others with code 403 | The customer's permission is usually missing or has expired. |

Once it is fixed in Meta, there is nothing to change in Nora. If calls were turned on some time ago and you can only receive them, open the account and select **Apply again**.
