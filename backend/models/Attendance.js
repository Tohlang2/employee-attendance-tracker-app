const { connection } = require('../config/database');

class Attendance {
  static getAll(callback) {
    const query = 'SELECT * FROM Attendance ORDER BY date DESC, createdAt DESC';
    connection.query(query, callback);
  }

  static create(attendanceData, callback) {
    const { employeeName, employeeID, date, status } = attendanceData;
    const query = 'INSERT INTO Attendance (employeeName, employeeID, date, status) VALUES (?, ?, ?, ?)';
    connection.query(query, [employeeName, employeeID, date, status], callback);
  }

  static delete(id, callback) {
    const query = 'DELETE FROM Attendance WHERE id = ?';
    connection.query(query, [id], callback);
  }

  static getByDate(date, callback) {
    const query = 'SELECT * FROM Attendance WHERE date = ? ORDER BY createdAt DESC';
    connection.query(query, [date], callback);
  }

  static search(queryText, callback) {
    const query = `
      SELECT * FROM Attendance 
      WHERE employeeName LIKE ? OR employeeID LIKE ? 
      ORDER BY date DESC, createdAt DESC
    `;
    const searchTerm = `%${queryText}%`;
    connection.query(query, [searchTerm, searchTerm], callback);
  }
}

module.exports = Attendance;