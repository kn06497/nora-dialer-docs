# Importing customers

**How to get there:** **Customers › Import customers**.

![First import step: destination and file](/img/en/importar.webp)

## Preparing the file

Use a CSV, XLS or XLSX of up to 50 MB, with one header row and one column per item. Only the phone number is required. In Excel, the first sheet is read.

This is a well-made file:

```csv
Phone,First name,Last name,Date of birth,Gender,City,Email
0990000001,Ana,Pérez,03/02/1980,Female,Guayaquil,ana@example.com
0990000002,Luis,Mora,15/12/1975,Male,Quito,luis@example.com
```

A CSV can separate its columns with commas, semicolons or tabs.

::: warning Format the phone column as text
If Excel treats it as a number, it removes the leading zero and turns long numbers into something like `5.93991E+11`. Those digits are lost and the phone number can no longer be recovered from that file.

1. Select the column **before** pasting the phone numbers.
2. In **Home › Number**, choose **Text**.
3. Paste the phone numbers and save.
:::

## Uploading the file

1. **Choose the destination.** **Existing list** adds to a list you already have; **Create a new list** asks for a name and campaign.
2. **Drag the file** and select **Prepare file**.
3. **Check the columns** that were assigned automatically and complete the missing ones.
4. **Choose the options** for duplicates and cleaning.
5. Select **Import contacts**.

## Mapping the columns

![File columns assigned to the customer's data](/img/en/importar_columnas.webp)

The first rows of the file are at the top. Nora assigns the columns whose names it knows, regardless of capitals, accents or spaces:

| Data | Headers it recognizes |
| --- | --- |
| **Phone** | Phone, Phone number, and in Spanish Teléfono, Celular, Móvil, Número |
| **Name** | First name, Name, Nombre, Nombres, Cliente |
| **Last name** | Last name, Apellido, Apellidos |
| **Email** | Email, Mail, Correo |
| **Alternate phone** | Alt phone, Teléfono 2, Celular 2 |
| **Address** | Address1, Dirección, Domicilio |
| **City** and **Province** | City, Province, Ciudad, Provincia |
| **Postal code** | Postal code, Código postal |
| **Gender** | Gender, Género, Sexo |
| **Date of birth** | Date of birth, Fecha de nacimiento, Nacimiento |
| **Comments** | Comments, Comentarios, Observaciones, Notas |

The list's [custom fields](/en/customers/lists#custom-fields) are assigned if the column has the same name. Leave those you do not need as **Do not import**.

### What is stored for each item

| Data | Formats it accepts |
| --- | --- |
| **Date of birth** | `03/02/1980`, `03-02-1980`, `03.02.1980` or `1980-02-03`. The day comes first and the year has four digits. If the date does not exist it is left empty and the customer is loaded anyway. |
| **Gender** | M, Male, Masculino or Hombre; F, Female, Femenino or Mujer. Any other value is stored as undefined. |

### Dialing code

It is the country code of the phone numbers: 593 for Ecuador. It starts with the one configured in the [advanced settings](/en/settings/advanced) and you can change it for each import. It is used to work out the customer's local time, which decides when they can be called if the [campaign has a schedule](/en/campaigns/general#schedule). If it is wrong, you could call outside those hours.

Customers in countries with several time zones start with the server's time, which is adjusted overnight by the number's area code.

## Options

![Options for duplicates and cleaning](/img/en/importar_opciones.webp)

| Option | What it does |
| --- | --- |
| **Skip duplicates in the list** | Discards phone numbers already in the destination list. |
| **Skip duplicates in the campaign** | Discards them if they are in any list of the campaign. |
| **Skip duplicates in the system** | Discards them if they are in any list you have access to. |
| **Remove special characters** | Removes dashes, parentheses and dots: `(099) 000-0004` is stored as `0990000004`. |
| **Remove leading zeros** | Use it if your provider dials without that zero. |
| **Remove the first two digits of 12-digit strings** | Cuts the first two digits of 12-digit numbers. |

The duplicate options also discard phone numbers repeated inside the file.

::: tip Always use the same format
Duplicates are found by the exact number: `0990000001` and `593990000001` count as two different phone numbers.
:::

## Checking the result

The import continues in the background. You can go to another section and come back in the same tab to see its progress.

![Result with the rows that were not imported](/img/en/importar_resultado.webp)

| Figure | What it counts |
| --- | --- |
| **Processed** | Every row of the file. |
| **Imported** | Customers added to the list. |
| **Not imported** | Rows refused because of their phone number. |
| **Duplicates** | Rows discarded by the options you chose. |

**Rows that were not imported** shows the first 50, with the row number in the file (row 1 is the header):

| Reason | How to fix it |
| --- | --- |
| **It has no phone number** | Fill in the cell. |
| **Excel cut the number short** | Format the column as text and copy the phone numbers again from their source. |
| **It has letters or symbols** | Select **Remove special characters**. If it has letters, correct the cell. |
| **It must have between 2 and 18 digits** | Check whether there are two phone numbers in the same cell. |

Spaces and a leading `+` are removed automatically.

To complete the import, correct the file and upload it again with **Skip duplicates in the list**: only the missing customers will be added.

## If the import is interrupted

Customers are stored in blocks of 2000, and each block is stored whole or not at all. If **Import interrupted** appears, the earlier blocks are already stored. Upload the same file to the same list with **Skip duplicates in the list** to load the rest.

## Large files

An Excel import of 120,000 customers usually takes a few seconds. The duplicate options add some time. If the file is over 50 MB, split it into several.

## Adding a single customer

Use **Simple import** to register contacts one at a time.

::: tip Do the customers come from your CRM?
It can load them by itself, with the [customer loading API](/en/api/leads).
:::
