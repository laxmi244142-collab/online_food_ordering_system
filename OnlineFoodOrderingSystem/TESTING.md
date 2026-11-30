# Test Cases — Online Food Ordering System

Login details used below:

- Customer: `rahul@gmail.com` / `user123`
- Admin: `admin@food.com` / `admin123`

Both terminals must be running (backend on port 5000, frontend on port 3000).

**Note on feedback messages:** success, error and info messages appear as
coloured **toasts** in the top-right corner. They slide in, show a shrinking
timer bar, and disappear after 3 seconds (or when clicked). Form validation
errors are the exception — those still show as a red box inside the form,
next to the fields they refer to.

---

## A. Registration and Login

| ID    | What is tested        | Steps                                                                 | Expected result                                        |
| ----- | --------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| TC-01 | New registration      | Register page → fill all fields → Register                            | Green toast "Registration successful", moves to Login  |
| TC-02 | Duplicate email       | Register again using `rahul@gmail.com`                                | Red error "Email already registered"                   |
| TC-03 | Short password        | Register with password `123`                                          | Red error "Password must be at least 6 characters"     |
| TC-04 | Wrong password        | Login as `rahul@gmail.com` with password `wrong123`                   | Red error "Invalid email or password"                  |
| TC-05 | Correct login         | Login as `rahul@gmail.com` / `user123`                                | Lands on Menu, navbar shows "Hi, Rahul Sharma"         |
| TC-06 | Session persists      | While logged in, press F5 to refresh the page                         | Still logged in (token is saved in localStorage)       |
| TC-07 | Logout                | Click Logout                                                          | Navbar shows Login / Register again                    |
| TC-08 | Protected page        | After logout, type `localhost:3000/cart` in the address bar           | Redirected to the Login page                           |

## B. Menu and Cart

| ID    | What is tested        | Steps                                                                 | Expected result                                        |
| ----- | --------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| TC-09 | View menu             | Open Menu as a logged-in customer                                     | 15 food cards shown with name, price and category tag  |
| TC-10 | Category filter       | Click "Beverages"                                                     | Only 3 items shown; click "All" to get all back        |
| TC-11 | Unavailable item      | Look for "Cheese Burger" anywhere in the menu                         | Not shown — its `is_available` is 0 in the database    |
| TC-12 | Add to cart           | Click "Add to Cart" on Margherita Pizza                               | Green toast "Item added to cart" slides in top-right, fades after 3s |
| TC-13 | Duplicate add         | Click "Add to Cart" on the same pizza again → open Cart               | One row only, with quantity 2 (not two separate rows)  |
| TC-14 | Increase quantity     | In Cart, press `+`                                                    | Quantity and Total both go up                          |
| TC-15 | Decrease quantity     | Press `−`                                                             | Quantity and Total both go down                        |
| TC-16 | Decrease at qty 1     | Bring an item to quantity 1, then press `−` once more                 | The row is removed from the cart completely            |
| TC-17 | Remove and clear      | Use "Remove" on a row, then "Clear Cart" → confirm the popup          | Cart becomes empty, shows "Your cart is empty"         |
| TC-18 | Cart survives logout  | Add 2 items → Logout → Login again → open Cart                        | Items still there (cart is stored in the MySQL `cart` table) |

## C. Placing an Order

| ID    | What is tested        | Steps                                                                 | Expected result                                        |
| ----- | --------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| TC-19 | Checkout summary      | Add items → Cart → "Proceed to Order"                                 | Order summary lists each item and the correct total    |
| TC-20 | Address pre-filled    | Look at the Delivery Address box                                      | Already filled from the user's saved profile address   |
| TC-21 | Place order           | Click "Place Order"                                                   | Green toast with the Order ID, then moves to My Orders |
| TC-22 | Cart is emptied       | Open Cart after ordering                                              | Cart is now empty                                      |
| TC-23 | Order history         | Open My Orders                                                        | Order shown with items, total, address, status Pending |
| TC-24 | Empty cart order      | With an empty cart, type `localhost:3000/checkout` in the address bar  | Sent back to the Cart page                             |

## D. Admin — Categories and Food Items

| ID    | What is tested        | Steps                                                                 | Expected result                                        |
| ----- | --------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| TC-25 | Admin login           | Login as `admin@food.com` / `admin123`                                | Lands on Orders page; navbar shows Categories / Food Items / Orders instead of Cart / My Orders (Menu stays visible to everyone) |
| TC-26 | Add category          | Categories → name "Combos" → Add                                      | Appears in the table below                             |
| TC-27 | Update category       | Click Edit on "Combos" → change the name → Update                     | Table row shows the new name                           |
| TC-28 | Add food item         | Food Items → pick category, name, price → Add                         | Appears in the table                                   |
| TC-29 | Update food item      | Click Edit → change the price → Update                                | New price shown in the table                           |
| TC-30 | Toggle availability   | Click the green "In Stock" button on any item                         | Turns red "Out of Stock"; item disappears from the customer Menu |
| TC-31 | Delete food item      | Click Delete on the item you added → confirm                          | Row disappears from the table                          |
| TC-32 | Delete category       | Delete a category that still has food items in it                     | Category *and* its food items are both removed (ON DELETE CASCADE) |

## E. Admin — Order Management

| ID    | What is tested        | Steps                                                                 | Expected result                                        |
| ----- | --------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| TC-33 | View all orders       | Admin → Orders                                                        | Shows the customer's order with name, email, phone, address |
| TC-34 | Filter by status      | Click the "Pending" filter button                                     | Only Pending orders shown                              |
| TC-35 | Update status         | Change the dropdown to "Confirmed"                                    | Badge text changes to Confirmed. It stays amber — only Delivered turns green and Cancelled turns red |
| TC-36 | Customer sees update  | Logout → login as Rahul → My Orders                                   | Same order now shows "Confirmed"                       |
| TC-37 | Full status flow      | Move an order Pending → Confirmed → Out for Delivery → Delivered      | Badge turns green at Delivered                         |
| TC-38 | Admin cannot order    | As admin, open Menu and click "Add to Cart"                            | Blue info toast "Admin cannot order food"              |

## F. Security / Access Control

| ID    | What is tested        | Steps                                                                 | Expected result                                        |
| ----- | --------------------- | --------------------------------------------------------------------- | ------------------------------------------------------ |
| TC-39 | Customer blocked from admin page | As Rahul, type `localhost:3000/admin/orders` in the address bar | Redirected to the Menu page                            |
| TC-40 | API needs a token     | Open `localhost:5000/api/cart` directly in the browser                | JSON `{"message":"No token provided"}` with status 401  |
| TC-41 | API needs admin role  | As Rahul (customer), the app cannot reach admin APIs                   | Backend replies 403 "Admin access only"                |
| TC-42 | Passwords are hashed  | In Workbench: `SELECT email, password FROM users;`                     | Passwords are long `$2b$10$...` bcrypt strings, not plain text |
| TC-43 | Price snapshot        | Place an order → admin changes that item's price → reopen My Orders    | Old order still shows the **old** price                 |

---

## Useful checks in MySQL Workbench

Run these while testing to see the database changing underneath the UI:

```sql
USE food_ordering;

-- who is registered
SELECT id, name, email, role FROM users;

-- what is in everyone's cart right now
SELECT * FROM cart;

-- orders with their items
SELECT o.id, u.name, o.total_amount, o.status
FROM orders o JOIN users u ON o.user_id = u.id;

SELECT * FROM order_items;
```
