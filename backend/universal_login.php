<?php
header('Content-Type: application/json');
error_reporting(0);
ini_set('display_errors', 0);

$conn = new mysqli("localhost", "root", "", "elocal");

if ($conn->connect_error) {
    echo json_encode(["success"=>false,"message"=>"DB connection failed"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["success"=>false,"message"=>"Invalid input"]);
    exit;
}

$identifier = $data['identifier'];
$password = $data['password'];

// --- Attempt Admin Login ---
$stmt = $conn->prepare("SELECT id, email, password FROM admin WHERE email = ?");
if ($stmt === false) {
    echo json_encode(['success' => false, 'message' => 'Admin login query preparation failed: ' . $conn->error]);
    exit();
}
$stmt->bind_param("s", $identifier);
$stmt->execute();
$result = $stmt->get_result();

$login_successful = false;
$redirect_url = '';

if ($result->num_rows === 1) {
    $admin = $result->fetch_assoc();
    if ($password === $admin['password']) {
        session_start();
        $_SESSION['logged_in'] = true;
        $_SESSION['user_id'] = $admin['id'];
        $_SESSION['user_email'] = $admin['email'];
        $_SESSION['user_type'] = 'admin';
        $login_successful = true;
        $redirect_url = '../fronted/admin.php';
    }
}
$stmt->close();

// --- Attempt User Login (if not already logged in as admin) ---
if (!$login_successful) {
    $stmt = $conn->prepare("SELECT id, username, email, password FROM user_login_details WHERE username = ? OR email = ?");
    if ($stmt === false) {
        echo json_encode(['success' => false, 'message' => 'User login query preparation failed: ' . $conn->error]);
        exit();
    }
    $stmt->bind_param("ss", $identifier, $identifier);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        if ($password === $user['password']) {
            session_start();
            $_SESSION['logged_in'] = true;
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_username'] = $user['username'];
            $_SESSION['user_email'] = $user['email'];
            $_SESSION['user_type'] = 'user';
            $_SESSION['show_welcome_popup'] = true;
            $login_successful = true;
            $redirect_url = '../fronted/index.php';
        }
    }
    $stmt->close();
}

if ($login_successful) {
    echo json_encode(['success' => true, 'message' => 'Login successful!', 'redirect' => $redirect_url]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid credentials.']);
}

$conn->close();
?>