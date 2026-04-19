# E-Commerce Microservices Setup

This project uses a Microservices Architecture with NestJS and TypeORM (MongoDB).

## Architecture
- **API Gateway (Port 3000)**: Serves as the entry point for all HTTP requests from clients.
- **Users Microservice (TCP Port 3001)**: Handles user registration, login, and profiles.

---

## 🚀 How to Run the Application

In order to test the endpoints, you need to run **both** the API Gateway and the specific Microservices simultaneously. Also, ensure you have MongoDB running locally on `localhost:27017` or change the `MONGODB_URI` inside `apps/users/src/users.module.ts`.

### 1. Start the Users Microservice
Open a terminal instance and run:
```bash
npx nest start users --watch
```

### 2. Start the API Gateway
Open a **second** terminal instance and run:
```bash
npm run start:dev
```
*(The API Gateway will start listening for HTTP requests on `http://localhost:3000`)*

---

## 🧪 How to Test the Users API (via Postman or cURL)

You can hit the API Gateway using HTTP, which internally communicates with the Users TCP microservice.

### A. Register a User
```bash
curl -X POST http://localhost:3000/users/register \
-H "Content-Type: application/json" \
-d '{
  "email": "test@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}'
```

### B. Login a User
```bash
curl -X POST http://localhost:3000/users/login \
-H "Content-Type: application/json" \
-d '{
  "email": "test@example.com",
  "password": "password123"
}'
```
*(This will return a JWT `access_token`)*

### C. Get User Profile
*(Take the `sub` ID generated from the login payload or the `userId` returned from the register endpoint, and replace `<USER_ID>` below)*
```bash
curl -X GET http://localhost:3000/users/<USER_ID>/profile
```
