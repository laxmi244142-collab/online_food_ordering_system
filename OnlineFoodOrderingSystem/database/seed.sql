-- ==========================================================
-- Sample data for testing / demo
-- Run this AFTER schema.sql
-- ==========================================================

USE food_ordering;

-- ----------------------------------------------------------
-- Login details for demo:
--   Admin    -> admin@food.com  / admin123
--   Customer -> rahul@gmail.com / user123
-- (passwords below are bcrypt hashed)
-- ----------------------------------------------------------
INSERT INTO users (name, email, phone, address, password, role) VALUES
('Admin', 'admin@food.com', '9999999999', 'Restaurant Office',
 '$2b$10$DkvDvZlbtiwDj2vKfu8UaO1A3tfHY6ChFAgH3zKb2vl1pEjpW/Kky', 'admin'),
('Rahul Sharma', 'rahul@gmail.com', '9876543210', 'Thamel, Kathmandu, Nepal',
 '$2b$10$W5zSSdkmAYwQzlFgj.vUm.9w3xr7F.cqaGlokdfsuIhq7q0/8xbwi', 'customer');

-- ----------------------------------------------------------
-- Categories
-- ----------------------------------------------------------
INSERT INTO categories (name, description) VALUES
('Starters', 'Snacks and light bites'),
('Main Course', 'Full meals and curries'),
('Pizza & Burger', 'Fast food items'),
('Beverages', 'Cold and hot drinks'),
('Desserts', 'Sweet dishes');

-- ----------------------------------------------------------
-- Food Items
-- ----------------------------------------------------------
INSERT INTO food_items (category_id, name, description, price, is_available) VALUES
-- Starters
(1, 'Paneer Tikka', 'Grilled paneer cubes with spices', 180.00, 1),
(1, 'Veg Spring Roll', 'Crispy rolls stuffed with vegetables', 120.00, 1),
(1, 'French Fries', 'Salted crispy potato fries', 90.00, 1),

-- Main Course
(2, 'Paneer Butter Masala', 'Paneer cooked in creamy tomato gravy', 220.00, 1),
(2, 'Dal Fry', 'Yellow dal tempered with garlic', 140.00, 1),
(2, 'Veg Biryani', 'Rice cooked with vegetables and spices', 190.00, 1),
(2, 'Chole Bhature', 'Spicy chickpeas with fried bhature', 150.00, 1),

-- Pizza & Burger
(3, 'Margherita Pizza', 'Cheese and tomato pizza', 199.00, 1),
(3, 'Farmhouse Pizza', 'Loaded with onion, capsicum and mushroom', 299.00, 1),
(3, 'Veg Burger', 'Aloo patty burger with sauce', 99.00, 1),
(3, 'Cheese Burger', 'Burger with extra cheese slice', 129.00, 0),

-- Beverages
(4, 'Cold Coffee', 'Chilled coffee with ice cream', 110.00, 1),
(4, 'Fresh Lime Soda', 'Sweet and salted lime soda', 60.00, 1),
(4, 'Masala Chai', 'Indian style tea', 30.00, 1),

-- Desserts
(5, 'Gulab Jamun', 'Two pieces of hot gulab jamun', 70.00, 1),
(5, 'Chocolate Brownie', 'Brownie served with chocolate sauce', 130.00, 1);
