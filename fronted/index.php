<?php
session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>E-LOCAL — Everyone is Local</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />

  <!-- Google Font -->
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">

  <!-- CSS -->
  <link rel="stylesheet" href="style.css">
</head>

<body class="pastel-ui">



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
      <a href="events.php">Events</a>
    </nav>

    <div class="nav-actions">
      <input id="globalSearch" placeholder="Search city / place..." />
      <button class="btn small" id="globalSearchButton">Search</button>
      <button class="btn ghost small" id="themeToggle">🌓</button>

      <?php if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true && $_SESSION['user_type'] === 'user'): ?>

        <div class="profile-button" id="profileButton"><img src="../backend/uploads/image.png" alt="Profile"></div>
        <button class="btn ghost" id="logoutButton">Logout</button>
      <?php else: ?>
        <button class="btn ghost" id="loginButton">Login</button>
      <?php endif; ?>

    </div>

  </div>
</header>


  <!-- ================= MAIN ================= -->
  <main class="glass-container">

    <!-- ================= HERO ================= -->
    <section class="hero">
      <div class="container hero-content">

        <span class="badge">Everyone is Local</span>

        <h1>
          Travel Like a Local,<br>
          Not Like a Tourist
        </h1>

        <p>
          Discover real routes, genuine food prices, hidden gems and local events —
          all shared by people who actually live there.
        </p>

        <div class="hero-actions">
          <a href="places.html" class="btn">Explore Places</a>
          <a href="routes.html" class="btn outline">Plan Route</a>
        </div>

      </div>
    </section>

    <!-- ================= WHY E-LOCAL ================= -->
    <section class="section">
      <div class="container">

        <h2 class="section-title">Why E-LOCAL?</h2>

        <div class="features-grid">

          <div class="feature-card">
            <h3>🛣️ Real Routes & Travel Costs</h3>
            <p>Accurate distances, charges, and time, with genuine travel costs shared by city locals.</p>
          </div>

          <div class="feature-card">
            <h3>💎 Hidden Gems & Local Spots</h3>
            <p>Discover famous and budget-friendly locations, including peaceful places not on typical tourist maps.</p>
          </div>

          <div class="feature-card">
            <h3>🍽️ Genuine Food Prices</h3>
            <p>Find authentic local eateries with real, transparent food prices — no tourist markups.</p>
          </div>

          <div class="feature-card">
            <h3>🎉 Seasonal Events & Planning</h3>
            <p>Stay updated on local events, dates, and planning, with best places according to seasons, updated by the community.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- ================= WHO IS IT FOR ================= -->
    <section class="section soft">
      <div class="container">

        <h2 class="section-title">Who Is E-LOCAL For?</h2>

        <div class="audience-grid">

          <div class="audience-card">
            <h4>🧳 Travelers</h4>
            <p>Explore cities without extra charges or wasted time, finding genuine local experiences and budget-friendly options.</p>
          </div>

          <div class="audience-card">
            <h4>📸 Influencers</h4>
            <p>Discover unique, authentic locations and local stories for compelling, original content that resonates with your audience.</p>
          </div>

          <div class="audience-card">
            <h4>🏪 Local Businesses</h4>
            <p>Gain visibility from genuine travelers and connect with the community, fostering local commerce and unique experiences.</p>
          </div>

          <div class="audience-card">
            <h4>🤝 Community Contributors</h4>
            <p>Share your local knowledge, reviews, and insights to help others explore your city like a true local.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- ================= HOW IT WORKS ================= -->
    <section class="section">
      <div class="container">

        <h2 class="section-title">How It Works</h2>

        <div class="steps">

          <div class="step">
            <span>1️⃣</span>
            <p><b>Discover Local Insights:</b> Explore genuine routes, hidden gems, food prices, and events shared by city locals.</p>
          </div>

          <div class="step">
            <span>2️⃣</span>
            <p><b>Plan Your Journey:</b> Use local data to plan your travel, manage costs, and save time effectively.</p>
          </div>

          <div class="step">
            <span>3️⃣</span>
            <p><b>Experience Authenticity:</b> Travel like a local, avoid tourist traps, and enjoy unique, community-driven experiences.</p>
          </div>

          <div class="step">
            <span>4️⃣</span>
            <p><b>Share & Contribute:</b> Add your own reviews, tips, and local knowledge to help fellow explorers.</p>
          </div>

        </div>
      </div>
    </section>

    <!-- ================= CTA ================= -->
    <section class="cta">
      <div class="container">
        <h2>Ready to Explore Like a Local?</h2>
        <p>Start your journey with trusted local information.</p>
        <a href="routes.html" class="btn large">Start Planning</a>
      </div>
    </section>

  </main>

  <!-- ================= FOOTER ================= -->
  <footer class="site-footer">
    <p>© 2025 E-LOCAL • Everyone is Local</p>
  </footer>

  <?php include 'chatbot_widget.php'; ?>

  <!-- JS -->
  <script type="module" src="script.js?v=<?php echo time(); ?>"></script>
  <script>
    <?php
    if (isset($_SESSION['show_welcome_popup']) && $_SESSION['show_welcome_popup'] === true && isset($_SESSION['user_username'])) {
        echo 'alert("Welcome, ' . htmlspecialchars($_SESSION['user_username']) . '!");';
        unset($_SESSION['show_welcome_popup']);
    }
    ?>
  </script>

</body>
</html>

