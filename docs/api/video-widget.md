# Videollamada en tu página web

Muestra la [Videoasistencia](/inbound/video) dentro de tu propia página, para que el cliente hable por video sin salir de ella.

![Videollamada dentro de una página web](/img/es/video-incrustado.webp)

_Las personas de la captura son ilustraciones._

::: warning Pensada para dispositivos tuyos
Cada acceso admite **una videollamada a la vez** y su credencial se guarda en el navegador. Sirve para la web que muestras en tus tablets, tótems o computadores de tienda. No sirve para una web pública con muchos visitantes: cada uno tendría que escribir una credencial.
:::

## Dónde se obtiene

**No se descarga ni se instala nada en tu página.** El componente ya viene con el módulo de video y lo sirve tu propio Nora. Solo necesitas dos cosas:

| Qué | Dónde está |
| --- | --- |
| **La dirección** | En **Atención entrante › Videoasistencia**, el enlace **Abrir plugin de Videoasistencia**. Es la que va en el código de abajo |
| **La credencial** | En esa misma pantalla, al [registrar un acceso](/inbound/video#_2-registrar-cada-dispositivo) |

Al actualizar Nora, el componente se actualiza solo.

## Antes de empezar

1. El módulo de video debe estar [instalado](/inbound/video#que-hace-falta) y la campaña [habilitada](/inbound/video#_1-habilitar-la-campana).
2. Registra un [acceso](/inbound/video#_2-registrar-cada-dispositivo) por cada dispositivo y copia su credencial.
3. Tu página debe abrirse por **HTTPS**.

## Insertarla

Pega esto donde quieras que aparezca, con la dirección de tu Nora:

```html
<iframe
  src="https://nora.example.com/videoasistencia/"
  allow="camera; microphone; autoplay"
  title="Videollamada"
  style="width:100%;height:610px;border:0;border-radius:14px">
</iframe>
```

| Parte | Para qué sirve |
| --- | --- |
| `src` | La página de Videoasistencia de tu Nora |
| `allow` | Deja usar la cámara, el micrófono y el sonido. **Sin esto no funciona** |
| `height` | Con 610 px se ve completa en un computador. En un celular usa unos 1000 px |

## Primera vez en cada dispositivo

1. Abre **tu página**, no la de Nora.
2. Pega la credencial en el recuadro y pulsa **Guardar**.
3. Inicia una videollamada de prueba y permite la cámara y el micrófono.

::: tip La credencial se guarda por página
Si ya la habías guardado abriendo Nora directamente, tendrás que ponerla otra vez dentro de tu página: el navegador las guarda por separado.
:::

La credencial no se puede enviar en la dirección ni escribir en el código. Es a propósito: quedaría a la vista de cualquiera.

## Solo un botón

Si prefieres no incrustarla, pon un enlace que la abra en otra pestaña. No necesita `allow`:

```html
<a href="https://nora.example.com/videoasistencia/" target="_blank" rel="noopener">Hablar por video</a>
```

## Apariencia

Usa el logotipo y los colores de la [marca](/settings/branding) de tu Nora. Tu página no puede cambiar su diseño ni recibe avisos de lo que pasa en la videollamada.

## Si algo falla

| Qué pasa | Qué revisar |
| --- | --- |
| No pide la cámara o dice que la permitas | Falta `allow="camera; microphone; autoplay"`, o el permiso se negó antes |
| «Abre Videoasistencia por HTTPS…» | Tu página se abrió por HTTP |
| Vuelve a pedir la credencial | El navegador está en modo incógnito o borra los datos al cerrar |
| No se oye al asesor | Pulsa **Activar sonido** |

Los demás mensajes están en [Videoasistencia](/inbound/video#si-algo-falla).
