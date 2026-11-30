# Online Food Ordering System

A mini project made for the 4th semester. It is a simple food ordering
website where a customer can browse the menu, add food to a cart and place
a Cash on Delivery order, and an admin can manage the menu and the orders.

## Technology Used

| Part     | Technology                        |
| -------- | --------------------------------- |
| Frontend | React.js (Vite), HTML, CSS, JS    |
| Backend  | Node.js + Express.js              |
| Database | MySQL                             |
| Auth     | JWT (JSON Web Token) + bcryptjs   |
| HTTP     | Axios                             |
| Styling  | Plain CSS only — no Bootstrap, no animation library |

## Features

**Customer**

- Register a new account
- Login / Logout
- View food categories and food items
- Filter items by category
- Add items to cart
- Increase / decrease / remove cart items
- Place an order (Cash on Delivery)
- View order history with current status

**Admin**

- Login with admin account
- Add / update / delete categories
- Add / update / delete food items
- Mark a food item In Stock or Out of Stock
- View all customer orders
- Filter orders by status
- Update order status (Pending, Confirmed, Out for Delivery, Delivered, Cancelled)

**Interface**

- Toast notifications for success / error / info messages
- Loading spinner while data is being fetched
- CSS animations: staggered card entry, hover effects, animated nav underline
- Respects the operating system "reduce motion" accessibility setting

For a full explanation of every feature, see **[FEATURES.md](FEATURES.md)**.
For a test-case checklist, see **[TESTING.md](TESTING.md)**.

## Folder Structure

```
OnlineFoodOrderingSystem/
|
|-- README.md               (this file - setup instructions)
|-- FEATURES.md             (what every feature does, in detail)
|-- TESTING.md              (test case checklist)
|-- .gitignore              (keeps node_modules and .env out of git)
|
|-- database/
|   |-- schema.sql          (creates database and tables)
|   |-- seed.sql            (sample categories, food items, users)
|
|-- backend/
|   |-- config/db.js        (MySQL connection)
|   |-- middleware/auth.js  (JWT verify + admin check)
|   |-- routes/
|   |   |-- auth.js         (register, login, profile)
|   |   |-- categories.js
|   |   |-- foods.js
|   |   |-- cart.js
|   |   |-- orders.js
|   |-- server.js           (main file)
|   |-- package.json        (backend dependencies)
|   |-- .env                (your database password - not shared on git)
|   |-- .env.example        (template showing what .env needs)
|
|-- frontend/
    |-- index.html
    |-- package.json        (frontend dependencies)
    |-- vite.config.js
    |-- src/
        |-- main.jsx        (starting point, wraps App in the providers)
        |-- App.jsx         (all routes)
        |-- api.js          (axios setup, attaches token, handles logout on 401)
        |-- index.css       (all styling and animations)
        |-- context/
        |   |-- AuthContext.jsx   (who is logged in)
        |   |-- ToastContext.jsx  (popup notifications)
        |-- components/
        |   |-- Navbar.jsx
        |   |-- ProtectedRoute.jsx (blocks pages you may not open)
        |   |-- Loader.jsx         (loading spinner)
        |-- pages/          (Menu, Login, Register, Cart, Checkout,
                             MyOrders, AdminCategories, AdminFoods,
                             AdminOrders)
```

## How to Run

You need **Node.js** installed. Check with `node -v` in Command Prompt — if
you get a version number you are fine, otherwise install the LTS build from
nodejs.org.

### Step 1 - Create the database

Using **MySQL Workbench** (easiest):

1. Open Workbench and click your local connection, entering your root password
2. **File → Open SQL Script** → pick `database/schema.sql` → click the
   lightning bolt icon to run it
3. Repeat for `database/seed.sql`
4. Right-click in the Schemas panel → **Refresh All**. You should now see the
   `food_ordering` database with 6 tables inside it.

Or, from the command line:

```
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

To confirm it worked, run `SELECT COUNT(*) FROM food_items;` — you should get 16.

> `schema.sql` begins with `DROP DATABASE IF EXISTS food_ordering;` so you can
> re-run it any time to start fresh. That also means re-running it deletes any
> test orders you wanted to keep.

### Step 2 - Set your database password

Open `backend/.env` and change `DB_PASSWORD` to the MySQL root password you
just used in Workbench. Do this **before** starting the server — it is the most
common reason the backend fails to connect.

(`.env` is git-ignored so passwords are not shared. `.env.example` shows what
the file should contain.)

### Step 3 - Start the backend

```
cd /d D:\OnlineFoodOrderingSystem\backend
npm install
npm start
```

On Windows the `/d` is needed for `cd` to switch drives. Adjust the path if you
saved the project somewhere else.

You should see **both** of these lines:

```
Server started on http://localhost:5000
MySQL connected
```

If `MySQL connected` is missing, the password in `.env` is wrong or the MySQL
service is not running. Leave this window open — closing it stops the server.

### Step 4 - Start the frontend

Open a **second, separate** Command Prompt window:

```
cd /d D:\OnlineFoodOrderingSystem\frontend
npm install
npm run dev
```

The website opens at **http://localhost:3000**

Leave this window open too. You now have two programs running at once — the
API on port 5000 and the website on port 3000 — which is why they need separate
terminals.

## Demo Login Details

| Type     | Email            | Password |
| -------- | ---------------- | -------- |
| Admin    | admin@food.com   | admin123 |
| Customer | rahul@gmail.com  | user123  |

## Database Tables

| Table         | What it stores                                    |
| ------------- | ------------------------------------------------- |
| `users`       | customers and admin (role column decides which)   |
| `categories`  | food categories like Starters, Beverages          |
| `food_items`  | each food item, its price and availability        |
| `cart`        | items currently in a user's cart                  |
| `orders`      | one row per placed order                          |
| `order_items` | the food items inside each order                  |

## API Endpoints

**Auth**

| Method | Endpoint             | Access |
| ------ | -------------------- | ------ |
| POST   | `/api/auth/register` | Public |
| POST   | `/api/auth/login`    | Public |
| GET    | `/api/auth/me`       | Login  |

**Categories**

| Method | Endpoint              | Access |
| ------ | --------------------- | ------ |
| GET    | `/api/categories`     | Public |
| POST   | `/api/categories`     | Admin  |
| PUT    | `/api/categories/:id` | Admin  |
| DELETE | `/api/categories/:id` | Admin  |

**Food Items**

| Method | Endpoint                       | Access |
| ------ | ------------------------------ | ------ |
| GET    | `/api/foods`                   | Public |
| GET    | `/api/foods/all`               | Admin  |
| POST   | `/api/foods`                   | Admin  |
| PUT    | `/api/foods/:id`               | Admin  |
| PUT    | `/api/foods/:id/availability`  | Admin  |
| DELETE | `/api/foods/:id`               | Admin  |

**Cart**

| Method | Endpoint         | Access |
| ------ | ---------------- | ------ |
| GET    | `/api/cart`      | Login  |
| POST   | `/api/cart`      | Login  |
| PUT    | `/api/cart/:id`  | Login  |
| DELETE | `/api/cart/:id`  | Login  |
| DELETE | `/api/cart`      | Login  |

**Orders**

| Method | Endpoint                  | Access |
| ------ | ------------------------- | ------ |
| POST   | `/api/orders`             | Login  |
| GET    | `/api/orders/my`          | Login  |
| GET    | `/api/orders/:id`         | Login  |
| GET    | `/api/orders/all`         | Admin  |
| PUT    | `/api/orders/:id/status`  | Admin  |

## How the Login Works (short explanation)

1. User submits email and password on the Login page.
2. Backend finds the user in MySQL and compares the password using
   `bcrypt.compare()`, because the password in the database is hashed.
3. If correct, the backend creates a JWT token containing the user id, name
   and role, and sends it back.
4. React saves the token in `localStorage`.
5. Axios attaches the token to every request as
   `Authorization: Bearer <token>`.
6. The `verifyToken` middleware checks the token on protected routes, and
   `verifyAdmin` additionally checks that `role === 'admin'`.
7. Logout simply removes the token from `localStorage`.

## Things Not Included

Online payment, delivery tracking, ratings and reviews, coupons, email or SMS
notifications, sales analytics, password reset, and multiple restaurants are
not part of this project. Only Cash on Delivery is supported.

(The toast messages in the app are on-screen UI feedback — not email or SMS.)

## Possible Future Improvements

- Add food images by uploading files
- Add online payment gateway
- Search bar for food items
- Sales report for admin
- Forgot password / reset password
- Wrap order placement in a SQL transaction
