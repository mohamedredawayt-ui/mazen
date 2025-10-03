const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Get all hourly bookings
router.get('/hourly', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM hourly_bookings ORDER BY created_at DESC LIMIT 100'
    );
    res.json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching hourly bookings:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get hourly booking by ID
router.get('/hourly/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM hourly_bookings WHERE id = ?',
      [req.params.id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update booking status (admin)
router.put('/hourly/:id/status', async (req, res) => {
  try {
    const { admin_status, admin_note, pay_date } = req.body;
    
    const [result] = await pool.query(
      'UPDATE hourly_bookings SET admin_status = ?, admin_note = ?, pay_date = ? WHERE id = ?',
      [admin_status, admin_note || null, pay_date || null, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    
    res.json({
      success: true,
      message: 'Booking status updated successfully'
    });
  } catch (error) {
    console.error('Error updating booking:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete booking
router.delete('/hourly/:id', async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM hourly_bookings WHERE id = ?',
      [req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    
    res.json({
      success: true,
      message: 'Booking deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting booking:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get monthly contracts
router.get('/monthly', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM monthly_contracts ORDER BY created_at DESC'
    );
    res.json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching monthly contracts:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get bookings by status
router.get('/status/:status', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM hourly_bookings WHERE admin_status = ? ORDER BY created_at DESC',
      [req.params.status]
    );
    res.json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching bookings by status:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

