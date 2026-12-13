/*
  Student Event Finder - Interactive Filtering & Detail Loader (js/main.js)
  AI Assistance Citation: Filter state logic and URL query parameter rendering assisted by Gemini (Google, Gemini 2.5 Pro / Flash).
*/

document.addEventListener("DOMContentLoaded", () => {
  // Check whether we are on index.html (events grid) or event-detail.html
  const eventsGrid = document.getElementById("events-grid");
  const detailTitle = document.getElementById("detail-title");

  if (eventsGrid) {
    initHomePage();
  }

  if (detailTitle) {
    initDetailPage();
  }
});

/**
 * Initializes filtering and card rendering on index.html
 */
function initHomePage() {
  const dayFilter = document.getElementById("day-filter");
  const sortFilter = document.getElementById("sort-filter");
  const priceFilter = document.getElementById("price-filter");
  const resetBtn = document.getElementById("reset-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");

  function updateDisplay() {
    const selectedDay = dayFilter.value;
    const selectedSort = sortFilter.value;
    const selectedPrice = priceFilter.value;

    // Filter events based on dropdown selections
    let filtered = EVENTS_DATA.filter((event) => {
      const matchesDay = selectedDay === "all" || event.dayType === selectedDay;
      const matchesPrice = selectedPrice === "all" || event.priceType === selectedPrice;
      return matchesDay && matchesPrice;
    });

    // Sort events
    if (selectedSort === "upcoming") {
      filtered.sort((a, b) => a.order - b.order);
    }

    renderEventCards(filtered);

    // Show or hide the "Clear filters" button
    const isFiltered = selectedDay !== "all" || selectedPrice !== "all" || selectedSort !== "latest";
    resetBtn.hidden = !isFiltered;
  }

  function resetAllFilters() {
    dayFilter.value = "all";
    sortFilter.value = "latest";
    priceFilter.value = "all";
    updateDisplay();
  }

  dayFilter.addEventListener("change", updateDisplay);
  sortFilter.addEventListener("change", updateDisplay);
  priceFilter.addEventListener("change", updateDisplay);
  resetBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  // Initial render
  updateDisplay();
}

/**
 * Builds and injects accessible event cards into the 3x3 grid
 */
function renderEventCards(events) {
  const eventsGrid = document.getElementById("events-grid");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");

  eventsGrid.innerHTML = "";

  if (events.length === 0) {
    emptyState.hidden = false;
    resultsCount.textContent = "Showing 0 events";
    return;
  }

  emptyState.hidden = true;
  resultsCount.textContent = `Showing ${events.length} ${events.length === 1 ? "event" : "events"}`;

  events.forEach((event) => {
    const card = document.createElement("a");
    card.href = `event-detail.html?id=${encodeURIComponent(event.id)}`;
    card.className = "event-card";

    card.innerHTML = `
      <img src="${event.image}" alt="${event.imageAlt}" class="event-card-img">
      <div class="event-card-body">
        <h3 class="event-card-title">${event.title}</h3>
        <p class="event-card-meta"><strong>Date:</strong> ${event.date}</p>
        <p class="event-card-meta"><strong>Time:</strong> ${event.time}</p>
        <p class="event-card-meta"><strong>Location:</strong> ${event.location}</p>
        <p class="event-card-meta"><strong>Category:</strong> ${event.category}</p>
        <p class="event-card-desc">${event.shortDesc}</p>
      </div>
    `;

    eventsGrid.appendChild(card);
  });
}

/**
 * Loads the matching event's details onto event-detail.html using ?id=
 */
function initDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const eventId = params.get("id");

  const event = EVENTS_DATA.find((item) => item.id === eventId) || EVENTS_DATA[1];

  document.title = `${event.title} | Student Event Finder`;
  document.getElementById("detail-image").src = event.image;
  document.getElementById("detail-image").alt = event.imageAlt;
  document.getElementById("detail-title").textContent = event.title;
  document.getElementById("detail-tagline").textContent = event.tagline;
  document.getElementById("detail-date").textContent = event.date;
  document.getElementById("detail-time").textContent = event.time;
  document.getElementById("detail-location").textContent = event.location;
  document.getElementById("detail-admission").textContent = event.admission;
  document.getElementById("detail-description").textContent = event.fullDesc;
  document.getElementById("detail-cta").href = event.url;
}
