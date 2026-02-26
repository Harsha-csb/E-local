<?php
error_reporting(0); // Suppress all PHP errors
ob_start(); // Start output buffering
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

// Database connection details
$servername = "localhost";
$username = "root"; // Default XAMPP username
$password = "";     // Default XAMPP password
$dbname = "elocal"; // Your database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    ob_end_clean(); // Clean the output buffer
    echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]);
    exit();
}

// Get the POST data
$id = $_POST['id'] ?? '';
$type = $_POST['type'] ?? '';

if (empty($id) || empty($type)) {
    ob_end_clean(); // Clean the output buffer
    echo json_encode(['success' => false, 'message' => 'Item ID and type are required.']);
    exit();
}

$table = '';
switch ($type) {
    case 'food':
        $table = 'food';
        break;
    case 'place':
        $table = 'places';
        break;
    case 'hidden':
        $table = 'hidden_places';
        break;
    default:
        $table = 'items';
        break;
}

// Prepare and execute the delete statement
$stmt = $conn->prepare("DELETE FROM `" . $table . "` WHERE id = ?");

if ($stmt === false) {
    ob_end_clean(); // Clean the output buffer
    echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
    exit();
}

$stmt->bind_param("i", $id); // Assuming ID is an integer

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        ob_end_clean(); // Clean the output buffer
        echo json_encode(['success' => true, 'message' => 'Item deleted successfully!']);
    } else {
        ob_end_clean(); // Clean the output buffer
        echo json_encode(['success' => false, 'message' => 'Item not found or already deleted.']);
    }
} else {
    ob_end_clean(); // Clean the output buffer
    echo json_encode(['success' => false, 'message' => 'Error deleting item: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
