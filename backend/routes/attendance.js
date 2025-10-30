const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// GET all attendance records
router.get('/', (req, res) => {
  console.log('📥 GET /api/attendance - Fetching all records');
  
  Attendance.getAll((err, results) => {
    if (err) {
      console.error('❌ Error fetching attendance:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch attendance records',
        details: err.message 
      });
    }
    console.log(`✅ Found ${results.length} attendance records`);
    res.json(results);
  });
});

// POST new attendance record
router.post('/', (req, res) => {
  console.log('📥 POST /api/attendance - Body:', req.body);
  
  const { employeeName, employeeID, date, status } = req.body;

  // Validation
  if (!employeeName || !employeeID || !date || !status) {
    console.log('❌ Validation failed: Missing required fields');
    return res.status(400).json({ 
      error: 'All fields are required',
      required: ['employeeName', 'employeeID', 'date', 'status']
    });
  }

  if (!['Present', 'Absent'].includes(status)) {
    console.log('❌ Validation failed: Invalid status');
    return res.status(400).json({ 
      error: 'Status must be Present or Absent',
      received: status 
    });
  }

  const attendanceData = { employeeName, employeeID, date, status };

  Attendance.create(attendanceData, (err, results) => {
    if (err) {
      console.error('❌ Error creating attendance:', err);
      
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ 
          error: 'Attendance already recorded for this employee on this date' 
        });
      }
      
      return res.status(500).json({ 
        error: 'Failed to create attendance record',
        details: err.message 
      });
    }
    
    console.log(`✅ Attendance recorded successfully with ID: ${results.insertId}`);
    res.status(201).json({ 
      message: 'Attendance recorded successfully', 
      id: results.insertId,
      record: { ...attendanceData, id: results.insertId }
    });
  });
});

// DELETE attendance record
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  console.log(`📥 DELETE /api/attendance/${id}`);

  Attendance.delete(id, (err, results) => {
    if (err) {
      console.error('❌ Error deleting attendance:', err);
      return res.status(500).json({ 
        error: 'Failed to delete attendance record',
        details: err.message 
      });
    }
    
    if (results.affectedRows === 0) {
      console.log(`❌ Record not found with ID: ${id}`);
      return res.status(404).json({ 
        error: 'Record not found',
        id: id 
      });
    }

    console.log(`✅ Attendance record deleted successfully: ${id}`);
    res.json({ 
      message: 'Attendance record deleted successfully',
      id: id 
    });
  });
});

// GET attendance by date
router.get('/date/:date', (req, res) => {
  const { date } = req.params;
  console.log(`📥 GET /api/attendance/date/${date}`);

  Attendance.getByDate(date, (err, results) => {
    if (err) {
      console.error('❌ Error fetching attendance by date:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch attendance records for date',
        details: err.message 
      });
    }
    console.log(`✅ Found ${results.length} records for date: ${date}`);
    res.json(results);
  });
});

// SEARCH attendance
router.get('/search/:query', (req, res) => {
  const { query } = req.params;
  console.log(`📥 GET /api/attendance/search/${query}`);

  Attendance.search(query, (err, results) => {
    if (err) {
      console.error('❌ Error searching attendance:', err);
      return res.status(500).json({ 
        error: 'Failed to search attendance records',
        details: err.message 
      });
    }
    console.log(`✅ Found ${results.length} records matching: ${query}`);
    res.json(results);
  });
});

module.exports = router;