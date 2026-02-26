<?php
session_start();

if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true || $_SESSION['user_type'] !== 'admin') {
    header('Location: login.html'); // Redirect to login page if not an admin
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>E-LOCAL | Admin Dashboard</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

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
      <small style="font-size:0.8rem;opacity:0.7;">Admin</small>
    </a>

    <nav class="main-nav">
      <button class="btn ghost small" id="themeToggle">🌓</button>
      <button class="btn ghost small" id="logoutButton">Logout</button>
    </nav>

  </div>
</header>

<!-- ================= MAIN ================= -->
<main class="section">

  <div class="container">

    <h1 class="section-title">Admin Dashboard</h1>
    <p class="muted" style="text-align:center;margin-bottom:60px;">
      Manage Places • Hidden Gems • Food • Events • Seasonal Locations
    </p>

    <!-- ================= ADD ITEM CARD ================= -->
<div class="form-card">

  <h3>➕ Add New Item</h3>

  <form id="adminForm" enctype="multipart/form-data">

    <div class="form-group">
      <label>Type</label>
      <select id="adminType">
        <option value="place">Place</option>
        <option value="hidden">Hidden Gem</option>
        <option value="food">Food</option>
        <option value="event">Event</option>
        <option value="seasonal">Seasonal Location</option>
      </select>
    </div>

    <div class="form-group">
      <label>Season (optional)</label>
      <select id="adminSeason">
        <option value="">Select season</option>
        <option value="summer">Summer</option>
        <option value="monsoon">Monsoon</option>
        <option value="winter">Winter</option>
      </select>
    </div>

    <div class="form-group">
      <label>Name</label>
      <input id="adminName" placeholder="Place / Food / Event name">
    </div>

    <div class="form-group" id="adminPriceGroup" style="display: none;">
      <label>Price</label>
      <input id="adminPrice" type="number" step="0.01" placeholder="e.g., 99.99">
    </div>

    <div class="form-group">
      <label>City</label>
      <input id="adminCity" placeholder="City">
    </div>

    <div class="form-group">
      <label>Upload Image (device)</label>
      <input type="file" id="adminImageFile" accept="image/*">
    </div>



    <div class="form-group">
      <label>Google Maps Link</label>
      <input id="adminMap" placeholder="Google Maps URL">
    </div>

    <div class="form-group">
      <label>Description</label>
      <textarea id="adminDesc" rows="4"></textarea>
    </div>

    <div class="form-submit">
      <button type="button" class="btn large" id="adminAddButton">
        ➕ Add to E-LOCAL
      </button>
    </div>

  </form>
</div>


    <!-- ================= ITEMS LIST ================= -->
    <h2 style="margin:90px 0 30px;">📋 All Added Items</h2>

    <div id="adminList" class="features-grid">
      <!-- Items loaded via script.js -->
    </div>

  </div>

</main>

<!-- ================= EDIT MODAL ================= -->
<div id="editModal" class="modal hidden">
  <div class="modal-content">

    <h3>Edit Item</h3>

    <input type="hidden" id="editId">

    <label>Name</label>
    <input id="editName">

    <label>City</label>
    <input id="editCity">

    <label>Image URL</label>
    <input id="editImage">

    <label>Map Link</label>
    <input id="editMap">

    <label>Description</label>
    <textarea id="editDesc"></textarea>

    <div class="modal-actions">
      <button class="btn small" id="saveEditButton">Save</button>
      <button class="btn ghost small" id="closeEditButton">Cancel</button>
    </div>

  </div>
</div>

<!-- ================= FOOTER ================= -->
<footer class="site-footer">
  <p>© 2025 E-LOCAL • Admin Panel</p>
</footer>

<!-- JS -->
<script type="module" src="script.js?v=<?php echo time(); ?>" defer></script>


</body>
</html>