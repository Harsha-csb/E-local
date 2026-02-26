
// Simulated Hidden Gems Data
const hiddenGems = [
  {
    id: "gem1",
    name: "Secret Waterfall",
    description: "A secluded waterfall perfect for a refreshing dip.",
    location: "Kurnool",
    image: "images/placeholder.jpg" // Using a local placeholder image
  },
  {
    id: "gem2",
    name: "Ancient Caves",
    description: "Explore ancient rock-cut caves with mysterious carvings.",
    location: "Hyderabad",
    image: "images/placeholder.jpg" // Using a local placeholder image
  },
  {
    id: "gem3",
    name: "Whispering Woods",
    description: "A tranquil forest known for its unique flora and fauna.",
    location: "Kurnool",
    image: "images/placeholder.jpg" // Using a local placeholder image
  },
  {
    id: "gem4",
    name: "Forgotten Fort",
    description: "The ruins of an old fort with panoramic views.",
    location: "Hyderabad",
    image: "images/placeholder.jpg" // Using a local placeholder image
  },
  {
    id: "gem5",
    name: "Hidden Hot Springs",
    description: "Natural hot springs, perfect for relaxation.",
    location: "Kurnool",
    image: "images/placeholder.jpg" // Using a local placeholder image
  },
  {
    id: "gem6",
    name: "Mystic Lake",
    description: "A serene lake surrounded by lush greenery, ideal for boating.",
    location: "Hyderabad",
    image: "images/placeholder.jpg" // Using a local placeholder image
  }
];

// Simulated Famous Places Data
const famousPlaces = [
  {
    id: "fp1",
    name: "Charminar",
    location: "Hyderabad",
    distance: 3.5, // km from city center
    category: "Historical Landmark"
  },
  {
    id: "fp2",
    name: "Golconda Fort",
    location: "Hyderabad",
    distance: 11.0,
    category: "Historical Fort"
  },
  {
    id: "fp3",
    name: "Ramoji Film City",
    location: "Hyderabad",
    distance: 30.0,
    category: "Entertainment"
  },
  {
    id: "fp4",
    name: "Kurnool Fort",
    location: "Kurnool",
    distance: 2.0,
    category: "Historical Fort"
  },
  {
    id: "fp5",
    name: "Belum Caves",
    location: "Kurnool",
    distance: 100.0, // Further out
    category: "Natural Wonder"
  }
];

// Simulated Food Spots Data
const foodSpots = [
  {
    id: "fs1",
    name: "Paradise Biryani",
    location: "Hyderabad",
    distance: 2.1,
    pricePerPerson: 400,
    cuisine: "Hyderabadi"
  },
  {
    id: "fs2",
    name: "Gokul Chat",
    location: "Hyderabad",
    distance: 1.5,
    pricePerPerson: 150,
    cuisine: "Street Food"
  },
  {
    id: "fs3",
    name: "Pulla Reddy Sweets",
    location: "Kurnool",
    distance: 0.7,
    pricePerPerson: 200,
    cuisine: "Sweets & Snacks"
  },
  {
    id: "fs4",
    name: "Local Dhaba",
    location: "Kurnool",
    distance: 3.0,
    pricePerPerson: 250,
    cuisine: "North Indian"
  }
];

// Simulated Events Data
const events = [
  {
    id: "ev1",
    name: "Hyderabad Literary Festival",
    location: "Hyderabad",
    distance: 5.0,
    date: "2025-01-24", // Example date
    category: "Culture"
  },
  {
    id: "ev2",
    name: "Deccan Festival",
    location: "Hyderabad",
    distance: 7.0,
    date: "2025-02-15",
    category: "Arts & Crafts"
  },
  {
    id: "ev3",
    name: "Kurnool Utsav",
    location: "Kurnool",
    distance: 1.0,
    date: "2025-03-10",
    category: "Local Festival"
  }
];

// Function to get nearby places and hidden gems
function getNearbyPlacesAndGems(destinationCity) {
  const allPlaces = [...hiddenGems, ...famousPlaces];
  const filtered = allPlaces.filter(item => item.location.toLowerCase() === destinationCity.toLowerCase());
  // Sort by distance and take a subset (3-6)
  return filtered.sort((a, b) => a.distance - b.distance).slice(0, Math.floor(Math.random() * 4) + 3); // Randomly 3 to 6
}

// Function to get nearby food spots
function getNearbyFoodSpots(destinationCity) {
  const filtered = foodSpots.filter(item => item.location.toLowerCase() === destinationCity.toLowerCase());
  return filtered.sort((a, b) => a.distance - b.distance).slice(0, Math.floor(Math.random() * 3) + 2); // Randomly 2 to 4
}

// Function to get nearby events
function getNearbyEvents(destinationCity) {
  const filtered = events.filter(item => item.location.toLowerCase() === destinationCity.toLowerCase());
  // Filter out past events (assuming date is YYYY-MM-DD)
  const today = new Date().toISOString().slice(0, 10);
  return filtered.filter(event => event.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}


async function getItems() {
  try {
    const candidates = [
      `${window.location.origin}/E-local/backend/get_items.php?v=${Date.now()}`,
      `../backend/get_items.php?v=${Date.now()}`
    ];
    let lastErr = null;
    for (const url of candidates) {
      try {
        console.log("getItems: trying", url);
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error("HTTP error " + res.status);
        }
        const data = await res.json();
        if (data.success && Array.isArray(data.items)) {
          return data.items;
        } else {
          console.error("Invalid JSON structure:", data);
        }
      } catch (e) {
        lastErr = e;
        console.warn("getItems: fetch failed for", url, e);
      }
    }
    throw lastErr || new Error("All get_items endpoints failed");

    return [];

  } catch (err) {
    console.error("Fetch failed:", err);
    return [];
  }
}

export { hiddenGems, famousPlaces, foodSpots, events, getNearbyPlacesAndGems, getNearbyFoodSpots, getNearbyEvents, getItems };
