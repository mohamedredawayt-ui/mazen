<?php
require_once '../config/database.php';

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

$database = new Database();
$db = $database->connect();

$method = $_SERVER['REQUEST_METHOD'];
$request_uri = $_SERVER['REQUEST_URI'];

// Parse URL to get ID if exists
$parts = explode('/', trim($request_uri, '/'));
$id = isset($parts[count($parts) - 1]) && is_numeric($parts[count($parts) - 1]) ? $parts[count($parts) - 1] : null;

try {
    switch($method) {
        case 'GET':
            if (strpos($request_uri, '/status/') !== false) {
                // Get bookings by status
                $status = $parts[count($parts) - 1];
                $query = "SELECT * FROM hourly_bookings WHERE admin_status = :status ORDER BY created_at DESC";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':status', $status);
            } elseif ($id) {
                // Get single booking
                $query = "SELECT * FROM hourly_bookings WHERE id = :id";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':id', $id);
            } else {
                // Get all bookings
                $query = "SELECT * FROM hourly_bookings ORDER BY created_at DESC LIMIT 100";
                $stmt = $db->prepare($query);
            }
            
            $stmt->execute();
            $result = $stmt->fetchAll();
            
            echo json_encode([
                'success' => true,
                'count' => count($result),
                'data' => $id ? ($result[0] ?? null) : $result
            ]);
            break;
            
        case 'PUT':
            // Update booking status
            $data = json_decode(file_get_contents("php://input"), true);
            
            if (!$id) {
                throw new Exception('Booking ID is required');
            }
            
            $query = "UPDATE hourly_bookings SET 
                     admin_status = :admin_status,
                     admin_note = :admin_note,
                     pay_date = :pay_date
                     WHERE id = :id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':admin_status', $data['admin_status']);
            $stmt->bindParam(':admin_note', $data['admin_note']);
            $stmt->bindParam(':pay_date', $data['pay_date']);
            $stmt->bindParam(':id', $id);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Booking updated successfully'
                ]);
            } else {
                throw new Exception('Failed to update booking');
            }
            break;
            
        case 'DELETE':
            if (!$id) {
                throw new Exception('Booking ID is required');
            }
            
            $query = "DELETE FROM hourly_bookings WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $id);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Booking deleted successfully'
                ]);
            } else {
                throw new Exception('Failed to delete booking');
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode([
                'success' => false,
                'message' => 'Method not allowed'
            ]);
            break;
    }
} catch(Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>

