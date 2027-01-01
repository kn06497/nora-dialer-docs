# Teléfono dentro de tu CRM

Un teléfono pequeño de Nora que se coloca en tu CRM. El agente pulsa **Llamar** en la ficha del cliente, habla y registra el resultado **sin salir del CRM**.

![Teléfono de Nora dentro de un CRM](/img/es/crm-telefono.webp)

_El CRM de las capturas es inventado. El teléfono es la barra de arriba a la derecha._

Son dos piezas que trabajan juntas:

- **El teléfono**, que se incrusta en la página. Lleva el audio y muestra el estado.
- **La [API del agente](/api/agent)**, con la que el servidor de tu CRM da las órdenes: marcar, colgar y guardar el resultado.

Es para **marcación manual**. Mientras usa el teléfono del CRM, el agente está en pausa y no recibe llamadas automáticas ni entrantes.

## Qué muestra

![Estados del teléfono](/img/es/crm-estados.webp)

| Estado | Qué significa | Nombre para tu programa |
| --- | --- | --- |
| Gris · Conectando | Está abriendo la sesión | `LOGIN` |
| Verde · Disponible | Se puede llamar | `PAUSED` |
| Naranja · número | Está marcando | `DIALING` |
| Rojo · número y tiempo | En llamada | `INCALL` |
| Morado · Por calificar | La llamada terminó y falta guardar el resultado | `DISPO_PENDING` |
| Gris · Sesión cerrada | No hay sesión | `OFFLINE` |

El botón rojo **cuelga**. El de las flechas abre la [consola completa](#ver-la-consola-completa).

## Dónde se obtiene

**No se descarga ni se instala nada en tu CRM.** El teléfono lo sirve tu propio Nora y se muestra con el código de esta página. Solo necesitas una **clave**: la crea el administrador en el servidor de Nora con [`client-create`](/api/overview#dar-de-alta-un-sistema) y se la entrega a quien programa el CRM.

La dirección del teléfono no es fija: Nora entrega una nueva cada vez que el agente entra.

## Antes de empezar

| Dónde | Qué hace falta |
| --- | --- |
| **Tu CRM** | Abrirse por **HTTPS** y tener un servidor que pueda llamar a la API |
| **Nora** | Una clave para tu CRM, creada con [`client-create`](/api/overview#dar-de-alta-un-sistema) y **la dirección exacta** de tu CRM, por ejemplo `https://crm.example.com` |
| **El agente** | Usuario activo, con **Llamada manual** permitida, un teléfono asignado y acceso a la campaña |

::: warning La dirección debe coincidir
Solo esa dirección puede mostrar el teléfono. Si tu CRM también se abre con otro nombre o puerto, el navegador lo bloquea.
:::

## Ponerlo paso a paso

### 1. Tu servidor inicia la sesión

Cuando el agente entra al CRM, tu servidor llama a `login` y recibe dos cosas: el **token**, que se queda en tu servidor, y `embed_url`, que se envía a la página.

```bash
curl -s -X POST https://nora.example.com/api/v1/agent/login \
  -H "X-Nora-Client: $KEY" -H 'Content-Type: application/json' \
  -d '{"user":"1001","pass":"…","campaign":"VENTAS"}'
```

::: danger La clave y el token nunca van en la página
Quien los tenga puede llamar en nombre del agente. El navegador solo recibe `embed_url`, que sirve **una vez** y vence en **60 segundos**.
:::

### 2. La página muestra el teléfono

```html
<iframe id="nora" allow="microphone; autoplay" title="Teléfono"
        style="width:280px;height:40px;border:0"></iframe>

<script>
  // «/nora/…» son direcciones de tu servidor, que llama a la API de Nora.
  const pedir = (que, datos) => fetch('/nora/' + que, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos || {}),
  }).then((respuesta) => respuesta.json())

  pedir('login').then(({ embed_url }) => {
    document.getElementById('nora').src = embed_url
  })
</script>
```

La primera vez, el navegador pide permiso para el micrófono.

### 3. El botón Llamar

```html
<button id="llamar" disabled>Llamar</button>

<script>
  document.getElementById('llamar').onclick = () => pedir('dial', {
    phone_number: '0991234567',
    phone_code: '593',
    crm_ref: 'CLI-42',
  })
</script>
```

Tu servidor pasa esos datos a `POST /api/v1/agent/dial`. El teléfono marca en uno o dos segundos.

| Dato | Para qué sirve |
| --- | --- |
| `phone_number` | El número, como lo marcaría un agente |
| `phone_code` | El código del país. Si falta, se usa `1` |
| `crm_ref` | El número del cliente en tu CRM. Queda guardado en Nora y sirve para cruzar los reportes |

Nora busca el teléfono en las listas de la campaña. Si no está, crea el cliente en la lista de marcación manual.

### 4. Seguir la llamada

El teléfono avisa a tu página cada vez que cambia algo:

```html
<script>
  window.addEventListener('message', (aviso) => {
    if (aviso.origin !== 'https://nora.example.com') return
    if (!aviso.data || aviso.data.source !== 'nora-agent') return

    const { state, phone_number, lead_id } = aviso.data
    document.getElementById('llamar').disabled = state !== 'PAUSED'
    if (state === 'DISPO_PENDING') mostrarResultados()
  })
</script>
```

Comprueba siempre `origin`, para no hacer caso a mensajes de otra página. Desde el servidor puedes consultar lo mismo con `GET /api/v1/agent/status`.

### 5. Guardar el resultado

```bash
curl -s -X POST https://nora.example.com/api/v1/agent/disposition \
  -H "X-Nora-Client: $KEY" -H "Authorization: Bearer $T" -H 'Content-Type: application/json' \
  -d '{"status":"SALE"}'
```

`status` es uno de los [resultados de llamada](/settings/outcomes) de la campaña. Mientras falte, **el agente no puede hacer otra llamada**.

Para agendar una devolución, agrega la fecha:

```json
{ "status": "CALLBK", "callback_at": "2027-01-15 10:00:00", "comments": "Prefiere por la mañana" }
```

## Ver la consola completa

El botón de las flechas cambia la barra por la consola del agente, con la ficha, las transferencias y el resultado:

![Consola completa dentro del CRM](/img/es/crm-consola.webp)

El marco no cambia de tamaño solo: pon en tu CRM un botón que lo agrande, por ejemplo a toda la pantalla. El mismo botón, abajo a la izquierda, vuelve a la barra.

Sirve cuando hace falta algo que el CRM no ofrece, como transferir la llamada o llenar un formulario obligatorio de la campaña.

## Recomendaciones

- **Déjalo siempre visible.** Con `display:none` el navegador lo frena y las órdenes llegan tarde o no llegan.
- **Ponlo en una parte que no se recargue**, como la cabecera de una aplicación de una sola página. Si se recarga en plena llamada, la llamada se corta y queda sin resultado.
- **Al recargar**, pide una dirección nueva con `login` o `embed`. Si responde `session_active`, la sesión anterior aún no se cerró: espera hasta 75 segundos y reintenta.
- **Si el agente ya tiene Nora abierto** en otra pestaña, `login` responde `session: existing`. No muestres el teléfono: las órdenes se cumplen en esa pestaña.
- **Al salir del CRM**, llama a `logout`.

## Si algo falla

| Qué pasa | Qué revisar |
| --- | --- |
| El marco sale vacío o bloqueado | La dirección del CRM no es la que se registró con `client-create` |
| «El código del widget no es válido o ya se usó» | `embed_url` venció o se usó dos veces. Pide otra |
| Dice «Activa el audio» | Falta `allow="microphone; autoplay"`, o el navegador espera un clic. Abre la consola completa y actívalo |
| `agent_offline` al marcar | El teléfono no está abierto en la página |
| `agent_busy` al marcar | Hay una llamada en curso o falta guardar el resultado |
| Sigue en «Por calificar» después de guardar | La campaña exige un formulario. Abre la consola completa y complétalo |
| `last_dial` dice `not_executed` | El teléfono no tomó la orden en 15 segundos y se descartó. Vuelve a marcar |

La lista completa de errores está en la [API del agente](/api/agent#errores).
