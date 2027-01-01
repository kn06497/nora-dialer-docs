# Cargar clientes

**Cómo llegar:** **Clientes › Cargar clientes**.

![Primer paso de la carga: destino y archivo](/img/es/importar.webp)

## Preparar el archivo

Sirve un CSV, XLS o XLSX de hasta 50 MB, con una fila de títulos y una columna por dato. Solo el teléfono es obligatorio. En Excel se lee la primera hoja.

Este es un archivo bien hecho:

```csv
Celular,Nombres,Apellidos,Fecha de nacimiento,Género,Ciudad,Correo
0990000001,Ana,Pérez,03/02/1980,Femenino,Guayaquil,ana@ejemplo.com
0990000002,Luis,Mora,15/12/1975,Masculino,Quito,luis@ejemplo.com
```

El CSV puede separar las columnas con coma, punto y coma o tabulación.

::: warning Da formato de texto a la columna del teléfono
Si Excel la trata como número, quita el cero inicial y cambia los números largos a algo como `5.93991E+11`. Esos dígitos se pierden y el teléfono ya no se puede recuperar desde ese archivo.

1. Selecciona la columna **antes** de pegar los teléfonos.
2. En **Inicio › Número**, elige **Texto**.
3. Pega los teléfonos y guarda.
:::

## Subir el archivo

1. **Elige el destino.** **Lista existente** agrega a una base que ya tienes; **Crear una lista nueva** pide nombre y campaña.
2. **Arrastra el archivo** y selecciona **Preparar archivo**.
3. **Revisa las columnas** que se asignaron solas y completa las que falten.
4. **Elige las opciones** de duplicados y limpieza.
5. Selecciona **Importar contactos**.

## Asignar las columnas

![Columnas del archivo asignadas a los datos del cliente](/img/es/importar_columnas.webp)

Arriba ves las primeras filas del archivo. Nora asigna sola las columnas con nombres conocidos, sin importar mayúsculas, tildes ni espacios:

| Dato | Títulos que reconoce |
| --- | --- |
| **Teléfono** | Teléfono, Celular, Móvil, Número, Teléfono 1, Celular 1, Teléfono celular, Número celular |
| **Nombre** | Nombre, Nombres, Nombre completo, Nombre cliente, Cliente |
| **Apellido** | Apellido, Apellidos |
| **Correo** | Correo, Correo electrónico, Mail, Email |
| **Teléfono alterno** | Teléfono 2, Celular 2, Teléfono alterno |
| **Dirección** | Dirección, Domicilio |
| **Ciudad** y **Provincia** | Ciudad, Provincia |
| **Código postal** | Código postal |
| **Género** | Género, Sexo |
| **Fecha de nacimiento** | Fecha de nacimiento, Fecha nacimiento, Nacimiento |
| **Comentarios** | Comentario, Observación, Nota, y sus plurales |

Los [campos personalizados](/customers/lists#campos-personalizados) de la base se asignan si la columna se llama igual. Lo que no necesites déjalo en **No importar**.

### Qué se guarda en cada dato

| Dato | Formatos que acepta |
| --- | --- |
| **Fecha de nacimiento** | `03/02/1980`, `03-02-1980`, `03.02.1980` o `1980-02-03`. El día va primero y el año lleva cuatro cifras. Si la fecha no existe, queda vacía y el cliente se carga igual. |
| **Género** | M, Masculino u Hombre; F, Femenino o Mujer. Cualquier otro valor queda como sin definir. |

### Código telefónico

Es el código del país de los teléfonos: 593 para Ecuador. Aparece el que está configurado en los [ajustes avanzados](/settings/advanced) y puedes cambiarlo en cada carga. Con él se calcula la hora del cliente, que decide cuándo se lo puede llamar si la [campaña tiene horario](/campaigns/general#horario). Si es incorrecto, podrías llamar fuera de hora.

Los clientes de países con varias zonas horarias entran con la hora del servidor, que se ajusta por la noche según la característica del número.

## Opciones

![Opciones de duplicados y limpieza](/img/es/importar_opciones.webp)

| Opción | Para qué sirve |
| --- | --- |
| **Omitir duplicados de la lista** | Descarta los teléfonos que ya están en la base de destino. |
| **Omitir duplicados de la campaña** | Los descarta si están en cualquier base de la campaña. |
| **Omitir duplicados del sistema** | Los descarta si están en cualquier base a la que tengas acceso. |
| **Quitar caracteres especiales** | Elimina guiones, paréntesis y puntos: `(099) 000-0004` se guarda como `0990000004`. |
| **Quitar ceros iniciales** | Úsala si tu proveedor marca sin ese cero. |
| **Quitar los dos primeros dígitos de cadenas de 12** | Recorta los dos primeros dígitos de los números de 12. |

Las opciones de duplicados también descartan los teléfonos repetidos dentro del archivo.

::: tip Usa siempre el mismo formato
Los duplicados se buscan por el número exacto: `0990000001` y `593990000001` cuentan como dos teléfonos distintos.
:::

## Revisar el resultado

La carga sigue en segundo plano. Puedes ir a otra sección y volver en la misma pestaña para ver el avance.

![Resultado con las filas que no se importaron](/img/es/importar_resultado.webp)

| Cifra | Qué cuenta |
| --- | --- |
| **Procesados** | Todas las filas del archivo. |
| **Importados** | Clientes que entraron en la base. |
| **No importados** | Filas rechazadas por su teléfono. |
| **Duplicados** | Filas que descartaron las opciones que elegiste. |

**Filas que no se importaron** muestra las primeras 50, con el número de fila del archivo (la 1 es la de títulos):

| Motivo | Cómo corregirlo |
| --- | --- |
| **No tiene teléfono** | Completa la celda. |
| **Excel recortó el número** | Da formato de texto a la columna y vuelve a copiar los teléfonos del origen. |
| **Tiene letras o símbolos** | Marca **Quitar caracteres especiales**. Si tiene letras, corrige la celda. |
| **Debe tener entre 2 y 18 dígitos** | Revisa si hay dos teléfonos en la misma celda. |

Los espacios y el signo `+` del inicio se quitan solos.

Para completar la carga, corrige el archivo y súbelo otra vez con **Omitir duplicados de la lista**: solo entrarán los clientes que faltaban.

## Si la carga se interrumpe

Los clientes se guardan en bloques de 2000, y cada bloque entra completo o no entra. Si aparece **Importación interrumpida**, los bloques anteriores ya están guardados. Sube el mismo archivo a la misma base con **Omitir duplicados de la lista** para cargar el resto.

## Archivos grandes

Una carga de 120 000 clientes en Excel suele tardar unos segundos. Las opciones de duplicados añaden algo de tiempo. Si el archivo pesa más de 50 MB, divídelo en varios.

## Agregar un solo cliente

Usa **Importación simple** para registrar contactos de uno en uno.

::: tip ¿Los clientes vienen de tu CRM?
Puede cargarlos solo, con la [API de carga de clientes](/api/leads).
:::
