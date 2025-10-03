<?php
require_once '../config/database.php';

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

$database = new Database();
$db = $database->connect();

$request_uri = $_SERVER['REQUEST_URI'];

try {
    if (strpos($request_uri, '/stats') !== false) {
        // Get visitor statistics
        
        // Country stats
        $query = "SELECT country, COUNT(*) as count 
                 FROM visitors GROUP BY country 
                 ORDER BY count DESC LIMIT 10";
        $stmt = $db->query($query);
        $countryStats = $stmt->fetchAll();
        
        // Browser stats
        $query = "SELECT browser, COUNT(*) as count 
                 FROM visitors GROUP BY browser 
                 ORDER BY count DESC LIMIT 5";
        $stmt = $db->query($query);
        $browserStats = $stmt->fetchAll();
        
        // Device stats
        $query = "SELECT device_type, COUNT(*) as count 
                 FROM visitors GROUP BY device_type 
                 ORDER BY count DESC";
        $stmt = $db->query($query);
        $deviceStats = $stmt->fetchAll();
        
        // Page stats
        $query = "SELECT page_visited, COUNT(*) as count 
                 FROM visitors GROUP BY page_visited 
                 ORDER BY count DESC LIMIT 10";
        $stmt = $db->query($query);
        $pageStats = $stmt->fetchAll();
        
        echo json_encode([
            'success' => true,
            'countryStats' => $countryStats,
            'browserStats' => $browserStats,
            'deviceStats' => $deviceStats,
            'pageStats' => $pageStats
        ]);
    } else {
        // Get all visitors
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 50;
        
        $query = "SELECT * FROM visitors ORDER BY visit_time DESC LIMIT :limit";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        $result = $stmt->fetchAll();
        
        echo json_encode([
            'success' => true,
            'count' => count($result),
            'data' => $result
        ]);
    }
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>

