# Dokumentasi Pemasangan — Simbo Landing Page (Production)

Panduan pemasangan aplikasi **Simbo Scrollytelling Landing Page** (React + FastAPI + MongoDB) di lingkungan production.

---

## 1. Arsitektur

```
Pengguna ──HTTPS──▶ Nginx (container frontend, port 80)
                      ├── /            → File statis React (hasil build)
                      └── /api/*       → proxy ke Backend FastAPI :8001
                                              └── MongoDB :27017 (internal)
```

| Komponen | Teknologi | Port |
|---|---|---|
| Frontend | React (build statis) + Nginx | 80 |
| Backend | FastAPI + Uvicorn | 8001 (internal) |
| Database | MongoDB 7 | 27017 (internal) |

Struktur berkas terkait deployment:

```
/app
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── requirements.txt
│   └── server.py
└── frontend/
    ├── Dockerfile          (multi-stage: build → nginx)
    ├── nginx.conf          (SPA fallback + proxy /api)
    ├── .dockerignore
    └── ...
```

---

## 2. Prasyarat Server

- Server Linux (Ubuntu 22.04+ direkomendasikan), minimal 1 vCPU / 2 GB RAM
- **Docker Engine** ≥ 24 dan **Docker Compose plugin** ≥ v2
- Domain yang mengarah ke IP server (untuk HTTPS)
- Port 80 dan 443 terbuka di firewall

Instalasi Docker (Ubuntu):

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER   # logout-login setelah ini
docker --version && docker compose version
```

---

## 3. Konfigurasi Environment

Buat file `.env` di root proyek (sejajar `docker-compose.yml`):

```env
# WAJIB — kredensial root MongoDB
MONGO_ROOT_USER=simbo
MONGO_ROOT_PASSWORD=GANTI_DENGAN_PASSWORD_KUAT

# Nama database
DB_NAME=simbo_production

# Domain yang diizinkan mengakses API (jangan gunakan * di production)
CORS_ORIGINS=https://simbo.contoh.co.id

# Port publik aplikasi di host
APP_PORT=80

# Kosongkan agar frontend memanggil /api relatif (di-proxy nginx) — direkomendasikan
REACT_APP_BACKEND_URL=
```

> **Catatan penting:**
> - `REACT_APP_BACKEND_URL` dibake saat **build**. Biarkan kosong agar frontend memanggil
>   `/api` secara relatif dan nginx yang meneruskan ke backend (same-origin, bebas masalah CORS).
> - Jangan pernah meng-commit file `.env` ke repository.

---

## 4. Pemasangan dengan Docker Compose (Direkomendasikan)

```bash
# 1. Salin kode ke server
git clone <URL_REPO_ANDA> simbo && cd simbo

# 2. Buat file .env (lihat bagian 3)
nano .env

# 3. Build dan jalankan semua layanan
docker compose up -d --build

# 4. Pantau status & log
docker compose ps
docker compose logs -f backend
```

Compose akan menjalankan urutan: **mongodb** (tunggu sehat) → **backend** (tunggu sehat) → **frontend**.

### Verifikasi

```bash
curl http://localhost/api/          # → {"message":"Simbo API"}
curl -I http://localhost/           # → HTTP 200 (halaman React)

# Uji form waitlist end-to-end
curl -X POST http://localhost/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"uji@contoh.co.id"}'
```

---

## 5. HTTPS / SSL (Reverse Proxy di Host)

Gunakan Nginx di host + Certbot (Let's Encrypt) di depan container:

```bash
sudo apt install -y nginx certbot python3-certbot-nginx
```

Ubah `APP_PORT=8080` di `.env` (agar tidak bentrok port 80 host), lalu `docker compose up -d`.
Buat `/etc/nginx/sites-available/simbo`:

```nginx
server {
    server_name simbo.contoh.co.id;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/simbo /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d simbo.contoh.co.id   # otomatis pasang HTTPS + redirect
```

Terakhir, set `CORS_ORIGINS=https://simbo.contoh.co.id` di `.env` lalu:

```bash
docker compose up -d --build backend
```

---

## 6. Operasional

| Kebutuhan | Perintah |
|---|---|
| Update versi aplikasi | `git pull && docker compose up -d --build` |
| Restart satu layanan | `docker compose restart backend` |
| Lihat log | `docker compose logs -f --tail=100 backend` |
| Hentikan semua | `docker compose down` |
| Hentikan + hapus data DB | `docker compose down -v` ⚠️ menghapus data |

### Backup & Restore MongoDB

```bash
# Backup
docker exec simbo-mongodb mongodump \
  -u "$MONGO_ROOT_USER" -p "$MONGO_ROOT_PASSWORD" --authenticationDatabase admin \
  --db simbo_production --archive > backup_$(date +%F).archive

# Restore
docker exec -i simbo-mongodb mongorestore \
  -u "$MONGO_ROOT_USER" -p "$MONGO_ROOT_PASSWORD" --authenticationDatabase admin \
  --archive < backup_2026-06-01.archive
```

### Melihat data waitlist

```bash
docker exec -it simbo-mongodb mongosh \
  -u "$MONGO_ROOT_USER" -p "$MONGO_ROOT_PASSWORD" --authenticationDatabase admin \
  --eval 'db.getSiblingDB("simbo_production").waitlist.find().pretty()'
```

---

## 7. Pemasangan Manual (Tanpa Docker)

<details>
<summary>Klik untuk membuka</summary>

### Backend

```bash
sudo apt install -y python3.11 python3.11-venv
cd backend
python3.11 -m venv venv && source venv/bin/activate
pip install -r requirements.txt

# Buat backend/.env
cat > .env <<'EOF'
MONGO_URL=mongodb://localhost:27017
DB_NAME=simbo_production
CORS_ORIGINS=https://simbo.contoh.co.id
EOF

uvicorn server:app --host 0.0.0.0 --port 8001 --workers 2
```

Jadikan service systemd (`/etc/systemd/system/simbo-backend.service`):

```ini
[Unit]
Description=Simbo Backend
After=network.target mongod.service

[Service]
User=www-data
WorkingDirectory=/opt/simbo/backend
ExecStart=/opt/simbo/backend/venv/bin/uvicorn server:app --host 0.0.0.0 --port 8001 --workers 2
Restart=always

[Install]
WantedBy=multi-user.target
```

### Frontend

```bash
# Node 20 + yarn
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash - && sudo apt install -y nodejs
npm i -g yarn

cd frontend
echo "REACT_APP_BACKEND_URL=" > .env.production
yarn install && yarn build
# Salin hasil build ke web root dan gunakan frontend/nginx.conf sebagai acuan konfigurasi
sudo cp -r build/* /var/www/simbo/
```

### MongoDB

Ikuti panduan resmi https://www.mongodb.com/docs/manual/installation/ lalu aktifkan autentikasi (`security.authorization: enabled`).

</details>

---

## 8. Checklist Keamanan Production

- [ ] `MONGO_ROOT_PASSWORD` kuat & unik; MongoDB tidak diekspos ke publik (tidak ada mapping port 27017)
- [ ] `CORS_ORIGINS` diisi domain spesifik, bukan `*`
- [ ] HTTPS aktif (Certbot auto-renew: `sudo certbot renew --dry-run`)
- [ ] Firewall hanya membuka 22/80/443 (`sudo ufw allow 22,80,443/tcp && sudo ufw enable`)
- [ ] Backup database terjadwal (cron + `mongodump`)
- [ ] File `.env` tidak masuk git (sudah tercantum di `.dockerignore`)

---

## 9. Troubleshooting

| Gejala | Penyebab umum | Solusi |
|---|---|---|
| `502 Bad Gateway` di /api | Backend belum sehat / crash | `docker compose logs backend`; cek koneksi Mongo |
| Frontend blank putih | Build gagal / path aset | `docker compose logs frontend`; rebuild `--build` |
| Form waitlist gagal (CORS) | `CORS_ORIGINS` tidak memuat domain | Perbaiki `.env`, rebuild backend |
| `MongoServerError: Authentication failed` | Kredensial `.env` berubah setelah volume dibuat | Samakan kredensial, atau reset volume (⚠️ hapus data) |
| Port 80 bentrok | Nginx host sudah jalan | Ganti `APP_PORT` di `.env` |

---

*Dokumen ini dibuat otomatis — Simbo Landing Page v1.0, Juni 2026.*
