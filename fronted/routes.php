<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>E-LOCAL | Smart Routes</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="style.css">

</head>

<body>

<!-- ================= HEADER ================= -->
<header class="site-header">
  <div class="container header-inner">

    <a href="index.php" class="brand">
      E-LOCAL <span class="earth">🌍</span>
    </a>

    <nav class="main-nav">
      <a href="places.php">Places</a>
      <a href="hidden.php">Hidden Gems</a>
      <a href="food.php">Food</a>
      <a href="routes.php">Routes</a>
      <a href="events.html">Events</a>
    </nav>

    <div class="nav-actions">
      <input id="globalSearch" placeholder="Search city / place..." />
      <button class="btn small" id="globalSearchButton">Search</button>
      <button class="btn ghost small" id="themeToggle">🌓</button>
      <button class="btn ghost" id="loginButton">Login</button>
    </div>

  </div>
</header>

<!-- ================= MAIN ================= -->
<main>

<!-- ================= ROUTE & BUDGET PLANNER ================= -->
<section class="section">
  <div class="container">

    <h2 class="section-title">🛣 Smart Route & Budget Planner</h2>
    <p style="text-align:center;margin-bottom:50px;">
      Get distance, travel time, transport cost & budget estimation
    </p>

    <div class="features-grid">

      <!-- ROUTE INPUTS -->
      <div class="feature-card">
        <h3>📍 Route Search</h3>

        <input id="routeFrom" placeholder="Starting Point" style="margin-bottom:12px">
        <input id="routeTo" placeholder="Destination" style="margin-bottom:12px">

        <label for="transportMode" style="display: block; margin-bottom: 8px; font-weight: bold;">Select Transport Mode:</label>
        <select id="transportMode" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; margin-bottom: 20px;">
          <option value="car">Car</option>
          <option value="bus">Bus</option>
          <option value="train">Train</option>
          <option value="flight">Flight</option>
        </select>

        <label for="numDays" style="display: block; margin-bottom: 8px; font-weight: bold;">Number of Days:</label>
        <input id="numDays" type="number" value="1" min="1" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; margin-bottom: 20px;">

        <label for="numPeople" style="display: block; margin-bottom: 8px; font-weight: bold;">Number of People:</label>
        <input id="numPeople" type="number" value="1" min="1" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; margin-bottom: 20px;">

        <label for="stayType" style="display: block; margin-bottom: 8px; font-weight: bold;">Stay Type:</label>
        <select id="stayType" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; margin-bottom: 20px;">
          <option value="budget">Budget</option>
          <option value="standard">Standard</option>
          <option value="luxury">Luxury</option>
        </select>

        <label for="foodPreference" style="display: block; margin-bottom: 8px; font-weight: bold;">Food Preference:</label>
        <select id="foodPreference" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px; margin-bottom: 20px;">
          <option value="budget">Budget</option>
          <option value="moderate">Moderate</option>
          <option value="premium">Premium</option>
        </select>

        <button class="btn large" style="margin-top:20px" id="planMyTripButton">
          Plan My Trip
        </button>
      </div>

      <!-- ROUTE DETAILS & TRANSPORT -->
      <div class="feature-card">
        <h3>🗺 Route Summary</h3>
        <div id="routeResults">
          <p class="muted">Enter locations to view route details</p>
        </div>

        <h3>💰 Estimated Budget</h3>
        <div id="budgetDetails">
          <p class="muted">Budget will appear here after planning your trip.</p>
        </div>
      </div>

    </div>



    <!-- MAP CONTAINER -->
    <div class="feature-card" style="margin-top: 20px;">
      <h3>🗺 Interactive Map</h3>
      <div id="map" style="height: 400px;"></div>
    </div>


    <!-- DETAILED DIRECTIONS -->
    <div class="route-details" style="margin-top:50px;">
      <h3>Detailed Directions</h3>
      <div id="detailedDirections" class="collapsible">
        <p class="muted">Directions will appear here after planning your trip.</p>
      </div>
    </div>

    <!-- PERFECT PLAN / ITINERARY -->
    <div class="itinerary-planner" style="margin-top:50px;">
      <h2 class="section-title">🗓 Your Perfect Plan</h2>
      <div id="itinerary">
        <p class="muted">Your detailed itinerary will appear here.</p>
      </div>
    </div>

    <!-- BUDGET PLAN SECTION -->
    <div class="budget-plan-section" style="margin-top:50px;">
      <h2 class="section-title">💰 Detailed Budget Plan</h2>
      <div id="budgetPlanResults">
        <p class="muted">Your detailed budget plan will appear here after planning your trip.</p>
      </div>
    </div>

    <!-- NEARBY SUGGESTIONS -->
    <div id="nearbySuggestions" style="margin-top:50px;">
      <!-- Suggestions will be loaded here by script.js -->
    </div>

    <!-- MONEY SAVING TIPS -->
    <div id="moneySavingTips" style="margin-top:50px;">
      <!-- Money saving tips will be loaded here by script.js -->
    </div>

  </div>
</section>

<!-- ================= QUICK TIPS ================= -->
<section class="section">
  <div class="container">

    <h2 class="section-title">✨ Travel Tips</h2>

    <div class="audience-grid">
      <div class="audience-card">🚌 Use buses for cheapest travel</div>
      <div class="audience-card">🛺 Autos best for short distances</div>
      <div class="audience-card">🚕 Cabs save time, cost more</div>
      <div class="audience-card">🍽 Eat local to reduce budget</div>
    </div>

  </div>
</section>

</main>

<!-- ================= FOOTER ================= -->
<footer class="site-footer">
  © 2025 E-LOCAL • Everyone is Local
</footer>

  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script type="module" src="script.js"></script>
<?php include 'chatbot_widget.php'; ?>
</body>
</html>