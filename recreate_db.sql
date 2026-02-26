-- Create the database
CREATE DATABASE IF NOT EXISTS elocal;
USE elocal;

-- Table: admin
DROP TABLE IF EXISTS admin;
CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample admin data (plain text password as per user's request)
INSERT INTO admin (email, password) VALUES
('admin@example.com', 'admin123');

-- Table: user_login_details
DROP TABLE IF EXISTS user_login_details;
CREATE TABLE IF NOT EXISTS user_login_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- Storing plain text password as per user's request
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample user data (plain text password as per user's request)
INSERT INTO user_login_details (username, email, password) VALUES
('testuser', 'user@example.com', 'user123');

-- Table: food
DROP TABLE IF EXISTS food;
CREATE TABLE IF NOT EXISTS food (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    image_url VARCHAR(255),
    map_link VARCHAR(255),
    category VARCHAR(100),
    city VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample food data
INSERT INTO food (name, description, price, image_url, category, city) VALUES
('Pizza', 'Delicious pepperoni pizza', 12.99, 'https://example.com/pizza.jpg', 'Italian', 'Rome'),
('Burger', 'Classic beef burger with cheese', 8.50, 'https://example.com/burger.jpg', 'Fast Food', 'New York');

-- Table: places
DROP TABLE IF EXISTS places;
CREATE TABLE IF NOT EXISTS places (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    image_url VARCHAR(255),
    category VARCHAR(100),
    city VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample places data
INSERT INTO places (name, description, latitude, longitude, image_url, category, city) VALUES
('Eiffel Tower', 'Iconic landmark in Paris', 48.8584, 2.2945, 'https://example.com/eiffel.jpg', 'Landmark', 'Paris'),
('Central Park', 'Large urban park in New York City', 40.785091, -73.968285, 'https://example.com/centralpark.jpg', 'Park', 'New York');

-- Table: items (This table seems to be a generic one, let's assume it's for other general items)
DROP TABLE IF EXISTS items;
CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    image_url VARCHAR(255),
    type VARCHAR(100),
    season VARCHAR(100),
    city VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample items data
INSERT INTO items (name, description, price, image_url, type, season, city) VALUES
('Summer Dress', 'Light and airy summer dress', 35.00, 'https://example.com/dress.jpg', 'Apparel', 'Summer', 'Los Angeles'),
('Winter Coat', 'Warm winter coat', 120.00, 'https://example.com/coat.jpg', 'Apparel', 'Winter', 'London');