# Testing and publishing

## Validate

Select **Validate**. Nora checks the flow and shows errors, which prevent publishing, and warnings.

![Flow validated without errors](/img/en/ivr_validar.webp)

## Simulate

The **Simulate** tab goes through the flow without placing a real call.

![Details to start a simulated call](/img/en/ivr_simular.webp)

1. Enter the caller's number and, if you want, a test customer.
2. Select **Start simulated call**.
3. When the flow waits for a reply, press a key, send digits or choose **Do not select anything**.
4. Follow the path on the canvas and check the variables.

The simulator does not converse with the AI agent: it leaves through the error output. Test it with a real call before putting it into service.

::: warning Caution
The simulation can run the queries to your systems. Use test data if any of them creates or changes information.
:::

## Publish

1. Select **Publish**.
2. Write what changed.
3. Confirm. New calls use this version; those in progress finish with the previous one.

![Version comment when publishing](/img/en/ivr_publicar.webp)

## Going back to an earlier version

![Version history with comments](/img/en/ivr_versiones.webp)

In **Versions**, select **Publish again** on the one you want. It also replaces the draft.

## Reviewing real calls

The **Calls** tab searches by number, customer or campaign and shows each call's path. In [Live now](/en/supervisor/live) you see which step each customer is in.
