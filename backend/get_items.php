<?php
ob_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

error_reporting(E_ALL); // Enable all error reporting
ini_set('display_errors', 1); // Display errors directly in the output

// Database connection details
$servername = "localhost";
$username = "root"; // Default XAMPP username
$password = "";     // Default XAMPP password
$dbname = "elocal";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    ob_clean();
    echo json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]);
    exit();
}

$items = [];

// Fetch food items
try {
    $sql_food = "SELECT id, name, price, description, city, image_url, 'food' as type, category FROM food";
    $result_food = $conn->query($sql_food);

    if ($result_food) {
        while ($row = $result_food->fetch_assoc()) {
            $items[] = $row;
        }
    }
} catch (mysqli_sql_exception $e) {
    // Log error but continue if food table doesn't exist
    error_log("Error fetching food items: " . $e->getMessage());
    // Optionally, you can send this to the frontend as a warning, but for now, just log.
}

// Fetch place items
try {
    $sql_places = "SELECT id, name, description, city, image_url, 'place' as type FROM places";
    $result_places = $conn->query($sql_places);

    if ($result_places) {
        while ($row = $result_places->fetch_assoc()) {
            $items[] = $row;
        }
    }
} catch (mysqli_sql_exception $e) {
    // Log error but continue if places table doesn't exist
    error_log("Error fetching place items: " . $e->getMessage());
    // Optionally, you can send this to the frontend as a warning, but for now, just log.
}

// Fetch hidden places
try {
    $sql_hidden = "SELECT id, name, description, city, image_url, 'hidden' as type, category FROM hidden_places";
    $result_hidden = $conn->query($sql_hidden);

    if ($result_hidden) {
        while ($row = $result_hidden->fetch_assoc()) {
            $items[] = $row;
        }
    }
} catch (mysqli_sql_exception $e) {
    error_log("Error fetching hidden places: " . $e->getMessage());
}

// Fetch events
try {
    $sql_events = "SELECT id, name, description, city, image_url, 'event' as type, date, start_time, end_time, venue, category, map_link as map, price, season FROM events";
    $result_events = $conn->query($sql_events);

    if ($result_events) {
        while ($row = $result_events->fetch_assoc()) {
            $items[] = $row;
        }
    }
} catch (mysqli_sql_exception $e) {
    error_log("Error fetching events: " . $e->getMessage());
}

// Fetch hidden and event items from the 'items' table
try {
    $sql_items = "SELECT id, name, description, city, image_url, type, season, price FROM items";
    $result_items = $conn->query($sql_items);

    if ($result_items) {
        while ($row = $result_items->fetch_assoc()) {
            $items[] = $row;
        }
    }
} catch (mysqli_sql_exception $e) {
    error_log("Error fetching hidden/event items: " . $e->getMessage());
}

$conn->close();

ob_clean();
echo json_encode(['success' => true, 'items' => $items]);
exit();
?>
