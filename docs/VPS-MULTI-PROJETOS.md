# VPS com vários projetos — organização

Este servidor já hospeda outros sites. O **suaarquiteta** foi configurado para **não misturar** com eles.

---

## Regra de ouro

Cada projeto = recursos isolados:

| Recurso | suaarquiteta | Outro projeto (exemplo) |
|---------|--------------|-------------------------|
| Pasta | `/var/www/suaarquiteta` | `/var/www/outro-site` |
| Nginx | `/etc/nginx/sites-available/suaarquiteta` | arquivo próprio |
| Tipo | site estático (HTML) | Node, PHP, estático etc. |

O Nginx roteia por **domínio** (`server_name`). Vários sites na porta 80/443 coexistem sem conflito.

O **suaarquiteta** não usa mais porta Node nem PM2. A porta `3010` fica livre depois do primeiro deploy estático.

---

## O que NÃO fazemos (para proteger outros sites)

- Não removemos `/etc/nginx/sites-enabled/default`
- Não sobrescrevemos configs de outros domínios
- Não rodamos `pm2 delete all` nem `pm2 restart all`
- O deploy só altera a pasta `/var/www/suaarquiteta` e o virtual host `suaarquiteta.com`

---

## GitHub Secrets

| Secret | Valor |
|--------|-------|
| `VPS_HOST` | `72.60.45.216` |
| `VPS_USER` | `root` |
| `VPS_PORT` | `22` |
| `VPS_DEPLOY_PATH` | `/var/www/suaarquiteta` |
| `VPS_SSH_KEY` | chave privada do GitHub Actions |

---

## Comandos úteis (só este projeto)

```bash
ls /var/www/suaarquiteta
tail -f /var/log/nginx/suaarquiteta.error.log
curl -I https://suaarquiteta.com
```
