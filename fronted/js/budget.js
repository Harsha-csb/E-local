

console.log("budget.js is being executed!");

import { qs } from './core.js';
import { getNearbyPlacesAndGems, getNearbyFoodSpots, getNearbyEvents } from './data.js';

function formatINR(value) {
  return typeof value === "number"
    ? value.toLocaleString("en-IN")
    : "0";
}

export async function calculateRouteAndBudget() {
  const from = qs("routeFrom")?.value.trim();
  const to   = qs("routeTo")?.value.trim();
  const transportMode = qs("transportMode")?.value;
  const numDays = parseInt(qs("numDays")?.value) || 1;
  const numPeople = parseInt(qs("numPeople")?.value) || 1;
  const stayType = qs("stayType")?.value;
  const foodPreference = qs("foodPreference")?.value;

  if (!from || !to) {
    alert("Please enter both starting and destination points.");
    return;
  }

  qs("routeResults").innerHTML = "<p>Calculating route and budget...</p>";

  try {
    let simulatedDistanceKm;
    let simulatedDurationHours;

    switch (transportMode) {
      case 'car':
        simulatedDistanceKm = 250; // Example distance for car
        simulatedDurationHours = 5; // Example duration for car
        break;
      case 'bus':
        simulatedDistanceKm = 280; // Example distance for bus (might take a longer route)
        simulatedDurationHours = 7; // Example duration for bus (stops, slower speed)
        break;
      case 'train':
        simulatedDistanceKm = 300; // Example distance for train (different route)
        simulatedDurationHours = 6; // Example duration for train (faster than bus, but station time)
        break;
      default:
        simulatedDistanceKm = 250;
        simulatedDurationHours = 5;
    }

    qs("routeResults").innerHTML = `<p>Simulated Route from <strong>${from}</strong> to <strong>${to}</strong> by <strong>${transportMode.charAt(0).toUpperCase() + transportMode.slice(1)}</strong>:</p><p>Distance: ${simulatedDistanceKm} km</p><p>Duration: ${simulatedDurationHours} hours</p><button class="btn small" onclick="window.open(\`https://www.google.com/maps/dir/${encodeURIComponent(from)}/${encodeURIComponent(to)}\`, '_blank')" style="margin-top: 10px;">Get Directions on Google Maps</button>`;

    qs("detailedDirections").innerHTML = `<h4>Simulated Directions for ${transportMode.charAt(0).toUpperCase() + transportMode.slice(1)}:</h4><ol><li>Start from ${from}.</li><li>Travel by ${transportMode} for approximately ${simulatedDurationHours} hours.</li><li>Arrive at ${to}.</li><li>Enjoy your trip!</li></ol>`;

    qs("itinerary").innerHTML = `<h4>Simulated Itinerary for ${transportMode.charAt(0).toUpperCase() + transportMode.slice(1)}:</h4><ul><li><strong>Day 1:</strong> Depart from ${from}, travel to ${to} by ${transportMode}.</li><li><strong>Day 2:</strong> Explore ${to} attractions.</li><li><strong>Day 3:</strong> Return to ${from} or continue your journey.</li></ul>`;

    // Get nearby suggestions
    const nearbyPlacesAndGems = getNearbyPlacesAndGems(to);
    const nearbyFoodSpots = getNearbyFoodSpots(to);
    const nearbyEvents = getNearbyEvents(to);

    let suggestionsHTML = `<h3>Nearby Suggestions for ${to}</h3>`;

    if (nearbyPlacesAndGems.length > 0) {
      suggestionsHTML += `
        <h4>📍 Places & Hidden Gems:</h4>
        <ul>
          ${nearbyPlacesAndGems.map(item => `<li>${item.name} – ${item.distance} km (${item.category})</li>`).join("")}
        </ul>
      `;
    }

    if (nearbyFoodSpots.length > 0) {
      suggestionsHTML += `
        <h4>🍽 Food Spots:</h4>
        <ul>
          ${nearbyFoodSpots.map(item => `<li>${item.name} – ${item.distance} km (₹${item.pricePerPerson}/person)</li>`).join("")}
        </ul>
      `;
    }

    if (nearbyEvents.length > 0) {
      suggestionsHTML += `
        <h4>🎉 Events:</h4>
        <ul>
          ${nearbyEvents.map(item => `<li>${item.name} – ${item.distance} km (${item.date})</li>`).join("")}
        </ul>
      `;
    }

    qs("nearbySuggestions").innerHTML = suggestionsHTML;

    // Calculate total local travel distance from suggestions
    const totalSuggestedLocalTravelDistance = nearbyPlacesAndGems.reduce((sum, item) => sum + item.distance, 0);

    // Calculate budget with new parameters
    const budget = calcBudget(simulatedDistanceKm, simulatedDurationHours, transportMode, numDays, numPeople, stayType, foodPreference, totalSuggestedLocalTravelDistance, nearbyFoodSpots, nearbyPlacesAndGems);

    let budgetTableHTML = `
      <table class="budget-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Calculation</th>
            <th>Cost (₹)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Transportation</td>
            <td>${transportMode} for ${simulatedDistanceKm} km × ${numPeople}</td>
            <td>₹${formatINR(budget.transportation)}</td>
          </tr>

          <tr>
            <td>Accommodation</td>
            <td>${stayType} × ${numDays} days × ${numPeople}</td>
            <td>₹${formatINR(budget.accommodation)}</td>
          </tr>

          <tr>
            <td>Food</td>
            <td>${foodPreference} × ${numDays} days × ${numPeople}</td>
            <td>₹${formatINR(budget.food)}</td>
          </tr>

          <tr>
            <td>Sightseeing & Activities</td>
            <td>${nearbyPlacesAndGems.length} places</td>
            <td>₹${formatINR(budget.sightseeing)}</td>
          </tr>

          <tr>
            <td>Local Travel</td>
            <td>${totalSuggestedLocalTravelDistance.toFixed(1)} km × ₹15</td>
            <td>₹${formatINR(budget.localTravel)}</td>
          </tr>

          <tr>
            <td>Shopping & Misc</td>
            <td>${numDays} days × ${numPeople}</td>
            <td>₹${formatINR(budget.shopping)}</td>
          </tr>

          <tr>
            <td>Emergency Buffer (10%)</td>
            <td>Safety buffer</td>
            <td>₹${formatINR(budget.emergencyBuffer)}</td>
          </tr>
        </tbody>

        <tfoot>
          <tr>
            <td colspan="2"><strong>Total Estimated Cost</strong></td>
            <td><strong>₹${formatINR(budget.totalEstimatedCost)}</strong></td>
          </tr>
          <tr>
            <td colspan="2"><strong>Per Person Cost</strong></td>
            <td><strong>₹${formatINR(budget.perPersonCost)}</strong></td>
          </tr>
        </tfoot>
      </table>
    `;

    let distanceSummaryHTML = `
      <h3>Distance Summary</h3>
      <ul>
        <li><strong>Total Travel Distance (To & Fro):</strong> ${simulatedDistanceKm} km</li>
        <li><strong>Local Travel Distance (to suggestions):</strong> ${budget.totalLocalTravelKm.toFixed(0)} km</li>
      </ul>
    `;

    qs("budgetDetails").innerHTML = budgetTableHTML + distanceSummaryHTML;

    // Money-saving tips (can be made more dynamic later)
    let moneySavingTipsHTML = `
      <h3>💰 Money-Saving Tips:</h3>
      <ul>
        <li>Consider eating at local dhabas for authentic and cheaper food.</li>
        <li>Use public transport or walk for short distances to save on local travel.</li>
        <li>Look for free attractions or events in ${to}.</li>
        <li>Book accommodation in advance for better deals.</li>
      </ul>
    `;
    qs("moneySavingTips").innerHTML = moneySavingTipsHTML;

  } catch (error) {
    console.error("Error calculating route and budget:", error);
    qs("routeResults").innerHTML = `<p class="error">Error calculating route and budget. Please try again.</p>`;
    qs("budgetDetails").innerHTML = "";
    qs("nearbySuggestions").innerHTML = "";
    qs("moneySavingTips").innerHTML = "";
  }
}

export function calcBudget(distanceKm, durationHours, transportMode, numDays, numPeople, stayType, foodPreference, totalSuggestedLocalTravelDistance, nearbyFoodSpots, nearbyPlacesAndGems) {
  let fuelCost = 0;
  let accommodationCost = 0;
  let foodCost = 0;
  let activitiesCost = 0;
  let localTravelCost = 0; // Cost for local travel to suggestions
  let sightseeingCost = 0; // Renamed from activitiesCost for clarity

  // 1. Transportation (to & fro)
  // Assuming average car mileage of 15 km/l and petrol price of ₹100/l
  if (transportMode === 'car') {
    fuelCost = (distanceKm / 15) * 100;
  } else if (transportMode === 'bus') {
    fuelCost = distanceKm * 2; // ₹2 per km per person for bus
  } else if (transportMode === 'train') {
    fuelCost = distanceKm * 1.5; // ₹1.5 per km per person for train
  }
  // For flights, a fixed cost for simulation
  else if (transportMode === 'flight') {
    fuelCost = 5000; // Example flight cost
  }
  fuelCost *= numPeople; // Multiply by number of people for bus/train/flight

  // 2. Accommodation
  let baseAccommodationPerNight = 0;
  if (stayType === 'budget') {
    baseAccommodationPerNight = 1000;
  } else if (stayType === 'standard') {
    baseAccommodationPerNight = 2500;
  } else if (stayType === 'luxury') {
    baseAccommodationPerNight = 5000;
  }
  accommodationCost = baseAccommodationPerNight * numDays;

  // 3. Food
  let baseFoodPerPersonPerDay = 0;
  if (foodPreference === 'budget') {
    baseFoodPerPersonPerDay = 300;
  } else if (foodPreference === 'moderate') {
    baseFoodPerPersonPerDay = 700;
  } else if (foodPreference === 'premium') {
    baseFoodPerPersonPerDay = 1200;
  }
  foodCost = baseFoodPerPersonPerDay * numPeople * numDays;

  // Adjust food cost based on nearby food spots
  let suggestedFoodCostPerPerson = 0; // Initialize to 0
  if (nearbyFoodSpots && nearbyFoodSpots.length > 0) {
    suggestedFoodCostPerPerson = nearbyFoodSpots.reduce((sum, spot) => sum + spot.pricePerPerson, 0) / nearbyFoodSpots.length;
  }
  // Average the base food cost with the suggested food cost for a more realistic estimate
  foodCost = ((baseFoodPerPersonPerDay + suggestedFoodCostPerPerson) / 2) * numPeople * numDays;

  // 4. Sightseeing & activities
  // Base cost for general activities
  sightseeingCost = 300 * numPeople * numDays;

  // Adjust sightseeing cost based on nearby places and gems
  if (nearbyPlacesAndGems && nearbyPlacesAndGems.length > 0) {
    // Assuming an average entry fee or activity cost per place
    const avgActivityCostPerPlace = 200;
    sightseeingCost += (nearbyPlacesAndGems.length * avgActivityCostPerPlace * numPeople);
  }

  // 5. Local Travel (for suggested places)
  // Assuming ₹15 per km for local travel (auto/cab)
  localTravelCost = totalSuggestedLocalTravelDistance * 15;

  // 6. Shopping & miscellaneous expenses (simplified)
  const shoppingCost = 500 * numPeople * numDays;

  // Subtotal
  const subtotal = fuelCost + accommodationCost + foodCost + sightseeingCost + localTravelCost + shoppingCost;

  // 7. Emergency buffer (minimum 10%)
  const emergencyBuffer = subtotal * 0.10;

  const totalEstimatedCost = subtotal + emergencyBuffer;
  const perPersonCost = totalEstimatedCost / numPeople;

  return {
    transportation: fuelCost,
    accommodation: accommodationCost,
    food: foodCost,
    sightseeing: sightseeingCost, // Changed from activities
    localTravel: localTravelCost,
    shopping: shoppingCost,
    emergencyBuffer: emergencyBuffer,
    totalEstimatedCost: totalEstimatedCost,
    perPersonCost: perPersonCost,
    totalLocalTravelKm: totalSuggestedLocalTravelDistance,
  };
}

 // Expose to global scope