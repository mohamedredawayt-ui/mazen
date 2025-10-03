const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Get dashboard statistics
router.get('/', async (req, res) => {
  try {
    // عدد الحجوزات بالساعة
    const [hourlyCount] = await pool.query(
      'SELECT COUNT(*) as total FROM hourly_bookings'
    );
    
    // عدد الحجوزات المعتمدة
    const [approvedCount] = await pool.query(
      'SELECT COUNT(*) as total FROM hourly_bookings WHERE admin_status = ?',
      ['approved']
    );
    
    // عدد الحجوزات المعلقة
    const [pendingCount] = await pool.query(
      'SELECT COUNT(*) as total FROM hourly_bookings WHERE admin_status = ?',
      ['pending']
    );
    
    // إجمالي الإيرادات من الحجوزات المعتمدة
    const [revenueResult] = await pool.query(
      'SELECT SUM(booking_total) as total FROM hourly_bookings WHERE admin_status = ? AND otp_verified = 1',
      ['approved']
    );
    
    // عدد العاملات النشطات
    const [workersCount] = await pool.query(
      'SELECT COUNT(*) as total FROM workers WHERE status = ?',
      ['active']
    );
    
    // عدد الزوار
    const [visitorsCount] = await pool.query(
      'SELECT COUNT(*) as total FROM visitors'
    );
    
    // آخر 5 حجوزات
    const [recentBookings] = await pool.query(
      'SELECT id, full_name, service_price, admin_status, created_at FROM hourly_bookings ORDER BY created_at DESC LIMIT 5'
    );
    
    // إحصائيات الحجوزات حسب الحالة
    const [statusStats] = await pool.query(
      'SELECT admin_status, COUNT(*) as count FROM hourly_bookings GROUP BY admin_status'
    );
    
    // إحصائيات الحجوزات حسب المنطقة
    const [regionStats] = await pool.query(
      'SELECT service_region, COUNT(*) as count FROM hourly_bookings GROUP BY service_region ORDER BY count DESC LIMIT 5'
    );
    
    // إحصائيات الحجوزات حسب الجنسية
    const [nationalityStats] = await pool.query(
      'SELECT service_nationality, COUNT(*) as count FROM hourly_bookings GROUP BY service_nationality ORDER BY count DESC LIMIT 5'
    );

    const stats = {
      totalBookings: hourlyCount[0].total,
      approvedBookings: approvedCount[0].total,
      pendingBookings: pendingCount[0].total,
      totalRevenue: parseFloat(revenueResult[0].total || 0).toFixed(2),
      activeWorkers: workersCount[0].total,
      totalVisitors: visitorsCount[0].total,
      recentBookings,
      statusStats,
      regionStats,
      nationalityStats,
      // بيانات إضافية للعرض
      conversionRate: approvedCount[0].total > 0 
        ? ((approvedCount[0].total / hourlyCount[0].total) * 100).toFixed(1)
        : 0,
      averageBookingValue: hourlyCount[0].total > 0
        ? (parseFloat(revenueResult[0].total || 0) / hourlyCount[0].total).toFixed(2)
        : 0
    };

    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get bookings statistics by date range
router.get('/range', async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    
    let query = 'SELECT DATE(created_at) as date, COUNT(*) as count, SUM(booking_total) as revenue FROM hourly_bookings';
    let params = [];
    
    if (start_date && end_date) {
      query += ' WHERE created_at BETWEEN ? AND ?';
      params = [start_date, end_date];
    }
    
    query += ' GROUP BY DATE(created_at) ORDER BY date DESC';
    
    const [rows] = await pool.query(query, params);
    
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching stats by range:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
