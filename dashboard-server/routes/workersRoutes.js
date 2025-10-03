const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Get all workers
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM workers WHERE status = ? ORDER BY rating DESC',
      ['active']
    );
    res.json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching workers:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get worker by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM workers WHERE id = ?',
      [req.params.id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Worker not found' });
    }
    
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching worker:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create new worker
router.post('/', async (req, res) => {
  try {
    const { name, nationality, age, years_exp, city, salary, languages, skills } = req.body;
    
    const [result] = await pool.query(
      'INSERT INTO workers (name, nationality, age, years_exp, city, salary, languages, skills) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, nationality, age, years_exp, city, salary, languages, skills]
    );
    
    res.status(201).json({
      success: true,
      message: 'Worker added successfully',
      data: { id: result.insertId }
    });
  } catch (error) {
    console.error('Error adding worker:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Update worker
router.put('/:id', async (req, res) => {
  try {
    const { name, nationality, age, years_exp, city, salary, languages, skills, rating, status } = req.body;
    
    const [result] = await pool.query(
      'UPDATE workers SET name = ?, nationality = ?, age = ?, years_exp = ?, city = ?, salary = ?, languages = ?, skills = ?, rating = ?, status = ? WHERE id = ?',
      [name, nationality, age, years_exp, city, salary, languages, skills, rating || 4.0, status || 'active', req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Worker not found' });
    }
    
    res.json({
      success: true,
      message: 'Worker updated successfully'
    });
  } catch (error) {
    console.error('Error updating worker:', error);
    res.status(400).json({ success: false, message: error.message });
  }
});

// Delete worker
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM workers WHERE id = ?',
      [req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Worker not found' });
    }
    
    res.json({
      success: true,
      message: 'Worker deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting worker:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

