# AI agent

It is a step that holds a spoken conversation: it understands the customer, replies, obtains the data you need and leaves it in variables.

![Instructions, greeting and data the AI agent obtains](/img/en/ivrp_ia.webp)

## Before you start

Two accounts are needed, saved by an administrator in the virtual assistant settings:

- **An AI provider** to hold the conversation.
- **Azure Speech** for the voice and to understand the customer.

A flow can use its own key instead of the general one. Each provider charges for its own usage.

## Setting it up

1. Add the **AI agent** step and choose the provider.
2. Write the **Instructions**: who it is, what it must achieve and what it must not do. **Instruction examples** gives you a starting point.
3. Write the greeting. It is best to say it is a virtual assistant.
4. Add the data it must obtain, for example `payment_date`.
5. If it may need information from your systems, add it in **Queries to your systems**.
6. Decide whether it can pass the call to an agent.
7. Connect the outputs. Link the error output to a queue.
8. Test it with a real call: the simulator does not converse with the AI.

## Fields

| Field | What it does |
| --- | --- |
| **Provider** | AI service that holds the conversation. If none is chosen, the default is used. |
| **Model** | Model from the provider. “Recommended” is suited to voice. |
| **Instructions** | Describe who the assistant is, what it must achieve and what limits it has. |
| **The first thing it says** | It is good practice to say it is a virtual assistant. |
| **Data the AI gets from the customer** | The AI asks for it in conversation, without interrogating: if the customer already gave a piece of data it does not ask again, it confirms numbers and dates, and saves them as variables for the following steps (`{{vars.fecha_pago}}`). Required ones it cannot get are listed in `{{vars.ai_missing}}`. Each item has: Variable, What data is it?, Type, Allowed values, Required. |
| **Queries to your systems** | Each item has: Query name, When should the AI use it?, Data requested from the customer, Method, API address (URL), Maximum wait (seconds), HTTP headers, Body format, Request body, Variable to store the response. |
| **Can transfer the call to an agent** | If enabled, the transfer output appears. |
| **Farewell on reaching a limit** | What it says before ending because of time or number of replies. _(advanced option)_ |
| **Notice on transfer** | What it says before passing the call on. _(advanced option)_ |
| **Voice** | Voice used to read the text. _(advanced option)_ |
| **Speed** | Slower · Slow · Normal · Fast · Faster _(advanced option)_ |
| **Maximum duration (minutes)** | Maximum length of the conversation. _(advanced option)_ |
| **Maximum customer replies** | Number of customer replies after which it says goodbye. _(advanced option)_ |
| **Silence before asking again (seconds)** | How long it waits in silence before asking again. _(advanced option)_ |
| **Re-prompts before hanging up** | How many times it asks again when there is no reply. _(advanced option)_ |
| **The customer can interrupt the AI agent** | The assistant stops talking when the customer starts. _(advanced option)_ |

## Sample instructions

```text
You are Sofia, the virtual assistant of Horizonte Servicios.
Your goal: understand what the customer needs and tell them their balance if they ask.
- Be brief and friendly. Ask one question at a time.
- Do not promise discounts or dates you have not been given.
- If they ask to talk to a person, offer to connect them with an agent.
```

::: warning Review the calls
AI can make mistakes. Listen to the first conversations, adjust the instructions and always offer a way to reach a person.
:::
