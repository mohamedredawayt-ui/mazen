const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Get all visitors
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const [rows] = await pool.query(
      'SELECT * FROM visitors ORDER BY visit_time DESC LIMIT ?',
      [limit]
    );
    res.json({
      success: true,
      count: rows.length,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching visitors:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get visitor statistics
router.get('/stats', async (req, res) => {
  try {
    // إحصائيات حسب الدولة
    const [countryStats] = await pool.query(
      'SELECT country, COUNT(*) as count FROM visitors GROUP BY country ORDER BY count DESC LIMIT 10'
    );
    
    // إحصائيات حسب المتصفح
    const [browserStats] = await pool.query(
      'SELECT browser, COUNT(*) as count FROM visitors GROUP BY browser ORDER BY count DESC LIMIT 5'
    );
    
    // إحصائيات حسب نوع الجهاز
    const [deviceStats] = await pool.query(
      'SELECT device_type, COUNT(*) as count FROM visitors GROUP BY device_type ORDER BY count DESC'
    );
    
    // إحصائيات حسب الصفحة
    const [pageStats] = await pool.query(
      'SELECT page_visited, COUNT(*) as count FROM visitors GROUP BY page_visited ORDER BY count DESC LIMIT 10'
    );
    
    res.json({
      success: true,
      countryStats,
      browserStats,
      deviceStats,
      pageStats
    });
  } catch (error) {
    console.error('Error fetching visitor stats:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

