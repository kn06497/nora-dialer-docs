# Detección de buzón de voz

Distingue si contestó una persona o una contestadora, para no pasar buzones a los agentes.

**Cómo llegar:** **Ajustes › Detección de buzón de voz**.

![Perfil del detector y sus parámetros](/img/es/amd.webp)

## Elegir un perfil

| Campo | Para qué sirve |
| --- | --- |
| **Conservador** | Espera más antes de decidir: menos errores, más demora. |
| **Balanceado** | Equilibrio entre rapidez y precisión. Recomendado. |
| **Agresivo** | Decide rápido: ahorra tiempo, pero puede equivocarse más. |

1. Elige un perfil. Rellena los parámetros por ti.
2. Selecciona **Guardar y aplicar**.
3. Activa la detección en la [campaña](/campaigns/dialing), en **Detección de contestadora**.

El cambio llega a los servidores de voz en alrededor de un minuto. Más abajo ves los resultados de los últimos 7 y 30 días, y puedes restaurar una configuración anterior.

::: warning Tiene un costo
El análisis agrega una pausa al inicio de la llamada y a veces confunde a una persona con un buzón. Empieza con **Balanceado**, escucha algunas grabaciones y ajusta.
:::
