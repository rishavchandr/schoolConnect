# 🏫 School Management API

A production-ready REST API built with **Node.js**, **Express.js**, and **MySQL** to manage school data. Supports adding schools and retrieving them sorted by geographical proximity using the **Haversine formula**.

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js 22 |
| Framework | Express.js |
| Database | MySQL 8 |
| Containerization | Docker + Docker Compose |
| Hosting | Railway |
| Distance Algorithm | Haversine Formula |

---

## 🗄️ Database Schema

```sql
CREATE TABLE schools (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  address    VARCHAR(255) NOT NULL,
  latitude   FLOAT        NOT NULL,
  longitude  FLOAT        NOT NULL,
  created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

> The database and table are **auto-created on server startup** — no manual SQL setup required.

---

## 📡 API Reference

### Base URL
```
Local:      http://localhost:3000
Production: https://your-railway-url.up.railway.app
```

---

### 1. Health Check

| Field | Value |
|-------|-------|
| Endpoint | `GET /health` |
| Description | Check if the server is running |

**Response `200`**
```json
{
  "success": true,
  "message": "Server is running",
  "uptime": 123.45
}
```

---

### 2. Add School

| Field | Value |
|-------|-------|
| Endpoint | `POST /api/v1/addSchool` |
| Description | Add a new school to the database |
| Content-Type | `application/json` |

**Example Request**
```json
{
  "name": "Delhi Public School",
  "address": "Mathura Road, New Delhi, Delhi 110044",
  "latitude": 28.5494,
  "longitude": 77.2001
}
```

**Response `201` — Created**
```json
{
  "message": "School Added Successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Mathura Road, New Delhi, Delhi 110044",
    "latitude": 28.5494,
    "longitude": 77.2001
  }
}
```

---

### 3. List Schools by Proximity

| Field | Value |
|-------|-------|
| Endpoint | `GET /api/v1/listSchools` |
| Description | Returns all schools sorted by distance from user's location |

**Example Request**
```
GET /api/v1/listSchools?latitude=25.6093&longitude=85.1235
```

**Response `200`**
```json
{
  "message": "Schools Fetch SuccessFully",
  "data": [
    {
      "id": 3,
      "name": "Patna Central School",
      "address": "Fraser Road, Patna, Bihar 800001",
      "latitude": 25.6121,
      "longitude": 85.1376,
      "distance": 1.85
    },
    {
      "id": 1,
      "name": "Delhi Public School",
      "address": "Mathura Road, New Delhi, Delhi 110044",
      "latitude": 28.5494,
      "longitude": 77.2001,
      "distance": 997.54
    }
  ]
}
```

> Schools are sorted by `distance` (km) in ascending order — closest first.

---

## 📐 How Distance Sorting Works

The API uses the **Haversine formula** to calculate the great-circle distance between two points on Earth — the shortest over-the-surface path in km. All schools are then sorted ascending by this distance, so the closest school always appears first.

---

## 🚀 Local Setup

### Prerequisites
- Node.js >= 18
- Docker Desktop

### 1 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/schoolconnect-api.git
cd schoolconnect-api
```

### 2 — Create environment file
```bash
cp .env.example .env
```

### 3 — Start with Docker
```bash
docker compose up --build -d
```

### 4 — Verify it's running
```bash
docker logs node-app

# Expected output:
# DB is connected
# Database and table are ready
# Server is running at: 3000
```

---

## 🔧 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `DB_HOST` | MySQL host | `mysql` (local) / `mysql.railway.internal` (production) |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL username | `schoolconnectuser` |
| `DB_PASSWORD` | MySQL password | `apppwd` |
| `DB_NAME` | Database name | `schoolconnect` |
| `DB_ROOT_PASSWORD` | MySQL root password (local only) | `mysqlpwd` |

---

## ☁️ Deployment (Railway)

This app is deployed on [Railway](https://railway.app).

```
GitHub repo → Railway detects Dockerfile → builds image → runs container
                                                  ↓
                                        Railway MySQL plugin
                                        (managed database)
```

> `docker-compose.yml` is for **local development only** — Railway uses only the `Dockerfile`.

---

## 📄 License

MIT