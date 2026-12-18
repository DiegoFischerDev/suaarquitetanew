#!/usr/bin/env bash
# Cria a pasta isolada do site estático — não altera Nginx nem outros apps.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=project.config.sh
source "${SCRIPT_DIR}/project.config.sh"

echo "==> Criando pasta isolada do projeto..."
mkdir -p "${PROJECT_DEPLOY_PATH}"

echo "✓ Pasta pronta para ${PROJECT_NAME}."
echo "  Pasta: ${PROJECT_DEPLOY_PATH}"
