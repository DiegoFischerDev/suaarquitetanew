#!/usr/bin/env bash
# Publica o site estático e aponta o Nginx deste domínio para os arquivos.
# Não altera virtual hosts de outros projetos.
set -euo pipefail

DEPLOY_PATH="${1:-/var/www/suaarquiteta}"
RELEASE_TAR="${2:-/tmp/release.tar.gz}"
NGINX_SRC_DIR="${3:-/tmp/suaarquiteta-nginx}"

if [ ! -f "${RELEASE_TAR}" ]; then
  echo "Erro: pacote não encontrado em ${RELEASE_TAR}"
  exit 1
fi

if [ ! -f "${NGINX_SRC_DIR}/nginx-suaarquiteta.conf" ] || [ ! -f "${NGINX_SRC_DIR}/nginx-security-headers.conf" ]; then
  echo "Erro: arquivos Nginx não encontrados em ${NGINX_SRC_DIR}"
  exit 1
fi

RELEASE_DIR="$(mktemp -d /tmp/suaarquiteta-release.XXXXXX)"
cleanup() { rm -rf "${RELEASE_DIR}"; }
trap cleanup EXIT

tar -xzf "${RELEASE_TAR}" -C "${RELEASE_DIR}"
test -f "${RELEASE_DIR}/index.html"

mkdir -p "${DEPLOY_PATH}"
rsync -a --delete "${RELEASE_DIR}/" "${DEPLOY_PATH}/"

mkdir -p /etc/nginx/snippets
cp "${NGINX_SRC_DIR}/nginx-security-headers.conf" /etc/nginx/snippets/suaarquiteta-security-headers.conf
cp "${NGINX_SRC_DIR}/nginx-suaarquiteta.conf" /etc/nginx/sites-available/suaarquiteta
ln -sf /etc/nginx/sites-available/suaarquiteta /etc/nginx/sites-enabled/suaarquiteta

nginx -t
systemctl reload nginx

if command -v pm2 >/dev/null 2>&1; then
  if pm2 describe suaarquiteta >/dev/null 2>&1; then
    pm2 delete suaarquiteta
    pm2 save || true
  fi
fi

rm -f "${RELEASE_TAR}"
echo "✓ Site estático publicado em ${DEPLOY_PATH}"
