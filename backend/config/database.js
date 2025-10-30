const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'tohlang2001@',
  database: process.env.DB_NAME || 'attendance_db'  // Changed here
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Create database and table if they don't exist
const initDatabase = () => {
  const createDBQuery = `CREATE DATABASE IF NOT EXISTS attendance_db`;  // Changed here
  const useDBQuery = `USE attendance_db`;  // Changed here
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS Attendance (
      id INT AUTO_INCREMENT PRIMARY KEY,
      employeeName VARCHAR(255) NOT NULL,
      employeeID VARCHAR(100) NOT NULL,
      date DATE NOT NULL,
      status ENUM('Present', 'Absent') NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  connection.query(createDBQuery, (err) => {
    if (err) throw err;
    console.log('Database created or already exists');
    
    connection.query(useDBQuery, (err) => {
      if (err) throw err;
      console.log('Using attendance_db database');  // Changed here
      
      connection.query(createTableQuery, (err) => {
        if (err) throw err;
        console.log('Attendance table created or already exists');
      });
    });
  });
};

module.exports = { connection, initDatabase };