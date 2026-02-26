<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Allow requests from any origin

function getWikipediaDescription($query) {
    $wikipediaUrl = "https://en.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&exintro=true&explaintext=true&redirects=1&titles=" . urlencode($query);

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $wikipediaUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
    curl_setopt($ch, CURLOPT_USERAGENT, 'E-LOCAL-App/1.0 (http://localhost/E-local)');
    $response = curl_exec($ch);
    curl_close($ch);

    $data = json_decode($response, true);

    if (isset($data['query']['pages'])) {
        $page = reset($data['query']['pages']);
        if (isset($page['extract']) && !empty($page['extract'])) {
            return $page['extract'];
        }
    }
    return null;
}

function getOverpassData($lat, $lon, $radius, $tags) {
    $elements = [];
    foreach ($tags as $k => $v) {
        $elements[] = "node[{$k}={$v}](around:{$radius},{$lat},{$lon});";
        $elements[] = "way[{$k}={$v}](around:{$radius},{$lat},{$lon});";
        $elements[] = "rel[{$k}={$v}](around:{$radius},{$lat},{$lon});";
    }
    $query = "[out:json];\n(\n" . implode("\n", $elements) . "\n);\nout body;\n>;\nout skel qt;";

    $overpassUrl = "https://overpass-api.de/api/interpreter";

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $overpassUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
    curl_setopt($ch, CURLOPT_USERAGENT, 'E-LOCAL-App/1.0 (http://localhost/E-local)');
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, "data=" . urlencode($query));
    $response = curl_exec($ch);
    curl_close($ch);

    $data = json_decode($response, true);
    $names = [];
    if (isset($data['elements'])) {
        foreach ($data['elements'] as $element) {
            if (isset($element['tags']['name'])) {
                $names[] = $element['tags']['name'];
            }
        }
    }
    return array_unique($names);
}

$query = $_GET['query'] ?? '';

if (empty($query)) {
    echo json_encode(['success' => false, 'message' => 'Query parameter is missing.']);
    exit;
}

$nominatimUrl = "https://nominatim.openstreetmap.org/search?q=" . urlencode($query) . "&format=json&addressdetails=1&limit=1";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $nominatimUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_USERAGENT, 'E-LOCAL-App/1.0 (http://localhost/E-local)'); // Required by Nominatim
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode !== 200) {
    echo json_encode(['success' => false, 'message' => 'Failed to fetch data from Nominatim. HTTP Code: ' . $httpCode]);
    exit;
}

$data = json_decode($response, true);

if (!empty($data) && count($data) > 0) {
    $place = $data[0];
    $address = $place['address'];
    $lat = $place['lat'];
    $lon = $place['lon'];

    $wikipediaDescription = getWikipediaDescription($place['name'] ?? $place['display_name']);

    // Fetch hidden gems (e.g., attractions, historic sites, parks)
    $hiddenGemsTags = [
        'tourism' => 'attraction',
        'historic' => 'castle',
        'historic' => 'monument',
        'leisure' => 'park',
        'amenity' => 'fountain',
        'tourism' => 'museum'
    ];
    $hiddenGems = getOverpassData($lat, $lon, 2000, $hiddenGemsTags); // 2km radius

    // Fetch local food/culture (e.g., restaurants, cafes, pubs, theatres)
    $foodCultureTags = [
        'amenity' => 'restaurant',
        'amenity' => 'cafe',
        'amenity' => 'pub',
        'shop' => 'bakery',
        'amenity' => 'theatre',
        'amenity' => 'arts_centre'
    ];
    $foodCulture = getOverpassData($lat, $lon, 2000, $foodCultureTags); // 2km radius

    $result = [
        'success' => true,
        'place_name' => $place['display_name'],
        'lat' => $lat,
        'lon' => $lon,
        'address_details' => [
            'city' => $address['city'] ?? $address['town'] ?? $address['village'] ?? '',
            'district' => $address['county'] ?? '',
            'state' => $address['state'] ?? '',
            'country' => $address['country'] ?? '',
            'full_address' => $place['display_name']
        ],
        'description' => $wikipediaDescription,
        'hidden_gems' => $hiddenGems,
        'food_culture' => $foodCulture
    ];
    echo json_encode($result);
} else {
    echo json_encode(['success' => false, 'message' => 'Place not found.']);
}
?>