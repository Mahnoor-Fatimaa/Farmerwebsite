// ====== WEATHER DASHBOARD FUNCTIONALITY ======
const apiKey = "b53f36d8f9bb42d434dc61361d9f436a"; // Replace with your actual WeatherAPI key

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearHistory");
const historyList = document.getElementById("historyList");
const currentDetails = document.getElementById("currentDetails");
const forecastCards = document.getElementById("forecastCards");

let searchHistory = JSON.parse(localStorage.getItem("weatherHistory")) || [];

// ====== Fetch Weather ======
async function fetchWeather(city) {
  try {
    const currentRes = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`);
    const forecastRes = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5&aqi=no`);

    const currentData = await currentRes.json();
    const forecastData = await forecastRes.json();

    if (currentData.error) {
      currentDetails.innerHTML = `<p class="error">❌ ${currentData.error.message}</p>`;
      return;
    }

    displayCurrent(currentData);
    displayForecast(forecastData.forecast.forecastday);
    updateHistory(city);
  } catch (err) {
    currentDetails.innerHTML = `<p class="error">⚠ Unable to fetch data. Check internet or API key.</p>`;
  }
}

// ====== Display Current Weather ======
function displayCurrent(data) {
  currentDetails.innerHTML = `
    <h3>${data.location.name}, ${data.location.country}</h3>
    <p><i class="fa-solid fa-calendar"></i> ${data.location.localtime}</p>
    <p><i class="fa-solid fa-temperature-half"></i> Temp: ${data.current.temp_c}°C</p>
    <p><i class="fa-solid fa-droplet"></i> Humidity: ${data.current.humidity}%</p>
    <p><i class="fa-solid fa-wind"></i> Wind: ${data.current.wind_kph} kph</p>
    <p><i class="fa-solid fa-cloud"></i> ${data.current.condition.text}</p>
    <img src="${data.current.condition.icon}" alt="Weather icon" />
  `;
}

// ====== Display Forecast ======
function displayForecast(days) {
  forecastCards.innerHTML = "";
  days.forEach((day) => {
    const card = document.createElement("div");
    card.classList.add("forecast-card");
    card.innerHTML = `
      <h4>${day.date}</h4>
      <img src="${day.day.condition.icon}" alt="Weather icon" />
      <p>${day.day.condition.text}</p>
      <p>🌡 ${day.day.avgtemp_c}°C</p>
    `;
    forecastCards.appendChild(card);
  });
}

// ====== Search History ======
function updateHistory(city) {
  if (!searchHistory.includes(city)) {
    searchHistory.unshift(city);
    if (searchHistory.length > 5) searchHistory.pop();
    localStorage.setItem("weatherHistory", JSON.stringify(searchHistory));
  }
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  searchHistory.forEach((city) => {
    const li = document.createElement("li");
    li.textContent = city;
    li.classList.add("history-item");
    li.addEventListener("click", () => fetchWeather(city));
    historyList.appendChild(li);
  });
}

clearBtn.addEventListener("click", () => {
  searchHistory = [];
  localStorage.removeItem("weatherHistory");
  renderHistory();
});

// ====== Event Listeners ======
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") fetchWeather(cityInput.value.trim());
});

// ====== Init ======
renderHistory();
