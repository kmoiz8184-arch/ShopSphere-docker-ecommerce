
CREATE DATABASE IF NOT EXISTS shopsphere;

USE shopsphere;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(60) NOT NULL,
    price DECIMAL(12,2) NOT NULL,
    image_url VARCHAR(500) NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total_amount DECIMAL(12,2) NOT NULL,
    status VARCHAR(30) DEFAULT 'demo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(12,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, category, price, image_url) VALUES
('Smartphone Pro', 'Phones', 85000,
 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600'),
('Laptop Pro', 'Laptops', 185000,
 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600'),
('Wireless Headphones', 'Audio', 12500,
 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'),
('Smart Watch', 'Accessories', 18000,
 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'),
('Camera', 'Accessories', 65000,
 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600'),
('Bluetooth Speaker', 'Audio', 9500,
 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600'),
('Modern Laptop', 'Laptops', 155000,
 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600'),
('Smart Phone', 'Phones', 72000,
 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600');
