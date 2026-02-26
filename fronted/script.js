/* =====================================================
   E-LOCAL FRONTEND SCRIPT (FIXED & STABLE)
===================================================== */
console.log("script.js loaded and executing!");

import { qs, qsa, escapeHtml } from './js/core.js';
import { getNearbyPlacesAndGems, getNearbyFoodSpots, getNearbyEvents, getItems } from './js/data.js';
import { calculateRouteAndBudget } from './js/budget.js';



const THEME_KEY = "elocal_theme";

/* ================= LOGIN ================= */
window.openLogin = function() {
  window.location.href = "login.html";
}

window.logout = function() {
  window.location.href = '../backend/logout.php';
}

/* ================= THEME ================= */
window.toggleTheme = function() {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    THEME_KEY,
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}

// Apply saved theme on load
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }

  const planMyTripButton = qs("planMyTripButton");
  if (planMyTripButton) {
    planMyTripButton.addEventListener("click", calculateRouteAndBudget);
  }

  const loginButton = qs('loginButton');
  if (loginButton) {
    loginButton.addEventListener('click', window.openLogin);
  }

  const logoutButton = qs('logoutButton');
  if (logoutButton) {
    logoutButton.addEventListener('click', window.logout);
  }

  const profileButton = qs('profileButton');
  if (profileButton) {
    profileButton.addEventListener('click', () => {
      window.location.href = 'profile.php';
    });
  }

  // Chatbot functionality
  const chatbotIcon = qs('chatbot-icon');
  const chatbotWindow = qs('chatbot-window');
  const chatbotCloseBtn = qs('chatbot-close');
  const chatbotInput = qs('chatbot-input');
  const chatbotSendBtn = qs('chatbot-send');
  const chatbotMessages = qs('chatbot-messages');

  console.log("Chatbot Icon Element:", chatbotIcon);
  console.log("Chatbot Window Element:", chatbotWindow);
  console.log("Chatbot Close Button Element:", chatbotCloseBtn);
  console.log("Chatbot Input Element (before check):", chatbotInput);
  console.log("Chatbot Send Button Element (before check):", chatbotSendBtn);

  if (chatbotIcon && chatbotWindow && chatbotCloseBtn && chatbotInput && chatbotSendBtn && chatbotMessages) {
    console.log("All chatbot elements found. Attaching event listeners.");
    chatbotIcon.addEventListener('click', () => {
      console.log("Chatbot icon clicked!");
      console.log("Before toggle - chatbotWindow classes:", chatbotWindow.classList.value);
      chatbotWindow.classList.toggle('open');
      console.log("After toggle - chatbotWindow classes:", chatbotWindow.classList.value);
    });

    chatbotCloseBtn.addEventListener('click', () => {
      chatbotWindow.classList.remove('open'); // Corrected from 'active' to 'open'
    });

    // Function to display messages
    function displayMessage(message, sender) {
      const messageElement = document.createElement('div');
      messageElement.classList.add('chat-message', sender);
      messageElement.innerHTML = `<p>${escapeHtml(message)}</p>`;
      chatbotMessages.appendChild(messageElement);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight; // Auto-scroll to bottom
    }

    // Function to send message
    async function sendMessage() {
      console.log("sendMessage function called.");
      console.log("Chatbot Input Element (inside sendMessage):", chatbotInput);
      console.log("Chatbot Send Button Element (inside sendMessage):", chatbotSendBtn);
      const message = chatbotInput.value.trim();
      if (message === '') return;

      displayMessage(message, 'user');
      chatbotInput.value = ''; // Clear input

      try {
        console.log("Sending message to:", 'http://localhost/E-local/backend/chatbot.php');
        const response = await fetch('http://localhost/E-local/backend/chatbot.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message: message }),
        });
        const data = await response.json();
        displayMessage(data.reply, 'bot');
      } catch (error) {
        console.error('Error sending message to chatbot:', error);
        displayMessage('Sorry, I am having trouble connecting right now.', 'bot');
      }
    }

    // Event listeners for sending messages
    chatbotSendBtn.addEventListener('click', () => {
      console.log("Chatbot send button clicked.");
      sendMessage();
    });
    chatbotInput.addEventListener('keypress', (event) => {
      console.log("Chatbot input Enter key pressed.");
      console.log("Event target:", event.target); // Log the element that received the event
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission or other browser behavior
        sendMessage();
      }
    });
  } else {
    console.error("One or more chatbot elements not found. Chatbot functionality might be impaired.");
    console.log("Chatbot Icon:", chatbotIcon);
    console.log("Chatbot Window:", chatbotWindow);
    console.log("Chatbot Close Button:", chatbotCloseBtn);
    console.log("Chatbot Input:", chatbotInput);
    console.log("Chatbot Send Button:", chatbotSendBtn);
    console.log("Chatbot Messages:", chatbotMessages);
  }

  console.log("Chatbot initialization block executed.");

  const currentPage = window.location.pathname.split('/').pop();
  if (currentPage === 'places.php' || currentPage === 'places.html') {
    window.renderPage('place', 'placesGrid');

    const placesSearchButton = qs('placesSearchButton');
    if (placesSearchButton) {
      placesSearchButton.addEventListener('click', async () => {
        const query = qs('placesSearch')?.value.trim();
        if (query) {
          await searchPlace(query);
        } else {
          const placeDetailsContainer = qs('place-details-container');
          if (placeDetailsContainer) {
            placeDetailsContainer.innerHTML = '<p>Please enter a place name to search.</p>';
          }
        }
      });
    }
  } else if (currentPage === 'food.html' || currentPage === 'food.php') {
    window.renderPage('food', 'foodGrid');
  } else if (currentPage === 'events.html' || currentPage === 'events.php') {
    window.renderPage('event', 'eventsGrid');
  } else if (currentPage === 'hidden.html' || currentPage === 'hidden.php') {
    window.renderHiddenComposite('all');
  } else if ((currentPage === 'routes.html' || currentPage === 'routes.php') && typeof L !== "undefined") {
    const mapContainer = qs('map');
    if (mapContainer) {
      const map = L.map('map').setView([17.3850, 78.4867], 10);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
    }
  } else if (currentPage === 'admin.php') {
    window.loadAdminItems();

    const adminAddButton = qs('adminAddButton');
    if (adminAddButton) {
      adminAddButton.addEventListener('click', window.adminAdd);
    }

    const typeSelect = qs('adminType');
    const priceGroup = qs('adminPriceGroup');
    const priceInput = qs('adminPrice');
    if (typeSelect && priceGroup && priceInput) {
      const updatePriceVisibility = () => {
        if (typeSelect.value === 'food') {
          priceGroup.style.display = 'block';
        } else {
          priceGroup.style.display = 'none';
          priceInput.value = '';
        }
      };
      typeSelect.addEventListener('change', updatePriceVisibility);
      updatePriceVisibility();
    }

    const saveEditButton = qs('saveEditButton');
    if (saveEditButton) {
      saveEditButton.addEventListener('click', window.saveEdit);
    }

    const closeEditButton = qs('closeEditButton');
    if (closeEditButton) {
      closeEditButton.addEventListener('click', window.closeEdit);
    }
  }
});

/* ================= SEARCH ================= */
window.onSearch = function() {
  const q =
    qs("heroSearch")?.value.trim() ||
    qs("globalSearch")?.value.trim() ||
    qs("placesSearch")?.value.trim();

  if (!q) {
    alert("Enter something to search");
    return;
  }

  localStorage.setItem("elocal_search_query", q);
  localStorage.setItem("elocal_global_search", "true");
  console.log("onSearch: Setting elocal_search_query to", q, "and elocal_global_search to true");
  window.location.href = "places.html";
}





/* ================= ADMIN ================= */
window.adminAdd = async function() {
  const name = qs("adminName")?.value.trim();
  const price = qs("adminPrice")?.value.trim();
  const desc = qs("adminDesc")?.value.trim();
  const city = qs("adminCity")?.value.trim();
  const type = qs("adminType")?.value.trim();
  const imageFile = qs("adminImageFile")?.files[0]; // Get the file object
  const map = qs("adminMap")?.value.trim();
  const season = qs("adminSeason")?.value.trim();

  console.log("Name:", name);
  console.log("City:", city);
  console.log("Type:", type);
  console.log("Image File:", imageFile);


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
  const imagePath = item.image_url || item.image;
  const typeNormalized = (['food','place','hidden','event','seasonal'].includes(item.type) && item.type) ? item.type : 'items';

  const img = imagePath
    ? (imagePath.startsWith('http')
        ? imagePath
        : (imagePath.includes('/')
            ? `http://localhost/E-local/${imagePath}`
            : `http://localhost/E-local/backend/uploads/${imagePath}`))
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
      <img src="${img}" onerror="this.onerror=null;this.src='https://source.unsplash.com/600x400/?${encodeURIComponent(item.name)}';"
        style="width:100%;height:180px;object-fit:cover;border-radius:16px;margin-bottom:14px">
      <h3>${escapeHtml(item.name)}</h3>
      <p class="muted">${escapeHtml(item.city)} • ${escapeHtml(item.type)}</p>
      <p>${escapeHtml(item.desc || item.description || "")}</p>
      <a href="${mapLink}" target="_blank" class="btn small" style="margin-top:12px">
        📍 Directions
      </a>
      <div class="admin-actions" style="margin-top: 10px;">
        <button class="btn small edit-item-btn" data-id="${item.id}" data-type="${typeNormalized}" onclick="window.editItem('${item.id}','${typeNormalized}')">Edit</button>
        <button class="btn small danger delete-item-btn" data-id="${item.id}" data-type="${typeNormalized}" onclick="window.deleteItem('${item.id}','${typeNormalized}')">Delete</button>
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
  if (!id || !type) {
    const activeBtn = document.activeElement;
    const fallbackId = activeBtn?.dataset?.id;
    const fallbackType = activeBtn?.dataset?.type;
    if (fallbackId && fallbackType) {
      id = fallbackId;
      type = fallbackType;
    } else {
      console.error("Error: Item ID and type are required.");
      return;
    }
  }
  console.log("Deleting item:", { id, type });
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
      window.location.reload(); // Reload to update the list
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

/* ================= CARD UI ================= */
function cardHTML(item) {
  const imagePath = item.image_url || item.image;
  const img = imagePath
    ? (imagePath.startsWith('http')
        ? imagePath
        : (imagePath.includes('/')
            ? `http://localhost/E-local/${imagePath}`
            : `http://localhost/E-local/backend/uploads/${imagePath}`))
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
      <img src="${img}" onerror="this.onerror=null;this.src='https://source.unsplash.com/600x400/?${encodeURIComponent(item.name)}';"
        style="width:100%;height:180px;object-fit:cover;border-radius:16px;margin-bottom:14px">
      <h3>${escapeHtml(item.name)}</h3>
      <p class="muted">${escapeHtml(item.city)} • ${escapeHtml(item.type)}</p>
      <p>${escapeHtml(item.desc || item.description || "")}</p>
      <a href="${mapLink}" target="_blank" class="btn small" style="margin-top:12px">
        📍 Directions
      </a>
    </div>
  `;
}

/* ================= HOME PREVIEW ================= */
async function renderPreview() {
  const grid = qs("previewGrid");
  if (!grid) return;

  const items = await getItems();
  grid.innerHTML = items.length
    ? items.slice(0, 6).map(cardHTML).join("")
    : "<p>No local data yet.</p>";
}

/* ================= PAGE RENDER ================= */
window.renderPage = async function(type, gridId, season = 'all') {
  const grid = qs(gridId);
  if (!grid) return;

  let items = await getItems();
  const isGlobalSearch = localStorage.getItem("elocal_global_search");
  console.log("renderPage: isGlobalSearch", isGlobalSearch);

  const pageName = window.location.pathname.split('/').pop();
  if (isGlobalSearch && (pageName === 'places.php' || pageName === 'places.html')) {
    localStorage.removeItem("elocal_global_search"); // Clear the flag immediately
    console.log("renderPage: Cleared elocal_global_search flag.");
  } else {
    items = items.filter(i => (i.type || '').toLowerCase().trim() === type);
    console.log("renderPage: Filtered by type", type, ", items count:", items.length);
  }

  if (season !== 'all') {
    items = items.filter(i => i.season === season);
    console.log("renderPage: Filtered by season", season, ", items count:", items.length);
  }

  const q = localStorage.getItem("elocal_search_query");
  console.log("renderPage: search query (q)", q);
  if (q) {
    items = items.filter(i =>
      i.name.toLowerCase().includes(q.toLowerCase()) ||
      i.city.toLowerCase().includes(q.toLowerCase())
    );
    console.log("renderPage: Filtered by query", q, ", items count:", items.length);
    localStorage.removeItem("elocal_search_query");
    console.log("renderPage: Cleared elocal_search_query.");
  }

  if (!items.length && q) {
    const all = await getItems();
    items = all.filter(i => (i.type || '').toLowerCase().trim() === type);
    console.log("renderPage: Fallback applied, items count:", items.length);
  }

  grid.innerHTML = items.length
    ? items.map(cardHTML).join("")
    : `<p>No ${type} data available.</p>`;
}

window.renderHiddenComposite = async function(season = 'all') {
  const grid = qs('hiddenGrid');
  if (!grid) return;
  let items = await getItems();
  const normType = (t) => (t || '').toLowerCase().trim();
  const places = items.filter(i => normType(i.type) === 'place');
  const foods  = items.filter(i => normType(i.type) === 'food');
  const hidden = items.filter(i => normType(i.type) === 'hidden');
  let ordered = [...places, ...foods, ...hidden];
  if (season !== 'all') {
    ordered = ordered.filter(i => i.season === season);
  }
  grid.innerHTML = ordered.length
    ? ordered.map(cardHTML).join("")
    : `<p>No hidden/food/place data available.</p>`;
}

window.filterSeason = function(season) {
  const currentPage = window.location.pathname.split('/').pop();
  if (currentPage === 'places.html' || currentPage === 'places.php') {
    window.renderPage('place', 'placesGrid', season);
  } else if (currentPage === 'food.html' || currentPage === 'food.php') {
    window.renderPage('food', 'foodGrid', season);
  } else if (currentPage === 'events.html' || currentPage === 'events.php') {
    window.renderPage('event', 'eventsGrid', season);
  } else if (currentPage === 'hidden.html' || currentPage === 'hidden.php') {
    window.renderHiddenComposite(season);
  }
};



  // Attach event listeners for season filter buttons
  const seasonButtons = document.querySelectorAll('.season-btn');
  seasonButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const season = event.target.dataset.season;
      window.filterSeason(season);

      // Update active class
      seasonButtons.forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');
    });
  });

  // Attach event listeners for search buttons
  const globalSearchButton = qs('globalSearchButton');
  if (globalSearchButton) {
    globalSearchButton.addEventListener('click', window.onSearch);
  }

  const placesSearchButton = qs('placesSearchButton');
  if (placesSearchButton) {
    placesSearchButton.addEventListener('click', window.onSearch);
  }

  const foodSearchButton = qs('foodSearchButton');
  if (foodSearchButton) {
    foodSearchButton.addEventListener('click', window.onSearch);
  }

  const themeToggleButton = qs('themeToggle');
  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', window.toggleTheme);
  }

  const loginButton = qs('loginButton');
  if (loginButton) {
    loginButton.addEventListener('click', window.openLogin);
  }

  const logoutButton = qs('logoutButton');
  if (logoutButton) {
    logoutButton.addEventListener('click', window.logout);
  }

  const profileButton = qs('profileButton');
  if (profileButton) {
    profileButton.addEventListener('click', () => {
      window.location.href = 'profile.php';
    });
  }





  const registrationForm = qs('#registrationForm');
  if (registrationForm) {
    registrationForm.addEventListener('submit', async function(event) {
      event.preventDefault();

      const username = qs('#username').value;
      const email = qs('#email').value;
      const password = qs('#password').value;
      const confirm_password = qs('#confirm_password').value;
      const messageElement = qs('#message');

      if (password !== confirm_password) {
        messageElement.textContent = 'Passwords do not match.';
        messageElement.style.color = 'red';
        return;
      }

      try {
        const response = await fetch('../backend/register.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ username, email, password })
        });

        const result = await response.json();

        if (result.success) {
          messageElement.textContent = result.message;
          messageElement.style.color = 'green';
          // Optionally redirect or clear form
          registrationForm.reset();
        } else {
          messageElement.textContent = result.message;
          messageElement.style.color = 'red';
        }
      } catch (error) {
        console.error('Error:', error);
        messageElement.textContent = 'An error occurred during registration.';
        messageElement.style.color = 'red';
      }
    });
  }

  // Event delegation for Edit/Delete buttons on admin page
  // Inline handlers are used for edit/delete to ensure id/type are reliably passed.

  const saveEditButton = qs('saveEditButton');
  if (saveEditButton) {
    saveEditButton.addEventListener('click', window.saveEdit);
  }

  const closeEditButton = qs('closeEditButton');
  if (closeEditButton) {
    closeEditButton.addEventListener('click', window.closeEdit);
  }

  const adminAddButton = qs('adminAddButton');
  if (adminAddButton) {
    adminAddButton.addEventListener('click', window.adminAdd);
  }



async function searchPlace(query) {
  const backendUrl = `http://localhost/E-local/backend/get_place_details.php?query=${encodeURIComponent(query)}`;
  const placeDetailsContainer = qs('place-details-container');
  if (!placeDetailsContainer) return;

  placeDetailsContainer.innerHTML = '<p>Searching for location...</p>';

  try {
    const response = await fetch(backendUrl);
    const result = await response.json(); // Parse the JSON response from our backend

    if (result.success && result.place_name) {
      const lat = result.lat;
      const lon = result.lon;
      const placeName = result.place_name;
      const addressDetails = result.address_details;

      let displayAddress = '';
      if (addressDetails.city) displayAddress += `City: ${addressDetails.city}<br>`;
      if (addressDetails.district) displayAddress += `District: ${addressDetails.district}<br>`;
      if (addressDetails.state) displayAddress += `State: ${addressDetails.state}<br>`;
      if (addressDetails.country) displayAddress += `Country: ${addressDetails.country}<br>`;

      const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
      const description = result.description ? `<p>${escapeHtml(result.description)}</p>` : '';
      const hiddenGems = result.hidden_gems;
      const foodCulture = result.food_culture;

      let hiddenGemsHtml = '';
      if (hiddenGems && hiddenGems.length > 0) {
        hiddenGemsHtml = `
          <h4>Hidden Gems Nearby:</h4>
          <ul>
            ${hiddenGems.map(gem => `<li>${escapeHtml(gem)}</li>`).join('')}
          </ul>
        `;
      }

      let foodCultureHtml = '';
      if (foodCulture && foodCulture.length > 0) {
        foodCultureHtml = `
          <h4>Local Food & Culture:</h4>
          <ul>
            ${foodCulture.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        `;
      }

      placeDetailsContainer.innerHTML = `
        <h3>Location Found!</h3>
        <p><strong>${escapeHtml(placeName)}</strong></p>
        <p>${displayAddress}</p>
        ${description}
        ${hiddenGemsHtml}
        ${foodCultureHtml}
        <a href="${googleMapsLink}" target="_blank" class="btn large" style="margin-top:15px;">View on Google Maps</a>
      `;
      console.log(`Found: ${placeName} (${lat}, ${lon})`);
    } else {
      placeDetailsContainer.innerHTML = `<p>${result.message || 'Place not found. Please try a different name.'}</p>`;
    }
  } catch (error) {
    console.error('Error during geocoding:', error);
    placeDetailsContainer.innerHTML = '<p>An error occurred while searching for the place.</p>';
  }
}

