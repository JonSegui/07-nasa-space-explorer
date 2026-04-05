// Find our date picker inputs on the page
const startInput = document.getElementById('startDate');
const endInput = document.getElementById('endDate');
const factBox = document.getElementById("spaceFact");
const statusDiv = document.getElementById("status");
const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxBody = document.getElementById("lightbox-body");

// Call the setupDateInputs function from dateRange.js
// This sets up the date pickers to:
// - Default to a range of 9 days (from 9 days ago to today)
// - Restrict dates to NASA's image archive (starting from 1995)
setupDateInputs(startInput, endInput);

const facts = [
  "A day on Venus is longer than a year.",
  "Neutron stars can spin 600 times per second.",
  "There are more stars than grains of sand on Earth.",
  "Jupiter has the shortest day of all planets.",
  "One million Earths could fit inside the Sun."
];

function showRandomFact() {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  factBox.innerHTML = "🌌 Did You Know? " + randomFact;
}
showRandomFact();

function showLoading() {
  statusDiv.classList.remove("hidden");
  statusDiv.innerHTML = "🔄 Loading space photos...";
}

function hideLoading() {
  statusDiv.classList.add("hidden");
}

async function fetchAPOD() {
  const startDate = startInput.value;
  const endDate = endInput.value;

  if (!startDate || !endDate) {
    alert("Please select both dates.");
    return;
  }

  showLoading();
  gallery.innerHTML = "";

  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=fAhzirRKPabciVZ4rKmAvOIZAkeGJN6cZFAvAgm0&start_date=${startDate}&end_date=${endDate}`
    );

    const data = await response.json();

    hideLoading();

    data.reverse().forEach(item => {
      const card = document.createElement("div");
      card.classList.add("gallery-item");

      if (item.media_type === "image") {
        card.innerHTML = `
          <img src="${item.url}" alt="${item.title}">
          <h3>${item.title}</h3>
          <p>${item.date}</p>
        `;
      } else {
        card.innerHTML = `
          <div class="video-placeholder">▶ Video Available</div>
          <h3>${item.title}</h3>
          <p>${item.date}</p>
        `;
      }

      card.addEventListener("click", () => openLightbox(item));

      gallery.appendChild(card);
    });

  } catch (error) {
    hideLoading();
    gallery.innerHTML = "<p>Error loading data.</p>";
    console.error(error);
  }
}

function openLightbox(item) {
  lightbox.classList.remove("hidden");

  if (item.media_type === "image") {
    lightboxBody.innerHTML = `
      <img src="${item.hdurl || item.url}" class="lightbox-img">
      <h2>${item.title}</h2>
      <p>${item.date}</p>
      <p>${item.explanation}</p>
    `;
  } else {
    lightboxBody.innerHTML = `
      <iframe src="${item.url}" frameborder="0" allowfullscreen></iframe>
      <h2>${item.title}</h2>
      <p>${item.date}</p>
      <p>${item.explanation}</p>
    `;
  }
}

function closeLightbox() {
  lightbox.classList.add("hidden");
}