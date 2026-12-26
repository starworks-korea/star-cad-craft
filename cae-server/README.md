# Starworks CAE server (swserve) — Google Cloud Run install bundle

Executables only (no source). The bundle holds `swserve` (the MCP connector + result pages server, static Linux x86-64),
the Starworks solvers from the public package 0.5.0 (`swtherm`, `swstep`, `swshow`, `swfrac`, `swnl`, `swrtm`),
a `Dockerfile` and `deploy.sh`.

Install (Google Cloud Shell, project selected):

```
curl -sL https://github.com/starworks-korea/star-cad-craft/raw/main/cae-server/swserve-cloudrun-0.2.0.tar.gz | tar xz && bash bundle/deploy.sh <your domain or ->
```

`deploy.sh` enables the APIs, makes a storage bucket (objects deleted after 31 days), asks once for a new admin
password (kept in Secret Manager), deploys Cloud Run `swserve` (asia-northeast1, at most 1 instance, 2 vCPU, 2 GiB),
adds a 10 USD budget alert and maps the domain. Pages: `/` `/docs` `/privacy`, connector address `/mcp`.

Use is subject to the Starworks terms (direct use free; redistribution and commercial services by agreement).
