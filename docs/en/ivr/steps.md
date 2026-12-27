# Available steps

Steps are grouped as they are in the editor. Each output connects to the next step.

## Start

It is the first step of every call. The English interface labels it **Home**.

| Field | What it does |
| --- | --- |
| **Fallback queue if the flow fails** | The call is sent to this queue if an unexpected error occurs. |

## Voice

### Play audio

Plays one or more audio files in order.

| Field | What it does |
| --- | --- |
| **Audio files** | Audio files from the library or uploaded here. They play in the order listed. |

### Text to speech

Reads text with a synthesized voice. Outputs: next and error.

![Fields of the Text to speech step](/img/en/ivrp_tts.webp)

| Field | What it does |
| --- | --- |
| **Text to be read** | Use `{{lead.first_name}}` for the name or `{{lead.valor \| dinero}}` to read an amount. |
| **Voice** | Voice used to read the text. |
| **Speed** | Slower · Slow · Normal · Fast · Faster |
| **Fallback audio** | Plays if the voice fails, before continuing through the error output. _(advanced option)_ |

### Options menu

Routes the call by the key pressed. It has one output per option and others for no entry, an invalid entry or too many attempts.

| Field | What it does |
| --- | --- |
| **Audio with the options** | Prompt that lists the options, for example “For sales, press 1”. |
| **Options** | Each item has: Key, Description. |
| **Save key to variable** | Name of the variable that keeps the key pressed, for later steps. |
| **Wait per attempt (seconds)** | Seconds to wait for the customer on each attempt. _(advanced option)_ |
| **Maximum attempts** | When the limit is reached, the maximum attempts output is used. _(advanced option)_ |
| **Audio if nothing is pressed** | Played when the customer presses nothing. _(advanced option)_ |
| **Audio if the input is invalid** | Played when the customer enters something that is not expected. _(advanced option)_ |

### Capture digits

Saves a number entered by the customer, such as an ID or invoice number.

| Field | What it does |
| --- | --- |
| **Audio that asks for the digits** | The customer finishes with # or on reaching the maximum. |
| **Variable to store the digits** | Name you will use for the number in later steps. |
| **Minimum digits** | With fewer digits, the entry is invalid. |
| **Maximum digits** | When this many digits are entered, the flow continues without waiting for #. |
| **Extra validation (regex)** | If the number does not match, the invalid input output is used. _(advanced option)_ |
| **Wait per attempt (seconds)** | Seconds to wait for the customer on each attempt. _(advanced option)_ |
| **Maximum attempts** | When the limit is reached, the maximum attempts output is used. _(advanced option)_ |
| **Audio if nothing is pressed** | Played when the customer presses nothing. _(advanced option)_ |
| **Audio if the input is invalid** | Played when the customer enters something that is not expected. _(advanced option)_ |

### AI agent

Talks with the customer. It has its own page: [AI agent](/en/ivr/ai-agent).

## Data and decisions

### Query API

Queries one of your company's services and saves data from its response. Outputs: success and error.

| Field | What it does |
| --- | --- |
| **Method** | GET · POST · PUT · PATCH · DELETE |
| **API address (URL)** | You can insert variables with `{{vars.nombre \| urlencode}}`. |
| **Maximum wait (seconds)** | If the service takes longer, the error output is used. _(advanced option)_ |
| **HTTP headers** | Each item has: Name, Value. _(advanced option)_ |
| **Body format** | JSON · Form (x-www-form-urlencoded) · Text _(advanced option)_ |
| **Request body** | In JSON use `{{vars.nombre \| json}}` to insert a value. _(advanced option)_ |
| **Hold audio while it responds** | Played while waiting for the response. _(advanced option)_ |
| **The response must be JSON** | Treats a response that is not JSON as an error. _(advanced option)_ |
| **Data saved from the response** | Each item has: JSON path, Variable. |

Use **Test request** to see the response and choose the data you want to keep.

### Condition

Compares values and continues through yes or no.

| Field | What it does |
| --- | --- |
| **Met when** | All rules are true (AND) · Any rule is true (OR) |
| **Rules** | Each item has: Value to compare, Carrier, Expected value. |

### By value

Chooses an output according to a variable's value. Anything that does not match leaves through the default option.

![Step that routes the call by reason](/img/en/ivrp_valor.webp)

| Field | What it does |
| --- | --- |
| **Value to evaluate** | Usually a variable, for example `{{vars.motivo}}`. |
| **Cases** | Each item has: Value, Label. |
| **Ignore upper and lower case** | “Payment” and “payment” count as the same value. _(advanced option)_ |

### Set variable

Saves values for the following steps.

| Field | What it does |
| --- | --- |
| **Variables** | Each item has: Variable, Value. |

### Set status

Records the customer's outcome in automatic campaigns.

| Field | What it does |
| --- | --- |
| **Lead status** | Outcome saved on the customer. |

## End of the call

### Transfer to queue

Sends the call to an inbound team.

![Step that transfers the call to a team](/img/en/ivrp_cola.webp)

| Field | What it does |
| --- | --- |
| **Queue (inbound group)** | Inbound team that receives the call. |
| **Audio before transferring** | Played before the call is passed on. |
| **Lead handling** | In automatic campaigns CLOSER is used to hand over the same lead. CID — create lead with the number · CIDLOOKUP — find lead by number · CIDLOOKUPRL — search in the list · CIDLOOKUPRC — search in the campaign's lists · ANI · ANILOOKUP · ANILOOKUPRL · VIDLOOKUP — search by code (vendor) · VIDLOOKUPRL · VIDLOOKUPRC · CLOSER _(advanced option)_ |
| **Agent search** | LB — balance across the whole system · LO — balance with local priority · SO — this server only _(advanced option)_ |
| **List for new leads** | List where the customer is saved if not found. _(advanced option)_ |
| **Country code** | Country code saved with the number. _(advanced option)_ |
| **Campaign for RC methods** | Campaign whose lists are searched. _(advanced option)_ |
| **Vendor code for VIDLOOKUP** | Customer code to look up. _(advanced option)_ |

### Hang up

Ends the call, with an optional goodbye.

| Field | What it does |
| --- | --- |
| **Farewell audio** | Played before hanging up. |

## Documentation

### Note

Leaves an explanation for whoever edits the flow.

| Field | What it does |
| --- | --- |
| **Note text** | It is not executed: it is only visible on the canvas. |
