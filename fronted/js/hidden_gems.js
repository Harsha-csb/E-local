
import { qs } from './core.js';

async function searchHiddenGems() {
  const location = document.getElementById('hiddenLocationSearch').value;
  const resultsContainer = document.getElementById('hiddenSearchResults');
  resultsContainer.innerHTML = ''; // Clear previous results

  try {
    const response = await fetch(`http://localhost/E-local/backend/get_hidden_places.php?location=${encodeURIComponent(location)}`);
    const data = await response.json();

    if (data.success && data.items.length > 0) {
      data.items.forEach(item => {
        const card = `
          <div class="feature-card">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p><strong>City:</strong> ${item.city}</p>
            ${item.image_url || item.image ? `<img src="${
              (() => {
                const p = item.image_url || item.image;
                if (p.startsWith('http')) return p;
                if (p.includes('/')) return `http://localhost/E-local/${p}`;
                return `http://localhost/E-local/backend/uploads/${p}`;
              })()
            }" alt="${item.name}" style="max-width: 100%; height: auto;" onerror="this.onerror=null;this.src='https://source.unsplash.com/600x400/?nature,landscape';">` : ''}
            ${item.map ? `<a href="${item.map}" target="_blank" class="btn small" style="margin-top:12px;">📍 Directions</a>` : `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name + " " + item.city)}" target="_blank" class="btn small" style="margin-top:12px;">📍 Directions</a>`}
          </div>
        `;
        resultsContainer.innerHTML += card;
      });
    } else {
      resultsContainer.innerHTML = '<p>No hidden gems found for this location.</p>';
    }
  } catch (error) {
    console.error('Error fetching hidden gems:', error);
    resultsContainer.innerHTML = '<p>Error loading hidden gems. Please try again later.</p>';
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const searchButton = qs('#searchHiddenGemsButton');
  if (searchButton) {
    searchButton.addEventListener('click', searchHiddenGems);
  }
  // Initial display of all hidden gems when the page loads
  searchHiddenGems();
});
