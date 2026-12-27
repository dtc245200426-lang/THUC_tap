Set-Location (Join-Path $PSScriptRoot "..")

New-Item -ItemType Directory -Path nginx/certs -Force | Out-Null

if (
    (Test-Path nginx/certs/localhost.crt) -and
    (Test-Path nginx/certs/localhost.key)
) {
    Write-Host "TLS certificates already exist"
    exit 0
}

$certDir = (Resolve-Path nginx/certs).Path

docker run --rm -v "${certDir}:/certs" alpine:3.22 sh -c 'apk add --no-cache openssl && openssl req -x509 -nodes -newkey rsa:2048 -days 365 -keyout /certs/localhost.key -out /certs/localhost.crt -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"'

if ($LASTEXITCODE -ne 0) {
    throw "TLS certificate generation failed"
}

Write-Host "TLS certificates generated"
