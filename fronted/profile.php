<?php
session_start();

if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true || $_SESSION['user_type'] !== 'user') {
    header('Location: login.html');
    exit();
}

$username = htmlspecialchars($_SESSION['user_username'] ?? 'Guest');
$email = htmlspecialchars($_SESSION['user_email'] ?? 'N/A');
$userId = htmlspecialchars($_SESSION['user_id'] ?? 'N/A');

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Profile</title>
    <link rel="stylesheet" href="style.css">
    <script type="module" src="script.js"></script>
</head>
<body>
    <header class="site-header">
        <div class="container header-inner">
            <a href="index.php" class="brand">E-local<span>🌍</span></a>
            <nav class="main-nav">
                <a href="food.php">Food</a>
                <a href="places.php">Places</a>
                <a href="hidden.php">Hidden Gems</a>
                <a href="admin.php">Admin</a>
            </nav>
            <div class="nav-actions">
                <span class="user-profile-info">Welcome, <?php echo $username; ?>!</span>
                <div class="profile-button" id="profileButton"><img src="../backend/uploads/image.png" alt="Profile"></div>
                <button class="btn ghost" id="logoutButton">Logout</button>
            </div>
        </div>
    </header>

    <main class="section soft">
        <div class="container">
            <h2 class="section-title">User Profile</h2>
            <div class="profile-details">
                <p><strong>Username:</strong> <?php echo $username; ?></p>
                <p><strong>Email:</strong> <?php echo $email; ?></p>
                <p><strong>User ID:</strong> <?php echo $userId; ?></p>
                <!-- Add more user details here as needed -->
            </div>
        </div>
    </main>

    <footer class="site-footer">
        <div class="container">
            <p>&copy; 2023 E-local. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>
