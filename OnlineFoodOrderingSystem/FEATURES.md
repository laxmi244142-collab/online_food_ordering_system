# Feature Guide — Online Food Ordering System

A plain-language description of everything the application currently does.
Written to be read alongside the code, or used as teaching notes.

---

## 1. What the application is

A single-restaurant food ordering website with two kinds of users:

- **Customers**, who browse a menu, fill a cart and place Cash on Delivery orders
- **One administrator**, who manages the menu and processes those orders

There is no separate admin site. Both use the same React application; what a
person sees is decided by the `role` column on their row in the `users` table.

---

## 2. Registration and login

### What a new user can do

| Feature                | How it behaves                                                              |
| ---------------------- | --------------------------------------------------------------------------- |
| Register               | Name, email, phone, address and password. Everyone who registers becomes a `customer`. |
| Duplicate email block  | The email column is `UNIQUE`, and the backend also checks before inserting.  |
| Password rule          | Minimum 6 characters, checked on both the React form and the Express route.  |
| Login                  | Email + password. On success the server returns a token.                     |
| Logout                 | Clears the saved token from the browser.                                     |
| Stay logged in         | Refreshing the page keeps you logged in. The token expires after 24 hours; once it does, the next request gets a 401 and `api.js` automatically clears the login and returns you to the Login page. |

### How the login actually works

This is the part most worth explaining to students, because it is the piece
that ties the frontend and backend together.

1. Passwords are never stored as typed. `bcrypt.hash(password, 10)` turns
   `user123` into a long string like `$2b$10$W5zSSdkm...` and *that* is what
   goes into MySQL. You can verify this yourself with
   `SELECT email, password FROM users;` in Workbench.
2. At login the server runs `bcrypt.compare()` — hashing cannot be reversed,
   so it re-hashes the attempt and compares the results.
3. On a match the server builds a **JWT** containing the user's id, name and
   role, signs it with the secret in `.env`, and sends it back.
4. React stores that token in `localStorage`, which is why a page refresh
   does not log you out.
5. `src/api.js` has an Axios interceptor that automatically attaches
   `Authorization: Bearer <token>` to every request — so no page has to
   remember to do it.
6. On the server, `verifyToken` rejects any request without a valid token,
   and `verifyAdmin` additionally rejects anyone whose role is not `admin`.
7. Logging out simply deletes the token. The server keeps no session, which
   is what "stateless authentication" means.

### Two layers of protection

Worth pointing out explicitly, because students often build only the first:

- **In the browser** — `ProtectedRoute.jsx` redirects a customer away from
  `/admin/orders`. This is only for convenience.
- **On the server** — the admin API routes reject the request with 403 even
  if someone bypasses the UI entirely. This is the real protection.

---

## 3. What a customer can do

| Feature              | Detail                                                                       |
| -------------------- | ---------------------------------------------------------------------------- |
| Browse the menu      | All available food items with name, description, price and category tag.     |
| Filter by category   | Buttons for Starters, Main Course, Pizza & Burger, Beverages, Desserts.      |
| See only real stock  | Items the admin marked Out of Stock never appear in the menu.                |
| Add to cart          | Adding an item that is already in the cart increases its quantity instead of creating a duplicate row. |
| Change quantity      | `+` and `−` buttons. Pressing `−` at quantity 1 removes the item entirely.   |
| Remove / clear cart  | Remove one row, or empty the whole cart at once.                             |
| Persistent cart      | The cart lives in a MySQL table, not in React state, so it survives a refresh, a logout, and even a different computer. |
| Checkout             | Address and phone are pre-filled from the profile but can be edited for this one order. |
| Place order          | Cash on Delivery only. Returns an order number.                              |
| Order history        | Every past order with its items, total, delivery address and current status. |
| Live status          | Whatever the admin sets is what the customer sees on their next page load.   |

A customer can only ever see their own cart and their own orders. The server
checks ownership on every cart and order request, so editing a URL or an id
does not expose anyone else's data.

---

## 4. What an administrator can do

Log in with the admin account and the navigation bar changes: Cart and My
Orders are replaced by Categories, Food Items and Orders. The Menu link stays
visible to everyone.

### Manage categories

- Add a new category with a name and description
- Edit an existing category (the form fills in with the current values)
- Delete a category — **note:** this also deletes every food item inside it,
  because the foreign key uses `ON DELETE CASCADE`. Good example of referential
  integrity to demonstrate live.

### Manage food items

- Add an item: category, name, description, price, availability
- Edit any field of an existing item
- Delete an item
- **Toggle availability** with one click. An item marked Out of Stock stays in
  the database and in the admin table, but disappears from the customer menu.
  This is a nicer pattern to teach than deleting, since past orders that
  reference the item stay intact.
- The admin table shows *all* items including unavailable ones, using a
  separate endpoint (`/api/foods/all`) from the customer menu.

### Manage orders

- See every order from every customer, newest first
- Each order shows customer name, email, phone, delivery address, the full
  item list, and the total
- Filter the list by status
- Change an order's status through the dropdown

An admin cannot place orders. Clicking Add to Cart shows "Admin cannot order
food".

---

## 5. How the ordering process works, end to end

This is the flow to demonstrate, because it exercises every layer.

```
Customer adds items      →  rows are created in the `cart` table
Customer opens Cart      →  server joins `cart` + `food_items`, calculates the total
Customer clicks Checkout →  address and phone pre-filled from `users`
Customer places order    →  1. read the cart
                            2. calculate the total
                            3. insert one row into `orders`   (status = Pending)
                            4. insert one row per item into `order_items`
                            5. delete the user's rows from `cart`
Admin opens Orders       →  sees the new order, status Pending
Admin changes status     →  updates the `status` column on `orders`
Customer opens My Orders →  sees the new status
```

### Order status flow

```
Pending → Confirmed → Out for Delivery → Delivered
                   ↘ Cancelled
```

The list of valid statuses is checked on the server too, so an invalid value
sent directly to the API is rejected with a 400 rather than saved.

### One design decision worth explaining

`order_items` stores `food_name` and `price` as *copies*, not just a link to
`food_items`. This means that if the admin raises the price of a pizza
tomorrow, yesterday's order still shows what the customer actually paid.
Students often get this wrong by joining to the live product table, so it is a
useful thing to point out and demonstrate.

---

## 6. Complete feature list

**Authentication**

- User registration with validation
- Login with hashed password verification
- JWT token authentication, valid 24 hours
- Logout
- Session persists across page refreshes
- Role-based access (customer / admin)
- Route protection in the browser and on the server

**Menu**

- Food categories
- Food items with description and price
- Filter menu by category
- Availability control (In Stock / Out of Stock)

**Cart**

- Add to cart
- Automatic quantity merge for repeat items
- Increase / decrease quantity
- Remove single item
- Clear entire cart
- Running total calculated on the server
- Cart stored in the database, not the browser

**Orders**

- Place order with Cash on Delivery
- Editable delivery address and phone per order
- Auto-generated order number
- Cart empties automatically after ordering
- Order history with full item breakdown
- Price snapshot at time of order
- Five order statuses
- Customers see status updates made by the admin

**Admin**

- Separate admin navigation
- Full create / edit / delete for categories
- Full create / edit / delete for food items
- One-click availability toggle
- View all customer orders with contact details
- Filter orders by status
- Update order status

**Interface**

- Responsive grid that reflows on smaller screens
- Colour-coded buttons by purpose (green action, blue edit, red delete, grey cancel)
- Colour-coded order status badges
- Toast notifications (green success, red error, blue info) that slide in, count
  down with a timer bar and dismiss themselves — no blocking `alert()` boxes
- CSS animations: staggered card entry, hover lift, animated nav underline, button press feedback, loading spinner, quantity change pop
- Respects the operating system "reduce motion" accessibility setting
- Loading and empty states on every page that fetches data

---

## 7. What is deliberately not included

Worth stating out loud so students know these are choices, not oversights:

online payment, delivery tracking, ratings and reviews, coupons, email or SMS
notifications, sales analytics, multiple restaurants, food images, search, and
password reset.

Also intentionally simple: order placement is not wrapped in a SQL
transaction, and there is no rate limiting on the login route. Both are things
a production system would need — good discussion topics rather than gaps to
hide.

---

## 8. Concepts this project demonstrates

Useful as a syllabus map when assigning it for practice.

| Area      | Concepts covered                                                            |
| --------- | ---------------------------------------------------------------------------- |
| React     | Components, props, `useState`, `useEffect`, Context API (used twice — auth and toasts), React Router, protected routes, controlled forms, conditional rendering, list rendering with keys |
| CSS       | Flexbox, CSS Grid, custom properties, `@keyframes`, transitions, `cubic-bezier`, pseudo-elements, `transform`, media queries, `prefers-reduced-motion` |
| Node      | Express routing, middleware, route parameters, query strings, environment variables, `async`/`await`, error handling |
| Database  | Table design, primary and foreign keys, `JOIN`, `ON DELETE CASCADE`, `UNIQUE` constraints, parameterised queries |
| Security  | Password hashing with bcrypt, JWT, authorisation middleware, SQL injection prevention via `?` placeholders, client vs server validation |
| Integration | REST API design, HTTP status codes, CORS, Axios interceptors, frontend/backend separation on different ports |

A good exercise for students: every query in the backend uses `?` placeholders
rather than string concatenation. Ask them why, then show what
`' OR '1'='1` would do to a concatenated query.
