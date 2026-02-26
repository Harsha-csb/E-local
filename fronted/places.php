<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>E-LOCAL | Places</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

<header class="site-header">
  <div class="container header-inner">

    <a href="index.php" class="brand">
      E-LOCAL <span class="earth">🌍</span>
    </a>

    <!-- NAVIGATION -->
    <nav class="main-nav">
      <a href="places.php">Places</a>
      <a href="hidden.php">Hidden Gems</a>
      <a href="food.php">Food</a>
      <a href="routes.php">Routes</a>
      <a href="events.html">Events</a>
    </nav>

    <!-- ACTIONS -->
    <div class="nav-actions">
      <input
        id="globalSearch"
        type="text"
        placeholder="Search city / place..."
      />

      <button class="btn small" id="globalSearchButton">Search</button>

      <button class="btn ghost small" id="themeToggle">🌓</button>

      <button class="btn ghost" id="loginButton">Login</button>
    </div>

  </div>
</header>


<section class="section">
  <div class="container">
    <h2 class="section-title">📍 Popular & Budget Places</h2>

    <div class="search-box" style="max-width:520px;margin:0 auto 50px;">
      <input id="placesSearch" placeholder="Search by city or place">
      <button class="search-btn" id="placesSearchButton">🔍</button>
    </div>

    <div id="place-details-container" style="text-align: center; margin-bottom: 30px;">
      <!-- Place details and Google Maps link will be displayed here -->
    </div>

<!-- ================= SEASON FILTER ================= -->
<div class="season-filter">

  <button class="season-btn active" data-season="all">
    🌍 All
  </button>

  <button class="season-btn" data-season="summer">
    ☀️ Summer
  </button>

  <button class="season-btn" data-season="monsoon">
    🌧️ Monsoon
  </button>

  <button class="season-btn" data-season="winter">
    ❄️ Winter
  </button>

</div>

    <div id="placesGrid" class="features-grid"></div>
  </div>
</section>

<footer class="site-footer">
  © 2025 E-LOCAL • Everyone is Local
</footer>

<script type="module" src="script.js?v=<?php echo time(); ?>"></script>
<?php include 'chatbot_widget.php'; ?>
</body>
</html>