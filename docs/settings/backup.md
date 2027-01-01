# Almacenamiento de grabaciones

Guarda las grabaciones en otros equipos o en la nube y libera espacio en el servidor. Se siguen escuchando igual desde Nora.

**Cómo llegar:** **Ajustes › Almacenamiento de grabaciones**. Solo lo ve el nivel 9.

![Dos almacenamientos al día, horario de copia y limpieza](/img/es/respaldo.webp)

Recién instalado no copia ni borra nada: empieza cuando agregas el primer almacenamiento.

## Agregar un almacenamiento

1. Selecciona **Agregar almacenamiento**.
2. Pega la **Ruta** tal como la muestra tu equipo. Nora reconoce qué es.
3. Escribe el usuario y la contraseña, si los pide.
4. Selecciona **Conectar**. Se prueba antes de guardarlo; si algo falla, dice qué es.

![La ruta pegada se reconoce como una carpeta de Windows o NAS](/img/es/respaldo_agregar.webp)

| Ruta | Qué es | Qué necesitas |
| --- | --- | --- |
| `\\192.168.1.50\grabaciones` | Carpeta de Windows o NAS (SMB) | Un usuario con permiso de escritura. Si es de un dominio: `DOMINIO\usuario`. |
| `192.168.1.50:/volume1/grabaciones` | Carpeta de red (NFS) | Autorizar en el NAS la IP que indica la pantalla, con lectura y escritura. |
| `https://s3.us-east-1.amazonaws.com/contenedor` | Nube (S3): Amazon, Wasabi, Backblaze, MinIO… | Un contenedor ya creado y sus dos claves. |
| `/mnt/grabaciones` | Otro disco del servidor | El disco ya conectado al servidor. |

Puedes añadir una carpeta al final, como `\\192.168.1.50\grabaciones\nora`. En SMB y en la nube se crea sola; en NFS debe existir.

::: tip No sirven
Google Drive, OneDrive ni Dropbox, ni una letra de unidad de Windows como `Z:\`. Usa la ruta de red.
:::

## Usar varios a la vez

Cada grabación se copia en **todos** los que estén activos. Si uno no responde, los demás siguen recibiendo copias y el audio se escucha desde otro.

| Estado | Qué significa |
| --- | --- |
| **Al día** | Tiene todas las grabaciones. |
| **Faltan** | Le quedan copias pendientes. Avanza en el horario de copia. |
| **No responde** | No se pudo conectar. Nora lo vuelve a intentar cada minuto. |
| **En pausa** | No recibe copias nuevas. Las que tiene se siguen escuchando. |

En el menú **⋯** de cada uno puedes cambiar el usuario o la clave, pausarlo o quitarlo. Quitarlo no borra sus archivos, y no se permite mientras tenga grabaciones que no están en otro lugar.

### Cambiar de NAS

1. Agrega el nuevo. Recibe también las grabaciones antiguas, aunque ya no estén en el servidor.
2. Espera a que diga **Al día**.
3. Quita el anterior.

## Liberar espacio en el servidor

| Campo | Para qué sirve |
| --- | --- |
| **Copiar desde las / hasta las** | Fuera del horario de llamadas la copia no les quita internet. La misma hora en ambos copia todo el día. |
| **Días que se guardan en el servidor** | Mínimo 7. Las más antiguas quedan solo en el almacenamiento. Con 0 no sale ninguna. |
| **Días que se guardan en el almacenamiento** | Con 0 se conservan siempre. Vale para todos. |

La limpieza es de madrugada, entre la 1:00 y las 6:00. Una grabación sale del servidor solo cuando **todos** los almacenamientos activos la tienen completa. Un límite nuevo pide confirmación y empieza dos días después.

::: warning Si uno va a estar apagado varios días
Ponlo en pausa. Mientras uno activo no responde, ninguna grabación sale del servidor y el disco sigue llenándose.
:::

::: danger Ten más de una copia
Con un solo almacenamiento, cuando la grabación sale del servidor esa copia es la única. Agrega otro o respalda ese equipo. El registro de la llamada y su transcripción siempre se conservan en el servidor.
:::

## Traer grabaciones de vuelta

Para escucharlas no hace falta. Úsalo si vas a desconectar el almacenamiento un tiempo: en **Traer de vuelta al servidor** elige el día y, si quieres, el nombre. Se quedan 7 días en el servidor.

## Si algo falla

| Mensaje | Qué revisar |
| --- | --- |
| No se pudo conectar con el almacenamiento | Que el equipo esté encendido y que el servidor llegue a él por la red. |
| No acepta el usuario o la clave | El usuario, la contraseña y que tenga permiso de escritura en la carpeta. |
| El NAS no autoriza la IP de este servidor | Los permisos de NFS de esa carpeta en el NAS. |
| Esa carpeta no existe en el equipo | El nombre con el que está compartida. |
| El almacenamiento no tiene espacio | Libera espacio en ese equipo. |

Si al escuchar una grabación aparece un aviso de que el almacenamiento no responde, el audio sigue guardado: vuelve a intentarlo cuando el equipo esté encendido.
