# Appointment Service

A professional, production-ready Appointment Management Service built with **Node.js** and **Clean Architecture** principles.

## 🚀 Purpose
The primary goal of this service is to manage appointments for multi-provider systems (e.g., clinics, beauty salons, consultants) while ensuring data integrity and strict business rules. It prevents double-bookings through an automated overlap detection mechanism.

## 🏗️ Architecture
This project follows **Domain-Driven Design (DDD)** and **Clean Architecture** to ensure maintainability and testability:
- **Domain**: Core business logic and entities (Independent of frameworks).
- **Application**: Use cases (Create Appointment, List Appointments).
- **Infrastructure**: Database implementation (PostgreSQL/Knex), Logging (Pino).
- **Interfaces**: HTTP routes, controllers, and middlewares (Express).

## ✨ Key Features
- **Strict Overlap Detection**: Automatically prevents a provider from having two overlapping appointments.
- **JWT Authentication**: Secure API access with demo credentials.
- **Health & Readiness Checks**: Integrated observability endpoints for Kubernetes/Docker.
- **Dockerized**: Easy deployment using Docker and Docker Compose.
- **Clean API Design**: Versioned RESTful API (`/api/v1`).

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Query Builder**: Knex.js
- **Logging**: Pino & Pino-HTTP
- **Documentation**: Swagger UI
- **Testing**: Jest & Supertest (Setup ready)

## 🚦 Getting Started

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup environment variables:
   ```bash
   cp .env.example .env
   ```
   *(Update the `.env` file with your credentials if necessary)*

### Running the App
**Using Docker (Recommended):**
```bash
docker-compose up --build
```

**Local Development:**
1. Start a PostgreSQL instance.
2. Run migrations:
   ```bash
   npm run migrate
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## 🔌 API Endpoints
- `GET /health`: Basic health check.
- `GET /ready`: Readiness check (DB connection).
- `POST /api/v1/auth/login`: Authenticate and get JWT.
- `POST /api/v1/appointments`: Create a new appointment (Protected).
- `GET /api/v1/appointments`: List appointments with filters (Protected).

## 📜 License
This project is licensed under the ISC License.
