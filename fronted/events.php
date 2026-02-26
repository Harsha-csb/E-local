<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>E-LOCAL — Local Events</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  <!-- Google Font -->
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">

  <!-- CSS -->
  <link rel="stylesheet" href="style.css">
</head>
<body>

<!-- ================= HEADER ================= -->
<header class="site-header glass">
  <div class="container header-inner">

    <a href="index.php" class="brand">
      E-LOCAL <span>🌍</span>
    </a>

    <nav class="main-nav">
      <a href="places.php">Places</a>
      <a href="hidden.php">Hidden Gems</a>
      <a href="food.php">Food</a>
      <a href="routes.php">Routes</a>
      <a href="events.php" class="active">Events</a>
    </nav>

    <div class="nav-actions">
      <input id="globalSearch" type="text" placeholder="Search events / city">
      <button class="btn small" id="globalSearchButton">Search</button>
      <button class="btn ghost small" id="themeToggle">🌓</button>
      <button class="btn ghost" id="loginButton">Login</button>
    </div>

  </div>
</header>

<!-- ================= HERO ================= -->
<section class="hero">
  <div class="container hero-content">

    <span class="badge">Local Culture & Festivals</span>

    <h1>
      Discover Local Events,<br>
      Festivals & Celebrations
    </h1>

    <p>
      Find real local events, seasonal festivals, fairs and cultural programs
      happening around you — shared by locals.
    </p>

  </div>
</section>

<!-- ================= EVENTS LIST ================= -->
<section class="section">
  <div class="container">

    <h2 class="section-title">Upcoming Local Events</h2>

    <!-- EVENTS GRID -->
    <div id="eventsGrid" class="features-grid">
      <!-- JS will insert event cards here -->
    </div>

  </div>
</section>

<!-- ================= CTA ================= -->
<section class="cta">
  <div class="container">
    <h2>Don’t Miss Local Experiences</h2>
    <p>Explore events like a local, not like a tourist.</p>
    <a href="routes.html" class="btn large">Plan Your Visit</a>
  </div>
</section>

<!-- ================= FOOTER ================= -->
<footer class="site-footer">
  <p>© 2025 E-LOCAL • Everyone is Local</p>
</footer>

<!-- JS -->
<script type="module" src="script.js"></script>
<?php include 'chatbot_widget.php'; ?>
</body>
</html>