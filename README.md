# Cloudbytes Networks website

Static, responsive website for `cloudbytes-networks.com`.

## Preview locally

From this folder, run:

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

Upload this folder's contents to the web root for `cloudbytes-networks.com`. No build step is required.

## Before going live

- Replace `https://cloudbytes-networks.com/client-portal` and `/admin-portal` with actual portal links if different.
- Connect the submission handler in `assets/app.js` to the chosen application backend/API. It currently performs client-side validation and shows a confirmation only.
- Update the support email and social-media destination where needed.

## Portal database

The local portal database is in [`database/cloudbytes.db`](database/cloudbytes.db). See [`database/README.md`](database/README.md) for how to open it and how each portal feature maps to its tables.
