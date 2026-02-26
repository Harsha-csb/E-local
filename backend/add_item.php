<?php
error_reporting(0);
ini_set('display_errors', 0);
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
header('Content-Type: application/json');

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
// For FormData, data is in $_POST and files in $_FILES
$name = $conn->real_escape_string($_POST['name'] ?? '');
$price = floatval($_POST['price'] ?? 0);
$desc = $conn->real_escape_string($_POST['desc'] ?? '');
$city = $conn->real_escape_string($_POST['city'] ?? '');
$type = $conn->real_escape_string($_POST['type'] ?? '');
$map = $conn->real_escape_string($_POST['map'] ?? '');
$season = $conn->real_escape_string($_POST['season'] ?? '');

$image = ''; // Initialize image variable

// Handle image upload
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $fileTmpPath = $_FILES['image']['tmp_name'];
    $fileName = $_FILES['image']['name'];
    $fileSize = $_FILES['image']['size'];
    $fileType = $_FILES['image']['type'];
    $fileNameCmps = explode(".", $fileName);
    $fileExtension = strtolower(end($fileNameCmps));

    $allowedfileExtensions = array('jpg', 'gif', 'png', 'jpeg', 'webp', 'jfif');
    if (in_array($fileExtension, $allowedfileExtensions)) {
        $uploadFileDir = __DIR__ . '/uploads/';
        $dest_path = $uploadFileDir . uniqid() . '.' . $fileExtension;

        if (move_uploaded_file($fileTmpPath, $dest_path)) {
            $image = 'backend/uploads/' . basename($dest_path); // Store relative path
        } else {
            echo json_encode(['success' => false, 'message' => 'There was an error moving the uploaded file.']);
            exit();
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Upload failed. Allowed file types: ' . implode(',', $allowedfileExtensions)]);
        exit();
    }


    } // Missing closing brace for the if (isset($_FILES['image'])) block

// Basic validation
if (empty($name) || empty($city) || empty($type)) {
    echo json_encode(['success' => false, 'message' => 'Name, City, and Type are required.']);
    exit();
}

// Ensure price is 0 for non-food items if not provided
if ($type !== 'food') {
    $price = 0;
} else {
    // For food items, price is required
    if (empty($_POST['price'])) {
        echo json_encode(['success' => false, 'message' => 'Price is required for food items.']);
        exit();
    }
}

// Route insert depending on type
$stmt = null;
if ($type === 'food') {
    $category = $season ? $season : '';
    $stmt = $conn->prepare("INSERT INTO `food` (`name`, `description`, `price`, `image_url`, `map_link`, `category`, `city`) VALUES (?, ?, ?, ?, ?, ?, ?)");
    if ($stmt === false) {
        echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
        exit();
    }
    $stmt->bind_param('ssdssss', $name, $desc, $price, $image, $map, $category, $city);
} else if ($type === 'hidden') {
    $category = $season ? $season : '';
    $stmt = $conn->prepare("INSERT INTO `hidden_places` (`name`, `description`, `image_url`, `category`, `city`) VALUES (?, ?, ?, ?, ?)");
    if ($stmt === false) {
        echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
        exit();
    }
    $stmt->bind_param('sssss', $name, $desc, $image, $category, $city);
} else {
    $stmt = $conn->prepare("INSERT INTO `items` (`name`, `description`, `price`, `image_url`, `type`, `season`, `city`) VALUES (?, ?, ?, ?, ?, ?, ?)");
    if ($stmt === false) {
        echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
        exit();
    }
    $stmt->bind_param('ssdsiss', $name, $desc, $price, $image, $type, $season, $city);
}

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Item added successfully!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error adding item: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
