# Pinkie Pie Bakery Backend

**Student:** Diana Shakalova  
**Group:** SE-2431  
**Project:** Assignment 4 — Node.js + MongoDB Backend for Confectionery Shop

---

## Project Description

This project is the backend for the **Pinkie Pie Bakery** online shop.  
It provides:

- User registration and login (user / admin roles)  
- CRUD operations for products (cakes, pastries, cupcakes)  
- Creating and viewing orders by users  
- Role-Based Access Control (RBAC) with JWT  
- Password hashing with bcrypt  

---

## Technologies

- Node.js + Express  
- MongoDB Atlas  
- Mongoose  
- bcryptjs  
- jsonwebtoken (JWT)  
- dotenv  
- cors  

---

## Project Structure

```
PinkiePie_Backend/
  server.js
  .env
  /models
    User.js
    Product.js
    Order.js
  /routes
    authRoutes.js
    productRoutes.js
    orderRoutes.js
  /middleware
    authMiddleware.js
    roleMiddleware.js
```

---

## Setup Instructions

1. Clone the repository or download the ZIP  
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root folder:

```
PORT=5000
MONGO_URI=mongodb+srv://dianasakalova6_db_user:YOUR_PASSWORD@cluster0.fckn1ax.mongodb.net/pinkiepie?retryWrites=true&w=majority
JWT_SECRET=supersecretkey
```

4. Start the server:

```bash
npm run dev
```

- The server will run at `http://localhost:5000`  
- MongoDB will connect automatically

---

## API Routes

### Auth (Registration & Login)

| Method | URL | Description |
|--------|-----|-------------|
| POST   | /api/auth/register | Register a new user (role: user/admin) |
| POST   | /api/auth/login    | Login a user and get JWT token |

### Products (Confectionery Items)

| Method | URL | Description |
|--------|-----|-------------|
| GET    | /api/products | Get all products (public) |
| POST   | /api/products | Add a new product (admin only) |
| PUT    | /api/products/:id | Update a product (admin only) |
| DELETE | /api/products/:id | Delete a product (admin only) |

### Orders (User Orders)

| Method | URL | Description |
|--------|-----|-------------|
| POST   | /api/orders | Create a new order (user) |
| GET    | /api/orders | Get all orders of the logged-in user |

---

## Postman Usage Examples

### 1. Register a user

- POST `/api/auth/register`  
- Body (raw JSON):

```json
{
  "email": "sweetlover@example.com",
  "password": "123456",
  "role": "user"
}
```

- For admin:

```json
{
  "email": "admin@sweetshop.com",
  "password": "admin123",
  "role": "admin"
}
```

---

### 2. Login

- POST `/api/auth/login`  
- Body (raw JSON):

```json
{
  "email": "admin@sweetshop.com",
  "password": "admin123"
}
```

- Response contains `token` → use for protected routes.

---

### 3. Add a product (admin only)

- POST `/api/products`  
- Headers:  
```
Authorization: Bearer <JWT_ADMIN_TOKEN>
Content-Type: application/json
```
- Body (raw JSON):

```json
{
  "name": "Chocolate Cake",
  "description": "Delicious chocolate cake with strawberries",
  "price": 2500
}
```

---

### 4. Update a product (admin only)

- PUT `/api/products/:id`  
- Headers: token admin  
- Body:

```json
{
  "price": 2600
}
```

---

### 5. Delete a product (admin only)

- DELETE `/api/products/:id`  
- Headers: token admin  
- Response:

```json
{
  "message": "Product deleted"
}
```

---

### 6. Create an order (user)

- POST `/api/orders`  
- Headers:  
```
Aut