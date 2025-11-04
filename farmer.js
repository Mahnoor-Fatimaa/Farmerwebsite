// ====== PRICE DATA ======
const priceData = [
  { item: "Tomato", category: "Vegetable", price: 120 },
  { item: "Potato", category: "Vegetable", price: 90 },
  { item: "Onion", category: "Vegetable", price: 100 },
  { item: "Carrot", category: "Vegetable", price: 80 },
  { item: "Apple", category: "Fruit", price: 250 },
  { item: "Banana", category: "Fruit", price: 150 },
  { item: "Mango", category: "Fruit", price: 300 },
  { item: "Guava", category: "Fruit", price: 200 },
];

// ====== DISPLAY MARKET TABLE ======
const tableBody = document.querySelector("#priceTable tbody");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.createElement("button");
searchBtn.textContent = "Search";
searchBtn.classList.add("btn");
searchInput.insertAdjacentElement("afterend", searchBtn);

function displayTable(data) {
  tableBody.innerHTML = "";
  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="3" style="text-align:center;">No items found.</td></tr>`;
    return;
  }
  data.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.item}</td>
      <td>${item.category}</td>
      <td>${item.price}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Default display
displayTable(priceData);

// Search functionality
function searchMarket() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = priceData.filter(
    (p) =>
      p.item.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
  );
  displayTable(filtered);
}

searchInput.addEventListener("input", searchMarket);
searchBtn.addEventListener("click", searchMarket);

// ====== WEATHER SECTION USING WEATHERAPI ======
const apiKey = "e808d46dcf01ed5cc6a5a83fe5bb1a4b"; // replace with your real API key
const regionInput = document.getElementById("regionInput");
const weatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");

async function fetchWeather(region) {
  if (!region) {
    weatherResult.innerHTML = `<p class="error">⚠ Please enter a region name.</p>`;
    return;
  }

  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(region)}&aqi=no`
    );
    const data = await res.json();

    if (data.error) {
      weatherResult.innerHTML = `<p class="error">❌ ${data.error.message}</p>`;
      return;
    }

    weatherResult.innerHTML = `
      <h3>${data.location.name}, ${data.location.country} (${data.location.localtime.split(" ")[0]})</h3>
      <p><i class="fa-solid fa-temperature-half"></i> Temp: ${data.current.temp_c}°C</p>
      <p><i class="fa-solid fa-droplet"></i> Humidity: ${data.current.humidity}%</p>
      <p><i class="fa-solid fa-wind"></i> Wind: ${data.current.wind_kph} kph</p>
      <p><i class="fa-solid fa-cloud"></i> ${data.current.condition.text}</p>
      <img src="${data.current.condition.icon}" alt="Weather Icon" />
    `;
  } catch (error) {
    weatherResult.innerHTML = `<p class="error">⚠ Unable to fetch weather data.</p>`;
    console.error(error);
  }
}

// Button click event
weatherBtn.addEventListener("click", () => {
  const region = regionInput.value.trim();
  fetchWeather(region);
});

// Enter key press on input triggers search
regionInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    fetchWeather(regionInput.value.trim());
  }
});
