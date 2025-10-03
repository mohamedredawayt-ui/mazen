<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Root API endpoint
if ($_SERVER['REQUEST_URI'] === '/api/' || $_SERVER['REQUEST_URI'] === '/api') {
    echo json_encode([
        'message' => '🚀 Live Dashboard API is Running (PHP)',
        'version' => '2.0.0',
        'database' => 'MySQL',
        'endpoints' => [
            'bookings' => '/api/bookings.php',
            'workers' => '/api/workers.php',
            'stats' => '/api/stats.php',
            'visitors' => '/api/visitors.php'
        ]
    ]);
    exit();
}

// Routing
$request_uri = $_SERVER['REQUEST_URI'];
$script_name = dirname($_SERVER['SCRIPT_NAME']);
$request_path = str_replace($script_name, '', $request_uri);
$request_path = trim($request_path, '/');

// Remove query string
$request_path = strtok($request_path, '?');

// Simple routing
switch($request_path) {
    case 'api/bookings.php':
    case 'api/bookings':
        require_once 'api/bookings.php';
        break;
    case 'api/workers.php':
    case 'api/workers':
        require_once 'api/workers.php';
        break;
    case 'api/stats.php':
    case 'api/stats':
        require_once 'api/stats.php';
        break;
    case 'api/visitors.php':
    case 'api/visitors':
        require_once 'api/visitors.php';
        break;
    default:
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Endpoint not found'
        ]);
        break;
}
?>

