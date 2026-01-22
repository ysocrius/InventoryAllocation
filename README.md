# Inventory Allocation System

A "Mini Grocery Order System" demo built with **Node.js (Express)**, **React**, and **Flutter**.
Designed to handle concurrent orders safely with strict backend architecture.

## Demo Video 📹
[Watch the Explanation and Walkthrough](https://drive.google.com/drive/folders/1HLeNTTKA3J8sDRuspEYR9YCQc0d3js2W?usp=sharing)

## Project Structure

```
InventoryAllocation/
├── server/                 # Node.js Backend
│   ├── index.js            # Entry Point
│   ├── database/           # SQLite Connection & Seeding
│   ├── models/             # Data Models (Product, Order)
│   ├── repositories/       # Database Access Layer (SQL)
│   ├── services/           # Business Logic (Concurrency handling)
│   ├── controllers/        # Request/Response Handling
│   └── routes/             # API Route Definitions
│
├── client-web/             # React Frontend (Vite)
│   ├── src/
│   │   ├── App.jsx         # Order Form Logic
│   │   └── App.css         # Styling
│
└── client-mobile/          # Flutter Mobile App
    ├── lib/
    │   └── main.dart       # Mobile Order UI
```

## API Explanation

**POST /order**
- **Purpose**: Place a new order.
- **Body**: `{ "productId": "p1", "quantity": 1 }`
- **Logic**:
  1. Validates Product existence.
  2. **Atomically** checks and deducts stock (Concurrency safe).
  3. Creates Order record if stock deduction succeeds.

## Business Logic & Concurrency
The core logic resides in `server/services/orderService.js` and `server/repositories/productRepository.js`.

**Concurrency Handling**:
We use an **Atomic SQL Update** to prevent race conditions:
```sql
UPDATE products 
SET stock = stock - ? 
WHERE id = ? AND stock >= ?
```
This ensures that two simultaneous requests cannot deduct more stock than available. The database handles the locking.

## Running the Project

### 1. Backend
```bash
cd server
npm install
node index.js
```
Runs on `http://localhost:3000`.

### 2. Frontend (React)
```bash
cd client-web
npm install
npm run dev
```

### 3. Mobile (Flutter)
```bash
cd client-mobile
flutter pub get
flutter run
```

## Verification
Run the concurrency test script:
```bash
cd server
node test_concurrency.js
```
