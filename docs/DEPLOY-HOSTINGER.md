# Deploy — GitHub + Hostinger VPS + suaarquiteta.com

Guia para publicar o site estático **Sua Arquiteta** na VPS da Hostinger com deploy automático via GitHub Actions.

---

## Visão geral

```
Seu Mac  →  git push  →  GitHub  →  GitHub Actions  →  VPS Hostinger  →  Nginx  →  suaarquiteta.com
```

- O site é HTML, CSS, JS e imagens na pasta `site/`
- O GitHub Actions empacota esses arquivos e envia por SSH
- O Nginx serve os arquivos estáticos
- Não há build de Node.js nem processo PM2 para este projeto

---

## Pré-requisitos

- [ ] Conta no [GitHub](https://github.com)
- [ ] VPS Hostinger com acesso SSH
- [ ] Domínio `suaarquiteta.com` apontando para a VPS
- [ ] Git instalado no Mac (`git --version`)

---

## Secrets no GitHub

No repositório → **Settings** → **Secrets and variables** → **Actions**:

| Secret | Exemplo | Descrição |
|--------|---------|-----------|
| `VPS_HOST` | `72.60.45.216` | IP da VPS |
| `VPS_USER` | `root` | Usuário SSH |
| `VPS_SSH_KEY` | chave privada do deploy | Chave privada inteira |
| `VPS_PORT` | `22` | Porta SSH |
| `VPS_DEPLOY_PATH` | `/var/www/suaarquiteta` | Pasta pública do site |

O secret antigo `VPS_APP_PORT` não é mais usado.

---

## Fluxo do dia a dia

```bash
# 1. Edite os arquivos em site/
# 2. Confira localmente, por exemplo:
python3 -m http.server 4173 --directory site

# 3. Commit e push
git add .
git commit -m "Atualizar site"
git push origin main
```

O workflow **Deploy to Hostinger VPS** publica o conteúdo de `site/`, atualiza o Nginx deste domínio e remove o processo PM2 antigo do Next.js, se ainda existir.

---

## Verificar na VPS

```bash
ssh root@SEU_IP_DA_VPS
ls /var/www/suaarquiteta
curl -I https://suaarquiteta.com
tail -f /var/log/nginx/suaarquiteta.error.log
```

---

## Arquivos de deploy

| Arquivo | Função |
|---------|--------|
| `.github/workflows/deploy.yml` | Pipeline CI/CD |
| `deploy/apply-static-site.sh` | Publica os arquivos e recarrega o Nginx |
| `deploy/nginx-suaarquiteta.conf` | Virtual host estático |
| `deploy/nginx-security-headers.conf` | Cabeçalhos de segurança e CSP |
| `site/` | Código do site publicado |

---

## Observações

- Canonical, sitemap e robots usam `https://suaarquiteta.com`.
- URLs sem `.html` (ex.: `/projetos`) são resolvidas pelo Nginx para o arquivo correspondente.
- `suaarquiteta.com.br` continua em outro serviço e não é alterado por este deploy.
