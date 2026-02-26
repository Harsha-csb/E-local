<?php
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', 'php_error.log');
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
    echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]);
    exit();
}

// Get the POST data
$id = $_POST['id'] ?? '';
$type = $_POST['type'] ?? '';
$name = $conn->real_escape_string($_POST['name'] ?? '');
$price = floatval($_POST['price'] ?? 0);
$desc = $conn->real_escape_string($_POST['desc'] ?? '');
$city = $conn->real_escape_string($_POST['city'] ?? '');
$image = $conn->real_escape_string($_POST['image'] ?? '');
$map = $conn->real_escape_string($_POST['map'] ?? '');
$season = $conn->real_escape_string($_POST['season'] ?? '');

if (empty($id) || empty($type) || empty($name) || empty($city)) {
    echo json_encode(['success' => false, 'message' => 'ID, Type, Name, and City are required for update.']);
    exit();
}

$table = '';
$update_fields = '';
$bind_types = '';
$bind_values = [];

switch ($type) {
    case 'food':
        $table = 'food';
        $update_fields = '`name` = ?, `price` = ?, `description` = ?, `city` = ?, `image` = ?, `season` = ?';
        $bind_types = 'sdssssi';
        $bind_values = [$name, $price, $desc, $city, $image, $season, $id];
        if (empty($price)) {
            echo json_encode(['success' => false, 'message' => 'Price is required for food items.']);
            exit();
        }
        break;
    case 'place':
        $table = 'places';
        $update_fields = '`name` = ?, `description` = ?, `city` = ?, `image_url` = ?, `map_link` = ?, `season` = ?';
        $bind_types = 'ssssssi';
        $bind_values = [$name, $desc, $city, $image, $map, $season, $id];
        break;
    case 'hidden':
    case 'event':
        $table = 'items'; // Assuming 'hidden' and 'event' are stored in the 'items' table
        $update_fields = '`name` = ?, `description` = ?, `city` = ?, `image` = ?, `map_link` = ?, `season` = ?';
        $bind_types = 'ssssssi';
        $bind_values = [$name, $desc, $city, $image, $map, $season, $id];
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid item type.']);
        exit();
}

// Prepare and execute the update statement
$stmt = $conn->prepare("UPDATE `" . $table . "` SET " . $update_fields . " WHERE id = ?");

if ($stmt === false) {
    echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
    exit();
}

// Dynamically bind parameters
$stmt->bind_param($bind_types, ...$bind_values);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(['success' => true, 'message' => 'Item updated successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Item not found or no changes made.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Error updating item: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>