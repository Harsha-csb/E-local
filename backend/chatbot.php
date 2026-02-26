<?php

require_once __DIR__ . '/../vendor/autoload.php';

use BotMan\BotMan\BotManFactory;
use BotMan\BotMan\Drivers\DriverManager;

// Read raw JSON input
$input = json_decode(file_get_contents('php://input'), true);
$message = $input['message'] ?? '';

// Simple manual reply (TEMP TEST)
header('Content-Type: application/json');

if ($message) {
    echo json_encode([
        'reply' => "You said: " . $message
    ]);
} else {
    echo json_encode([
        'reply' => "Hello! Ask me about travel, food, or routes."
    ]);
}
exit;
