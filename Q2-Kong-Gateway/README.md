# Kong API Gateway — Rate Limiting & Request Size Limiting

## Overview

This setup demonstrates **Kong API Gateway** in DB-less (declarative) mode with two plugins:

1. **Rate Limiting** — Limits requests to **5 per minute**
2. **Request Size Limiting** — Limits request body to **1 KB**

## Prerequisites

- Docker Desktop installed and running

## Setup

```bash
cd Q2-Kong-Gateway
docker compose up -d
```

Wait ~10 seconds for Kong to start, then verify:

```bash
curl http://localhost:8001/status
```

## Testing Rate Limiting

The rate limiting plugin is configured to allow **5 requests per minute**.

```bash
# Send requests — first 5 will succeed
curl -i http://localhost:8000/mock/get

# Check the rate limit headers in the response:
# X-RateLimit-Limit-Minute: 5
# X-RateLimit-Remaining-Minute: 4
```

After 5 requests within a minute, the 6th request will return:

```
HTTP/1.1 429 Too Many Requests
{
  "message": "API rate limit exceeded"
}
```

### Quick test script (PowerShell)

```powershell
# Send 7 requests rapidly to trigger rate limiting
for ($i = 1; $i -le 7; $i++) {
    Write-Host "Request $i :" -NoNewline
    $response = Invoke-WebRequest -Uri "http://localhost:8000/mock/get" -Method GET -UseBasicParsing
    Write-Host " Status: $($response.StatusCode)"
}
```

## Testing Request Size Limiting

The request size limiting plugin is configured to allow a maximum body size of **1 KB**.

```bash
# Small request (succeeds)
curl -i -X POST http://localhost:8000/mock/post \
  -H "Content-Type: application/json" \
  -d '{"name":"test"}'

# Large request (fails — over 1 KB)
curl -i -X POST http://localhost:8000/mock/post \
  -H "Content-Type: application/json" \
  -d '{"data":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}'
```

The oversized request returns:

```
HTTP/1.1 413 Request Entity Too Large
{
  "message": "Request size limit exceeded"
}
```

## Cleanup

```bash
docker compose down
```

## Configuration Reference

See `kong.yml` for the full declarative configuration. Key settings:

| Plugin | Setting | Value |
|--------|---------|-------|
| rate-limiting | minute | 5 |
| rate-limiting | policy | local |
| request-size-limiting | allowed_payload_size | 1 |
| request-size-limiting | size_unit | kilobytes |
