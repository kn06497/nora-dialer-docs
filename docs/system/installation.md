# Requisitos e instalación

La instalación la realiza el equipo de Nora o un integrador autorizado. Esta página resume lo que debes preparar.

## Servidor

- ViciBox 12 o 13, instalado y funcionando, en un servidor físico o virtual.
- Procesador, memoria y disco según tus agentes, la marcación y la transcripción. Pide el dimensionamiento a tu integrador.
- Espacio para grabaciones y un destino para su respaldo.

## Red

- Un nombre de dominio para el panel, y otro para la voz si usas clúster.
- Un certificado TLS válido. Puede ser propio o de Let's Encrypt, con renovación automática.
- Acceso a Internet durante la instalación.
- Una troncal SIP de tu proveedor de telefonía.

::: warning Seguridad
Expón a Internet solo lo que necesitan los usuarios y tu proveedor de telefonía. La base de datos y los servicios internos deben quedar accesibles únicamente entre los servidores.
:::

## Llamadas por WhatsApp

Solo si vas a usar [llamadas por WhatsApp](/whatsapp/calls):

- La central debe recibir de Internet TCP 5061 (señalización) y UDP 10000-20000 (audio), y poder salir por TCP 5061.
- Su dominio necesita un certificado público, como los de Let's Encrypt. Uno autofirmado no sirve.
- Si está detrás de un router o cortafuegos, el instalador necesita su IP pública. Sin ella la llamada conecta, pero no hay audio.

Limita TCP 5061 a las redes de Meta si tu cortafuegos lo permite.

## Puestos de trabajo

| Elemento | Recomendación |
| --- | --- |
| Navegador | Chrome, Edge o Firefox actualizados. |
| Audio | Auriculares con micrófono, de preferencia USB. |
| Red | Conexión estable, mejor por cable que por Wi-Fi. |

## Cómo es el proceso

1. Se confirma el dominio, el certificado y el tipo de instalación.
2. Un instalador único prepara la base de datos, la web, la telefonía y los servicios.
3. Al terminar, comprueba cada componente y avisa si algo falla.
4. Se instala la [licencia](/settings/license) y se crea el primer administrador.
5. Se prueba una llamada saliente, una entrante y la grabación.

Las actualizaciones usan el mismo instalador y conservan la configuración. Haz un respaldo antes.
