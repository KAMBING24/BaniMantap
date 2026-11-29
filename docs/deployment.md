# Deployment BANI MANTAP — VPS

## Spec VPS (awal)
- 2 vCPU / 4GB RAM / 50GB SSD
- Ubuntu 22.04 LTS
- Provider: IDCloudHost / Biznet / Contabo

## Provisioning
```bash
apt update && apt install -y docker.io docker-compose-plugin nginx certbot python3-certbot-nginx
ufw allow 22,80,443/tcp && ufw enable
git clone <repo> /opt/bani-mantap && cd /opt/bani-mantap
cp .env.example .env

# Isi .env. Tiga nilai ini WAJIB acak dan berbeda dari contoh:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"   # POSTGRES_PASSWORD
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"   # AUTH_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"   # ENCRYPTION_KEY

# Hanya nginx (80/443) yang terbuka ke internet. Port Docker yang di-publish
# menembus ufw, jadi db, redis, dan web sengaja tidak dipublikasikan.
docker compose up -d --build
docker compose exec -T web npx prisma migrate deploy
docker compose exec -T web npm run db:seed
```

Jangan pernah menyalin .env dari komputer lokal ke VPS: `ENCRYPTION_KEY` berbeda
membuat data lama tidak bisa dibaca, dan kunci yang sama di dua tempat memperbesar risiko.

## SSL (Let's Encrypt)
```bash
certbot --nginx -d banimantap.id -d www.banimantap.id
# auto-renew via cron
```

## Backup cron
```bash
crontab -e
0 2 * * * /opt/bani-mantap/scripts/backup.sh
```

## Health check
```bash
curl https://banimantap.id/api/health # {status:ok}
curl https://banimantap.id/api/agregat | jq
```

## Monitoring
- Uptime Kuma / Health check /api/health
- docker logs -f web
