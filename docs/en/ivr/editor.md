# Assistant editor

The editor is a canvas: each card is a step and each line says what happens next.

![Complete flow: queries the CRM, greets, talks with AI and transfers](/img/en/ivr_lienzo.webp)

## Parts

- **Left:** the steps you can add.
- **Center:** the canvas. Zoom in, zoom out or fit it with the controls in the corner.
- **Right:** the selected step and the tabs for validating, simulating and publishing.

**Fullscreen** and **Hide panel** give you more room.

## Building a flow

1. Select a step on the left to add it.
2. Drag from an output of the previous step to the new one. You can also choose **Output** and **Destination** in the panel and select **Connect output**.
3. Complete the step's fields.
4. Select **Save draft**.

![A selected step with its fields in the panel](/img/en/ivrp_api.webp)

Saving the draft does not change what your customers hear: that happens when you [publish](/en/ivr/test-publish).

## Variables

A variable keeps a piece of data for later use. It is written between double braces:

| Variable | Contains |
| --- | --- |
| `{{call.ani}}` | Calling number. |
| `{{call.did}}` | Number that was called. |
| `{{lead.first_name}}` | Customer's name, if they are in your lists. |
| `{{vars.motivo}}` | Data saved by an earlier step. |
| `{{secret.NAME}}` | A protected value, such as an API key. |

**Template variables**, in the panel, shows all those available.

::: warning Keys
Do not write keys in the steps. Save them in the **Secrets** tab and use their variable. Once saved, they are not shown again.
:::
