# Arquitectura

Resumen de los componentes, para quien evalúa o administra la plataforma.

```text
 Agentes y supervisores            Clientes
   (navegador, HTTPS)          (teléfono, WhatsApp)
          │                             │
          ▼                             ▼
 ┌──────────────────┐        ┌────────────────────┐
 │  Servidor web    │◄──────►│  Servidor de voz   │
 │  panel, consola  │        │  Asterisk, marcador│
 │  y reportes      │        │  y asistente       │
 └────────┬─────────┘        └────────────────────┘
          ▼
 ┌──────────────────┐
 │  Base de datos   │
 └──────────────────┘
```

| Componente | Qué hace |
| --- | --- |
| Panel y consola | Aplicación web. No se instala nada en los equipos. |
| Telefonía | Asterisk y VICIdial hacen y reciben las llamadas. |
| Teléfono web | El agente habla desde el navegador, con audio cifrado. |
| Tiempo real | Envía los cambios al instante a las pantallas abiertas. |
| Asistente virtual | Ejecuta los flujos publicados en cada servidor de voz. |
| Canales digitales | Conecta con los proveedores de WhatsApp. |
| Análisis de conversaciones | Transcribe en tus servidores, sin enviar el audio a terceros. |
| Base de datos | MariaDB con clientes, llamadas y configuración. |

## Formas de instalarlo

- **Un servidor:** todo junto. Adecuado para empezar y para equipos pequeños.
- **Clúster:** web y base de datos por un lado, voz por otro. Recomendado cuando crece el número de llamadas simultáneas.

## Servicios externos opcionales

Solo se usan si los configuras: WhatsApp (Meta o 360dialog), Azure Speech para la voz sintetizada, un proveedor de IA para el asistente y un almacenamiento (NAS, carpeta de red o S3) para las grabaciones.
