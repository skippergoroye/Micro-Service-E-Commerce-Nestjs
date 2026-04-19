# E-Commerce Microservices Setup

This project uses a Microservices Architecture with NestJS and TypeORM (MongoDB).

## Architecture
- **API Gateway (Port 3000)**: Serves as the entry point for all HTTP requests from clients.
- **Users Microservice (TCP Port 3001)**: Handles user registration, login, and profiles.
- **Products Microservice (TCP Port 3002)**: Manages product listings, categories, and inventory.

---

## 🚀 How to Run the Application

In order to test the endpoints, you need to run **all** the microservices and the gateway simultaneously. Also, ensure you have MongoDB running locally on `localhost:27017` or change the `MONGODB_URI`.

### 1. Start the Users Microservice
Open a terminal instance and run:
```bash
npx nest start users --watch
```

### 2. Start the Products Microservice
Open a new terminal instance and run:
```bash
npx nest start products --watch
```

### 3. Start the API Gateway
Open another terminal instance and run:
```bash
npm run start:dev
```
*(The API Gateway will start listening for HTTP requests on `http://localhost:3000`)*

---

## 🧪 How to Test the API (via Postman or cURL)

You hit the API Gateway using HTTP, which internally communicates with the relevant TCP microservices.

### --- USERS API ---

#### A. Register a User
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

#### B. Login a User
```bash
curl -X POST http://localhost:3000/users/login \
-H "Content-Type: application/json" \
-d '{
  "email": "test@example.com",
  "password": "password123"
}'
```
*(This will return a JWT `access_token`)*

#### C. Get User Profile
*(Take the `sub` ID generated from the login payload and replace `<USER_ID>` below)*
```bash
curl -X GET http://localhost:3000/users/<USER_ID>/profile
```

---

### --- PRODUCTS API ---

#### A. Create a Product
```bash
curl -X POST http://localhost:3000/products \
-H "Content-Type: application/json" \
-d '{
  "name": "Wireless Headphones",
  "description": "Noise-cancelling over-ear headphones",
  "price": 199.99,
  "category": "Electronics",
  "inventoryCount": 50
}'
```

#### B. Get All Products
```bash
curl -X GET http://localhost:3000/products
```

#### C. Get a Single Product
*(Replace `<PRODUCT_ID>` with the `_id` returned when creating the product)*
```bash
curl -X GET http://localhost:3000/products/<PRODUCT_ID>
```

#### D. Update a Product (e.g. adjust inventory)
```bash
curl -X PATCH http://localhost:3000/products/<PRODUCT_ID> \
-H "Content-Type: application/json" \
-d '{
  "inventoryCount": 45
}'
```
