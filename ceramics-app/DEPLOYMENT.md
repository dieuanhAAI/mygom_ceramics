# Deployment Guide

## Prerequisites
- Docker Engine 24+ and Docker Compose v2 installed on the server
- A domain name pointed at your server's IP
- Google OAuth credentials (Client ID + Secret) from Google Cloud Console

---

## 1. Configure environment variables

```bash
cp .env.production.example .env
```

Edit `.env` and fill in every value:

| Variable | How to get it |
|---|---|
| `AUTH_SECRET` | Run `openssl rand -base64 32` |
| `AUTH_URL` | Your public URL, e.g. `https://ceramics.yourdomain.com` |
| `POSTGRES_PASSWORD` | Any strong password, e.g. `openssl rand -hex 20` |
| `GOOGLE_CLIENT_ID` | Google Cloud Console → APIs & Services → Credentials |
| `GOOGLE_CLIENT_SECRET` | Same as above |

---

## 2. Configure Google OAuth for production

In Google Cloud Console → APIs & Services → Credentials → your OAuth 2.0 client:

**Authorized JavaScript Origins** — add:
```
https://yourdomain.com
```

**Authorized Redirect URIs** — add:
```
https://yourdomain.com/api/auth/callback/google
```

---

## 3. Build and start

```bash
docker compose up -d --build
```

On first start, `docker-entrypoint.sh` automatically runs `prisma db push` to create all database tables. Subsequent restarts skip this if the schema is already in sync.

Check logs:
```bash
docker compose logs -f app
```

---

## 4. Set up a reverse proxy (TLS)

### Caddy (recommended — auto HTTPS)
Install Caddy on your server and create `/etc/caddy/Caddyfile`:

```
yourdomain.com {
    reverse_proxy localhost:3000
}
```

```bash
systemctl reload caddy
```

### Nginx
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate     /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Get a certificate: `certbot --nginx -d yourdomain.com`

---

## 5. Seed the database (optional)

To load initial product data, run the seed script against the running database:

```bash
# Expose the DB port temporarily in docker-compose.yml:
#   ports:
#     - "5432:5432"
# then restart: docker compose up -d db

DATABASE_URL="postgresql://ceramics:YOUR_POSTGRES_PASSWORD@localhost:5432/ceramics" \
  npx ts-node prisma/seed.ts
```

---

## 6. Promote a user to admin

```bash
docker compose exec db psql -U ceramics -d ceramics -c \
  "UPDATE \"User\" SET role = 'admin' WHERE email = 'your@email.com';"
```

---

## Maintenance

### Update the app
```bash
git pull
docker compose up -d --build
```

### View app logs
```bash
docker compose logs -f app
```

### Database backup
```bash
docker compose exec db pg_dump -U ceramics ceramics > backup_$(date +%Y%m%d).sql
```

### Restore from backup
```bash
cat backup_20260101.sql | docker compose exec -T db psql -U ceramics ceramics
```

### Uploaded images
Images uploaded via the admin panel are stored in the `uploads` Docker volume. To back them up:
```bash
docker run --rm -v ceramics-app_uploads:/data -v $(pwd):/backup alpine \
  tar czf /backup/uploads_$(date +%Y%m%d).tar.gz -C /data .
```

---

## Data persistence

| Data | Stored in |
|---|---|
| Database (users, orders, products) | `postgres_data` Docker volume |
| Uploaded product images | `uploads` Docker volume |

Both volumes survive container restarts and rebuilds. They are only deleted if you explicitly run `docker compose down -v`.
