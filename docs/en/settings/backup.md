# Recordings storage

Keep the recordings on other machines or in the cloud and free up space on the server. They are still played the same way from Nora.

**How to get there:** **Settings › Recordings storage**. Only level 9 sees it.

![Two storages up to date, copy schedule and cleanup](/img/en/respaldo.webp)

When just installed it copies and deletes nothing: it starts when you add the first storage.

## Adding a storage

1. Select **Add storage**.
2. Paste the path in **Route**, exactly as your machine shows it. Nora recognises what it is.
3. Type the user and password, if it asks for them.
4. Select **Connect**. It is tested before it is saved; if something fails, it says what.

![The pasted path is recognised as a Windows or NAS folder](/img/en/respaldo_agregar.webp)

| Route | What it is | What you need |
| --- | --- | --- |
| `\\192.168.1.50\recordings` | Windows or NAS folder (SMB) | A user allowed to write. From a domain: `DOMAIN\user`. |
| `192.168.1.50:/volume1/recordings` | Network folder (NFS) | Allow on the NAS the IP shown on the screen, to read and write. |
| `https://s3.us-east-1.amazonaws.com/bucket` | Cloud (S3): Amazon, Wasabi, Backblaze, MinIO… | An existing bucket and its two keys. |
| `/mnt/recordings` | Another disk of the server | The disk already connected to the server. |

You can add a folder at the end, such as `\\192.168.1.50\recordings\nora`. With SMB and the cloud it is created for you; with NFS it must exist.

::: tip These do not work
Google Drive, OneDrive and Dropbox, nor a Windows drive letter such as `Z:\`. Use the network path.
:::

## Using several at once

Each recording is copied to **all** the active ones. If one does not answer, the others keep receiving copies and the audio is played from another.

| Status | What it means |
| --- | --- |
| **Up to date** | It has every recording. |
| **Left** | It has copies pending. It moves forward during the copy hours. |
| **Not responding** | It could not be reached. Nora tries again every minute. |
| **Paused** | It receives no new copies. The ones it has can still be played. |

In the **⋯** menu of each one you can change the user or password, pause it or remove it. Removing it does not delete its files, and it is not allowed while it has recordings that are nowhere else.

### Changing to another NAS

1. Add the new one. It also receives the old recordings, even if they are no longer on the server.
2. Wait until it says **Up to date**.
3. Remove the previous one.

## Freeing space on the server

| Field | What it does |
| --- | --- |
| **Copy from / until** | Outside calling hours the copy does not take bandwidth from calls. The same hour in both copies all day. |
| **Days kept on the server** | At least 7. Older ones stay only in the storage. With 0 none of them leaves. |
| **Days kept in the storage** | With 0 they are kept for ever. It applies to all of them. |

The cleanup runs at night, between 1:00 and 6:00. A recording leaves the server only when **every** active storage has it whole. A new limit asks for confirmation and starts two days later.

::: warning If one will be off for several days
Pause it. While an active one does not answer, no recording leaves the server and the disk keeps filling up.
:::

::: danger Keep more than one copy
With a single storage, once the recording leaves the server that copy is the only one. Add another or back up that machine. The call record and its transcript always stay on the server.
:::

## Bringing recordings back

It is not needed to play them. Use it if you are going to disconnect the storage for a while: in **Bring back to the server** choose the day and, if you want, the name. They stay 7 days on the server.

## If something fails

| Message | What to check |
| --- | --- |
| Could not connect to the storage | That the machine is on and the server can reach it on the network. |
| It does not accept the user or password | The user, the password and that it may write in the folder. |
| The NAS does not allow the IP of this server | The NFS permissions of that folder on the NAS. |
| That folder does not exist on the machine | The name it is shared with. |
| The storage has no space | Free up space on that machine. |

If a notice says that the storage is not responding when you play a recording, the audio is still kept: try again when the machine is on.
