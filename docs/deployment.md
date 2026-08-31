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
cp .env.example .env # isi DATABASE_URL, NEXTAUTH_SECRET, ENCRYPTION_KEY
docker compose up -d --build
docker compose exec db psql -U bani -c "create database bani_mantap;"
npx prisma migrate deploy
npx tsx prisma/seed.ts
```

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
