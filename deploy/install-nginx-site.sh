#!/usr/bin/env bash
# Instala APENAS o virtual host do suaarquiteta.com — não remove outros sites.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=project.config.sh
source "${SCRIPT_DIR}/project.config.sh"

NGINX_AVAILABLE="/etc/nginx/sites-available/${PROJECT_NAME}"
NGINX_ENABLED="/etc/nginx/sites-enabled/${PROJECT_NAME}"
TEMPLATE="${SCRIPT_DIR}/nginx-suaarquiteta.conf"
HEADERS="${SCRIPT_DIR}/nginx-security-headers.conf"

if [ ! -f "${TEMPLATE}" ] || [ ! -f "${HEADERS}" ]; then
  echo "Erro: templates Nginx não encontrados em ${SCRIPT_DIR}"
  exit 1
fi

echo "==> Instalando site Nginx estático: ${PROJECT_DOMAIN}"
mkdir -p /etc/nginx/snippets
cp "${HEADERS}" /etc/nginx/snippets/suaarquiteta-security-headers.conf
cp "${TEMPLATE}" "${NGINX_AVAILABLE}"
ln -sf "${NGINX_AVAILABLE}" "${NGINX_ENABLED}"

echo "==> Validando configuração global do Nginx (todos os sites)..."
nginx -t

echo "==> Recarregando Nginx (sem derrubar conexões ativas)..."
systemctl reload nginx

echo "✓ Site ${PROJECT_NAME} instalado."
echo "  Domínio: ${PROJECT_DOMAIN}, ${PROJECT_WWW}"
echo "  Pasta: ${PROJECT_DEPLOY_PATH}"
echo "  Logs: /var/log/nginx/${PROJECT_NAME}.*.log"
