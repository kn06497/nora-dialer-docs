# Ajustes avanzados

Opciones generales de marcación, audio y acceso. Afectan a todo el sistema.

**Cómo llegar:** **Ajustes › Ajustes avanzados**.

![Ajustes de marcación y audio del sistema](/img/es/avanzados.webp)

::: warning Cambia una cosa a la vez
Los valores iniciales sirven para la mayoría. Anota el anterior y prueba con una llamada.
:::

## Marcación

| Campo | Para qué sirve |
| --- | --- |
| **Filtro de marcación manual** | Reglas separadas por guion que limpian el número antes de marcar: DO (solo dígitos), DPO (dígitos y +), DLO (dígitos y letras), DLPO (dígitos, letras y +), L1 y L0 (quitar un 1 o un 0 inicial), R10 (últimos 10 dígitos). Ejemplo: DO-L0. Vacío = apagado. |
| **Filtro de marcación a 3 vías** | Mismas reglas, para los números que el agente marca al transferir o llamar a tres vías. |
| **Quitar prefijo del número** | Texto que se quita al inicio de los números marcados a mano (por ejemplo 593 o 0). Deja el campo vacío para conservar el prefijo. |
| **Mensaje cuando falla la marcación** | El mensaje propio es el contenedor FAILED_DIAL_MESSAGE_OVERRIDE; sin él, el agente ve el error de marcación original. |
| **Permitir ocultar el botón de colgar** | Habilita la opción por campaña (sección de abajo). Con esto apagado ninguna campaña oculta el botón. |

## Alertas del navegador

| Campo | Para qué sirve |
| --- | --- |
| **Sonido al llegar una llamada** | Reproduce el sonido de la campaña (o del grupo de entrada) cuando entra una llamada. |
| **Sonido con la pantalla oculta** | Se repite mientras el agente tiene la pantalla de Nora oculta o en otra ventana. |
| **Intervalo en segundos** | 0 = apagado. Si se usa, mínimo 5 segundos. |
| **Volumen (%)** | Ajusta el valor según tu operación. |
| **Notificaciones a los agentes** | Muestra los avisos (y el confeti) que el supervisor programa para los agentes. |

## Registros de llamadas

| Campo | Para qué sirve |
| --- | --- |
| **Registrar las llamadas automáticas sin respuesta** | Guarda en una tabla aparte las llamadas del marcador automático que nadie contestó. |
| **Registrar las llamadas entrantes por número y agente** | Guarda el número de entrada, el grupo y el agente de cada llamada entrante en una tabla aparte. |
| **Registro ampliado de llamadas con error de red** | El nivel 3 cambia el estado con que queda el contacto: revisa tus reportes antes de usarlo. |

## Acceso al sistema

| Campo | Para qué sirve |
| --- | --- |
| **Límite de agentes por campaña** | Habilita el límite por campaña (sección de abajo). |
| **Expulsar sesiones previas al entrar** | Al iniciar sesión el agente, saca a quien siga conectado a su misma conferencia. |
| **Largo mínimo de contraseña** | Se aplica al crear y cambiar contraseñas en el panel. Nunca baja de 4 caracteres. |
| **Verificación en dos pasos: horas de validez** | 0 = apagada. El agente confirma un código y no lo vuelve a pedir durante estas horas. |
| **Verificación en dos pasos: contenedor** | Contenedor de configuración con los métodos (correo, llamada, SMS). Si se activa sin un contenedor válido, nadie podría entrar: el guardado se rechaza. |

## Por campaña

Al final eliges una campaña y ajustas estas opciones solo para ella:

| Campo | Para qué sirve |
| --- | --- |
| **Ocultar el botón de colgar** | Requiere el permiso general de arriba. |
| **Al colgar, enviar la llamada a** | Nada: colgar normalmente · Un mensaje grabado · Una extensión · Un grupo de entrada · Un menú de llamadas |
| **Destino** | Nombre del mensaje, número de extensión, id del grupo o id del menú, según el destino elegido. |
| **La encuesta posterior tiene prioridad** | Sí (la encuesta primero) · No (usar el destino) |
| **Sonido de llamada entrante** | Ajusta el valor según tu operación. |
| **Volumen (%)** | Ajusta el valor según tu operación. |
| **Máximo de agentes conectados** | 0 = sin límite. Requiere el permiso general de arriba. |
