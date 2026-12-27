# Cargar clientes

**Cómo llegar:** **Clientes › Cargar clientes**.

![Primer paso de la carga: destino y archivo](/img/es/importar.webp)

## Subir un archivo

1. **Elige el destino.** **Lista existente** agrega a una base que ya tienes; **Crear una lista nueva** pide nombre y campaña.
2. **Arrastra el archivo** CSV, XLS o XLSX, de hasta 50 MB, y selecciona **Preparar archivo**.
3. **Asigna las columnas.** Indica cuál contiene el teléfono, que es obligatorio, y a qué dato corresponde cada una de las demás. Las que no necesites déjalas en **No importar**.
4. **Elige las opciones** de limpieza y duplicados.
5. Selecciona **Importar contactos**.

La carga sigue en segundo plano. Al terminar verás cuántos se importaron y cuántos se descartaron por estar repetidos.

## Opciones

| Campo | Para qué sirve |
| --- | --- |
| **Omitir duplicados de la lista** | Descarta los teléfonos que ya están en la base de destino. |
| **Omitir duplicados de la campaña** | Los descarta si están en cualquier base de la campaña. |
| **Omitir duplicados del sistema** | Los descarta si están en cualquier base. |
| **Quitar caracteres especiales** | Elimina espacios, guiones y paréntesis del teléfono. |
| **Quitar ceros iniciales** | Úsala si tu proveedor marca sin ese cero. |

::: tip Prepara el archivo
Deja una fila de títulos y una columna por dato. En Excel, da formato de texto a la columna del teléfono para no perder los ceros iniciales.
:::

## Agregar un solo cliente

Usa **Importación simple** para registrar contactos de uno en uno.

::: tip ¿Los clientes vienen de tu CRM?
Puede cargarlos solo, con la [API de carga de clientes](/api/leads).
:::
