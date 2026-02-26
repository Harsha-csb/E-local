<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>E-LOCAL | Food</title>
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

      <button class="btn small" id="foodSearchButton">Search</button>

      <button class="btn ghost small" id="themeToggle">🌓</button>

      <button class="btn ghost" id="loginButton">Login</button>
    </div>

  </div>
</header>

<section class="section soft">
  <div class="container">
    <h2 class="section-title">🍔 Local Food & Restaurants</h2>
    <p class="muted" style="text-align:center;margin-bottom:40px;">
      Discover the best local eateries and culinary delights shared by locals
    </p>

    <div id="foodGrid" class="features-grid"></div>
  </div>
</section>

<footer class="site-footer">
  © 2025 E-LOCAL • Everyone is Local
</footer>

<script type="module" src="script.js?v=<?php echo time(); ?>"></script>
<?php include 'chatbot_widget.php'; ?>
</body>
</html>
