import { qs, escapeHtml } from './core.js';
import { getItems } from './data.js';

/* ================= ADMIN ================= */
window.adminAdd = async function() {
  const name = qs("adminName")?.value.trim();
  const price = qs("adminPrice")?.value.trim();
  const desc = qs("adminDesc")?.value.trim();
  const city = qs("adminCity")?.value.trim();
  const type = qs("adminType")?.value.trim();
  const imageFile = qs("adminImageFile")?.files[0]; // Get the file object
  const imageUrl = qs("adminImageUrl")?.value.trim(); // Get the image URL from text input
  const map = qs("adminMap")?.value.trim();
  const season = qs("adminSeason")?.value.trim();

  console.log("Name:", name);
  console.log("City:", city);
  console.log("Type:", type);
  console.log("Image File:", imageFile);
  console.log("Image URL:", imageUrl);

  if (!name || !city || !type) {
    console.error("Please fill in all required fields: Name, City, Type.");
    return;
  }

  if (type === 'food' && !price) {
    console.error("Price is required for food items.");
    return;
  }

  // Create FormData object to send file and other data
  const formData = new FormData();
  formData.append('name', name);
  formData.append('price', type === 'food' ? parseFloat(price) : 0);
  formData.append('desc', desc);
  formData.append('city', city);
  formData.append('type', type);
  formData.append('map', map);
  formData.append('season', season);

  if (imageFile) {
    formData.append('image', imageFile); // Append the file
  } else if (imageUrl) {
    formData.append('image', imageUrl); // Fallback to URL if no file
  }

  try {
    const response = await fetch('http://localhost/E-local/backend/add_item.php', {
      method: "POST",
      // Do NOT set Content-Type header for FormData, browser sets it automatically
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      console.log(result.message);
      window.location.reload(); 
    } else {
      console.error("Error: " + result.message);
    }
  } catch (error) {
    console.error("An error occurred while adding the item:", error);
  }
};

function adminCardHTML(item) {
  const img = item.image
    ? (item.image.startsWith('http') ? item.image : `http://localhost/E-local/${item.image}`)
    : `https://source.unsplash.com/600x400/?${encodeURIComponent(item.name)}`;

  const mapLink = item.map
    ? item.map
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        item.name + " " + item.city
      )}`;

  const seasonBadge = item.season
    ? `<span class="season-badge ${item.season}">
         ${item.season.toUpperCase()}
       </span>`
    : "";

  return `
    <div class="feature-card">
      ${seasonBadge}
      <img src="${img}"
        style="width:100%;height:180px;object-fit:cover;border-radius:16px;margin-bottom:14px">
      <h3>${escapeHtml(item.name)}</h3>
      <p class="muted">${escapeHtml(item.city)} • ${escapeHtml(item.type)}</p>
      <p>${escapeHtml(item.desc || "")}</p>
      <a href="${mapLink}" target="_blank" class="btn small" style="margin-top:12px">
        📍 Directions
      </a>
      <div class="admin-actions" style="margin-top: 10px;">
        <button class="btn small edit-item-btn" data-id="${item.id}" data-type="${item.type}">Edit</button>
        <button class="btn small danger delete-item-btn" data-id="${item.id}" data-type="${item.type}">Delete</button>
      </div>
    </div>
  `;
}

window.loadAdminItems = async function() {
  const adminList = qs("adminList");
  if (!adminList) return;

  const items = await getItems();
  adminList.innerHTML = items.length
    ? items.map(adminCardHTML).join("")
    : "<p>No items added yet.</p>";
};

window.deleteItem = async function(id, type) {
  if (!confirm("Are you sure you want to delete this item?")) {
    return;
  }

  const formData = new FormData();
  formData.append('id', id);
  formData.append('type', type);

  try {
    const response = await fetch('http://localhost/E-local/backend/delete_item.php', {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      console.log(result.message);
      window.location.reload(); // Reload to update the list
    } else {
      console.error("Error: " + result.message);
    }
  } catch (error) {
    console.error("An error occurred while deleting the item:", error);
  }
};

let currentEditItem = null; // To store the item being edited

window.editItem = async function(id, type) {
  const items = await getItems();
  const itemToEdit = items.find(item => item.id == id && item.type === type);

  if (!itemToEdit) {
    console.error("Item not found for editing.");
    return;
  }

  currentEditItem = itemToEdit; // Store the item

  // Populate the modal fields
  qs("editId").value = itemToEdit.id;
  qs("editName").value = itemToEdit.name;
  qs("editCity").value = itemToEdit.city;
  qs("editImage").value = itemToEdit.image;
  qs("editMap").value = itemToEdit.map || ''; // Map might be null for food items
  qs("editDesc").value = itemToEdit.description || '';

  // Show the modal
  qs("editModal").classList.remove("hidden");
};

window.saveEdit = async function() {
  if (!currentEditItem) return;

  const updatedName = qs("editName")?.value.trim();
  const updatedCity = qs("editCity")?.value.trim();
  const updatedImage = qs("editImage")?.value.trim();
  const updatedMap = qs("editMap")?.value.trim();
  const updatedDesc = qs("editDesc")?.value.trim();

  if (!updatedName || !updatedCity) {
    console.error("Name and City are required for updating.");
    return;
  }

  const formData = new FormData();
  formData.append('id', currentEditItem.id);
  formData.append('type', currentEditItem.type);
  formData.append('name', updatedName);
  formData.append('city', updatedCity);
  formData.append('image', updatedImage);
  formData.append('map', updatedMap);
  formData.append('desc', updatedDesc);
  formData.append('season', currentEditItem.season || ''); // Keep original season
  formData.append('price', currentEditItem.price || 0); // Keep original price

  try {
    const response = await fetch('http://localhost/E-local/backend/update_item.php', {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      console.log(result.message);
      window.location.reload();
    } else {
      console.error("Error: " + result.message);
    }
  } catch (error) {
    console.error("An error occurred while updating the item:", error);
  }
};

window.closeEdit = function() {
  qs("editModal").classList.add("hidden");
  currentEditItem = null;
};

document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.loadAdminItems === "function") {
    window.loadAdminItems();
  }

  const adminTypeSelect = qs("adminType");
  const adminPriceGroup = qs("adminPriceGroup");

  function togglePriceField() {
    if (adminTypeSelect.value === 'food') {
      adminPriceGroup.style.display = 'block';
    } else {
      adminPriceGroup.style.display = 'none';
    }
  }

  adminTypeSelect.addEventListener('change', togglePriceField);
  togglePriceField(); // Set initial state

  // Load admin items on page load
  window.loadAdminItems();

  // Add event listeners for buttons
  const themeToggleButton = qs('#themeToggle');
  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', window.toggleTheme);
  }

  const logoutButton = qs('#logoutButton');
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      window.location.href = '../backend/logout.php';
    });
  }

  const adminAddButton = qs('#adminAddButton');
  if (adminAddButton) {
    adminAddButton.addEventListener('click', window.adminAdd);
  }

  const saveEditButton = qs('#saveEditButton');
  if (saveEditButton) {
    saveEditButton.addEventListener('click', window.saveEdit);
  }

  const closeEditButton = qs('#closeEditButton');
  if (closeEditButton) {
    closeEditButton.addEventListener('click', window.closeEdit);
  }

  const adminList = qs('#adminList');
  if (adminList) {
    adminList.addEventListener('click', (event) => {
      const target = event.target;
      if (target.classList.contains('edit-item-btn')) {
        const id = target.dataset.id;
        const type = target.dataset.type;
        window.editItem(id, type);
      } else if (target.classList.contains('delete-item-btn')) {
        const id = target.dataset.id;
        const type = target.dataset.type;
        window.deleteItem(id, type);
      }
    });
  }
});
