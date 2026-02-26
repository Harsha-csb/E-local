<?php
ob_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Database connection details
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "elocal";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]);
    exit();
}

$hidden_places = [];
$location = $_GET['location'] ?? '';

if (!empty($location)) {
    $search_location = '%' . $conn->real_escape_string($location) . '%';
    $sql = "SELECT id, name, description, city, image_url FROM hidden_places WHERE city LIKE ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $search_location);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result) {
        while ($row = $result->fetch_assoc()) {
            $row['type'] = 'hidden';
            $hidden_places[] = $row;
        }
    }
    $stmt->close();
} else {
    $sql = "SELECT id, name, description, city, image_url FROM hidden_places";
    $result = $conn->query($sql);

    if ($result) {
        while ($row = $result->fetch_assoc()) {
            $row['type'] = 'hidden';
            $hidden_places[] = $row;
        }
    }
}

$conn->close();

ob_clean();
echo json_encode(['success' => true, 'items' => $hidden_places]);
exit();
?>
