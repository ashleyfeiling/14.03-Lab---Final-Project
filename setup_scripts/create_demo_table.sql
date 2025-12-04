-- Downtown Donuts Database Setup
CREATE DATABASE IF NOT EXISTS downtown_donuts;

USE downtown_donuts;

-- Comments table for customer feedback
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert some sample comments for demonstration
INSERT INTO comments (name, email, message) VALUES 
('Sarah M.', 'sarah@example.com', 'Best donuts in town! The maple bacon is absolutely incredible. Been coming here since I was a kid.'),
('Mike T.', 'mike@example.com', 'Love the coffee and friendly staff. This place feels like home every morning.'),
('Emily R.', 'emily@example.com', 'The glazed donuts are perfection! My whole family looks forward to our Saturday morning visits.');
