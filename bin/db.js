// db.js
require('dotenv').config();
const mysql = require('mysql2');

let connection = null;

function createDbConnection() {
    if (!connection) {
        console.log('Creating new database connection');
        connection = mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'downtown_donuts'
        });

        connection.connect(err => {
            if (err) {
                console.error('Error connecting to database:', err);
                connection = null; // Reset so we can retry
            } else {
                console.log('Database connected!');
            }
        });
    } else {
        console.log('Using existing database connection');
    }
    return connection;
}

// Middleware to attach the connection to the request object
function dbMiddleware(req, res, next) {
    req.db = createDbConnection();
    if (!req.db) {
        console.error('Database connection not available');
    }
    next();
}

// Function to close the connection (for graceful shutdown)
function closeDbConnection() {
    if (connection) {
        connection.end(err => {
            if (err) {
                console.error('Error closing database connection:', err);
            } else {
                console.log('Database connection closed.');
                connection = null;
            }
        });
    }
}

module.exports = { dbMiddleware, createDbConnection, closeDbConnection };
