<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

$from = urlencode($_GET['from'] ?? '');
$to   = urlencode($_GET['to'] ?? '');

if (!$from || !$to) {
  echo json_encode(["error"=>"Missing locations"]);
  exit;
}

/* 🔐 YOUR API KEY HERE */
$API_KEY = "YOUR_GOOGLE_MAPS_API_KEY";

$url = "https://maps.googleapis.com/maps/api/distancematrix/json
?origins=$from
&destinations=$to
&key=$API_KEY";

$response = file_get_contents($url);
echo $response;
