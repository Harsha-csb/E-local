<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>E-LOCAL | Hidden Gems</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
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
      <a href="events.php">Events</a>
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



<section class="section soft">
  <div class="container">
    <h2 class="section-title">🌟 Hidden Gems</h2>
    <p class="muted" style="text-align:center;margin-bottom:40px;">
      Peaceful, unexplored locations shared by locals
    </p>

    <div style="text-align: center; margin-bottom: 30px;">
  <input id="hiddenLocationSearch" type="text" placeholder="Enter a location to find nearby hidden gems..." style="padding: 10px; width: 60%; max-width: 400px; border: 1px solid #ccc; border-radius: 5px; margin-right: 10px;">
  <button class="btn small" id="searchHiddenGemsButton">Search Nearby</button>
</div>
<div id="hiddenSearchResults" class="features-grid"></div>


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

    <div id="hiddenGrid" class="features-grid"></div>
  </div>
</section>

<footer class="site-footer">
  © 2025 E-LOCAL • Everyone is Local
</footer>

<script type="module" src="script.js?v=1.0.0"></script>
<script type="module" src="./js/hidden_gems.js"></script>
<?php include 'chatbot_widget.php'; ?>
</body>
</html>