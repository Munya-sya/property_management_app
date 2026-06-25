# Ketaol Rental Management Platform (Backend)

A production-ready, modular rental management platform built with NestJS, designed for high security and scalability.

## 🚀 Key Features
- **Modular Architecture**: Isolated modules for Auth, Properties, Tenants, Leases, Payments, and Maintenance.
- **Background Queue System**: Asynchronous task processing using **BullMQ** and **Redis**.
- **Enterprise-Grade Security**:
  - **Total Secret Centralization**: All configurations (Database, Redis, JWT, App Port) are hidden inside **HashiCorp Vault**.
  - **Zero-Persistence Environment**: No local `.env` files contain sensitive logic or credentials.
  - **Rate Limiting**: Global brute-force protection using `@nestjs/throttler`.
  - **Hardened Headers**: Pre-configured **Helmet** and **Nginx SSL/TLS** termination.
- **API Documentation**: Interactive **Swagger UI** for endpoint exploration.

## 🏁 Getting Started

### 1. Prerequisites
- Docker & Docker Compose
- Node.js (v18+)

### 2. Installation
```bash
npm install
```

### 3. Setup Environment (Bootstrap Mode)
Create a `.env` file with only the "Master Keys":
```env
VAULT_ADDR=http://localhost:8200
VAULT_TOKEN=ketaol_root_token
```

### 4. Run Infrastructure
```bash
docker-compose up -d
```

### 5. Initialize Vault Secrets (CRITICAL)
Your app will wait for these folders to be populated before it can start:

```bash
# 1. Database Configuration
docker exec -it ketaol-vault vault kv put secret/ketaol/database url="postgresql://user:pass@host:5432/db"

# 2. Authentication Configuration
docker exec -it ketaol-vault vault kv put secret/ketaol/auth jwt_secret="your_production_key"

# 3. System Configuration (Redis & App Port)
docker exec -it ketaol-vault vault kv put secret/ketaol/system redis_host="localhost" redis_port="6379" port="3000"
```

## 📖 API Documentation
Once initialized, visit:
`http://localhost:3000/api/docs`

---
Built for the Ketaol Platform.
