# Troubleshooting

## Agents

::: details I cannot hear, or they cannot hear me
1. Pause and open **Audio test** in the three-line menu.
2. If you do not hear the tone, check the volume and the computer's audio output.
3. If the microphone bar does not move, allow the microphone in the padlock next to the browser's address.
4. If **Enable call audio** appears, select it: the browser needs a click to play sound.
5. If the audio breaks up, connect the computer with a cable.
:::

::: details I receive no calls
Check that your status is **Available** and not **Paused**. If it is, your supervisor should check that the campaign has customers to dial or calls in the queue.
:::

::: details I cannot finish the call
The campaign may require the form. Complete it, save it and record the outcome.
:::

::: details My campaign does not appear when I sign in
Your team is not allowed to use it, or it is inactive. Ask someone to check **My team › Teams**.
:::

## Campaigns

::: details It does not dial
Check that it is active, that agents are available, that the list has dialable records and that the customer's time is within the schedule. [Live now](/en/supervisor/live) shows how many are left to dial by campaign.
:::

::: details There are no dialable customers left
Load a new list, add dialable statuses, create a recycling rule or [reset by status](/en/campaigns/data-actions).
:::

::: details My file did not load every customer
The import result says which rows were refused and why. The usual cause is Excel turning the phone numbers into something like `5.93991E+11`. [How to fix each reason](/en/customers/import#checking-the-result).
:::

::: details There are many abandoned calls
Lower the calls per available agent or connect more agents.
:::

::: details Every call fails
Check that the trunk is active in **Settings › Phone lines** and use **Test call**. If it does not go out, contact your provider.
:::

## Inbound service

::: details Calls do not reach the agents
Check, in order: the number's route, the inbound team's schedule, that the campaign receives inbound calls with that group selected, and that it has available agents.
:::

::: details The virtual assistant does not use my changes
Saving the draft does not publish them. Select **Publish**.
:::

## WhatsApp

::: details Messages do not arrive
Open the account and look at the time of the last webhook. If it is old, use **Verify connection** and check the provider's configuration. Also check that the account and the campaign are active.
:::

::: details The agent cannot write
More than 24 hours have passed since the customer's last message. An approved template must be sent.
:::

::: details Messages stopped going out
It is usually the Meta token: it expired or Meta stopped accepting it. The panel shows a notice. Generate another with the expiration **Never** and [renew it in the account](/en/whatsapp/meta#renewing-the-token).
:::

::: details I receive WhatsApp calls but cannot make them
Most often a valid payment method is missing on Meta's WhatsApp account, or the customer has not given permission. See [WhatsApp calls](/en/whatsapp/calls#if-something-does-not-work).
:::

## The panel

::: details I do not see a menu option
You do not have the permission. Ask your administrator. If you have just been given it, sign out and back in.
:::

::: details A report is empty
Widen the dates and check the filters. Some ask you to choose at least one campaign or queue. If the information is old, query the archived data.
:::

::: details A call has no transcript
It may be waiting, be shorter than the minimum duration or have no recording. Check [Conversation analysis](/en/settings/analysis).
:::

## Before asking for help

Write down the exact time, the user, the campaign, the phone number and what appears on screen. With that, the call can be found. Never send your password.
