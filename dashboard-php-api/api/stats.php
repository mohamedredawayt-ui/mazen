<?php
require_once '../config/database.php';

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

$database = new Database();
$db = $database->connect();

try {
    // Total bookings
    $query = "SELECT COUNT(*) as total FROM hourly_bookings";
    $stmt = $db->query($query);
    $totalBookings = $stmt->fetch()['total'];
    
    // Approved bookings
    $query = "SELECT COUNT(*) as total FROM hourly_bookings WHERE admin_status = 'approved'";
    $stmt = $db->query($query);
    $approvedBookings = $stmt->fetch()['total'];
    
    // Pending bookings
    $query = "SELECT COUNT(*) as total FROM hourly_bookings WHERE admin_status = 'pending'";
    $stmt = $db->query($query);
    $pendingBookings = $stmt->fetch()['total'];
    
    // Total revenue
    $query = "SELECT SUM(booking_total) as total FROM hourly_bookings WHERE admin_status = 'approved' AND otp_verified = 1";
    $stmt = $db->query($query);
    $totalRevenue = $stmt->fetch()['total'] ?? 0;
    
    // Active workers
    $query = "SELECT COUNT(*) as total FROM workers WHERE status = 'active'";
    $stmt = $db->query($query);
    $activeWorkers = $stmt->fetch()['total'];
    
    // Total visitors
    $query = "SELECT COUNT(*) as total FROM visitors";
    $stmt = $db->query($query);
    $totalVisitors = $stmt->fetch()['total'];
    
    // Recent bookings
    $query = "SELECT id, full_name, service_price, admin_status, created_at 
             FROM hourly_bookings ORDER BY created_at DESC LIMIT 5";
    $stmt = $db->query($query);
    $recentBookings = $stmt->fetchAll();
    
    // Status stats
    $query = "SELECT admin_status, COUNT(*) as count 
             FROM hourly_bookings GROUP BY admin_status";
    $stmt = $db->query($query);
    $statusStats = $stmt->fetchAll();
    
    // Region stats
    $query = "SELECT service_region, COUNT(*) as count 
             FROM hourly_bookings GROUP BY service_region 
             ORDER BY count DESC LIMIT 5";
    $stmt = $db->query($query);
    $regionStats = $stmt->fetchAll();
    
    // Nationality stats
    $query = "SELECT service_nationality, COUNT(*) as count 
             FROM hourly_bookings GROUP BY service_nationality 
             ORDER BY count DESC LIMIT 5";
    $stmt = $db->query($query);
    $nationalityStats = $stmt->fetchAll();
    
    // Calculate conversion rate and average booking value
    $conversionRate = $totalBookings > 0 ? round(($approvedBookings / $totalBookings) * 100, 1) : 0;
    $averageBookingValue = $totalBookings > 0 ? round($totalRevenue / $totalBookings, 2) : 0;
    
    echo json_encode([
        'totalBookings' => (int)$totalBookings,
        'approvedBookings' => (int)$approvedBookings,
        'pendingBookings' => (int)$pendingBookings,
        'totalRevenue' => number_format($totalRevenue, 2, '.', ''),
        'activeWorkers' => (int)$activeWorkers,
        'totalVisitors' => (int)$totalVisitors,
        'recentBookings' => $recentBookings,
        'statusStats' => $statusStats,
        'regionStats' => $regionStats,
        'nationalityStats' => $nationalityStats,
        'conversionRate' => $conversionRate,
        'averageBookingValue' => number_format($averageBookingValue, 2, '.', '')
    ]);
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>

