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
            if ($id) {
                // Get single worker
                $query = "SELECT * FROM workers WHERE id = :id";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':id', $id);
            } else {
                // Get all workers
                $query = "SELECT * FROM workers WHERE status = 'active' ORDER BY rating DESC";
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
            
        case 'POST':
            // Create new worker
            $data = json_decode(file_get_contents("php://input"), true);
            
            $query = "INSERT INTO workers (name, nationality, age, years_exp, city, salary, languages, skills, rating) 
                     VALUES (:name, :nationality, :age, :years_exp, :city, :salary, :languages, :skills, :rating)";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':name', $data['name']);
            $stmt->bindParam(':nationality', $data['nationality']);
            $stmt->bindParam(':age', $data['age']);
            $stmt->bindParam(':years_exp', $data['years_exp']);
            $stmt->bindParam(':city', $data['city']);
            $stmt->bindParam(':salary', $data['salary']);
            $stmt->bindParam(':languages', $data['languages']);
            $stmt->bindParam(':skills', $data['skills']);
            $rating = $data['rating'] ?? 4.0;
            $stmt->bindParam(':rating', $rating);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Worker created successfully',
                    'data' => ['id' => $db->lastInsertId()]
                ]);
            } else {
                throw new Exception('Failed to create worker');
            }
            break;
            
        case 'PUT':
            // Update worker
            if (!$id) {
                throw new Exception('Worker ID is required');
            }
            
            $data = json_decode(file_get_contents("php://input"), true);
            
            $query = "UPDATE workers SET 
                     name = :name,
                     nationality = :nationality,
                     age = :age,
                     years_exp = :years_exp,
                     city = :city,
                     salary = :salary,
                     languages = :languages,
                     skills = :skills,
                     rating = :rating,
                     status = :status
                     WHERE id = :id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':name', $data['name']);
            $stmt->bindParam(':nationality', $data['nationality']);
            $stmt->bindParam(':age', $data['age']);
            $stmt->bindParam(':years_exp', $data['years_exp']);
            $stmt->bindParam(':city', $data['city']);
            $stmt->bindParam(':salary', $data['salary']);
            $stmt->bindParam(':languages', $data['languages']);
            $stmt->bindParam(':skills', $data['skills']);
            $rating = $data['rating'] ?? 4.0;
            $stmt->bindParam(':rating', $rating);
            $status = $data['status'] ?? 'active';
            $stmt->bindParam(':status', $status);
            $stmt->bindParam(':id', $id);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Worker updated successfully'
                ]);
            } else {
                throw new Exception('Failed to update worker');
            }
            break;
            
        case 'DELETE':
            if (!$id) {
                throw new Exception('Worker ID is required');
            }
            
            $query = "DELETE FROM workers WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $id);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Worker deleted successfully'
                ]);
            } else {
                throw new Exception('Failed to delete worker');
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

