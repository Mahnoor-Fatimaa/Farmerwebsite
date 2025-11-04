// ====== SMART FARMER PORTAL SCRIPT ======

// 🌻 Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// 🌾 Responsive Navbar Toggle (for mobile screens)
const navLinks = document.querySelector(".nav-links");
const menuBtn = document.createElement("button");

menuBtn.className = "menu-toggle";
menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
document.querySelector(".navbar").insertBefore(menuBtn, navLinks);

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show-menu");
  menuBtn.innerHTML = navLinks.classList.contains("show-menu")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

// 🌦️ WEATHER DASHBOARD LOGIC
const apiKey = "YOUR_OPENWEATHER_API_KEY"; // 🔑 Replace with your real API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const currentDetails = document.getElementById("currentDetails");
const forecastCards = document.getElementById("forecastCards");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

if (searchBtn) {
  // Load saved history
  let searchHistory = JSON.parse(localStorage.getItem("searchHistory")) || [];

  const renderHistory = () => {
    historyList.innerHTML = "";
    searchHistory.forEach(city => {
      const li = document.createElement("li");
      li.textContent = city;
      li.addEventListener("click", () => getWeather(city));
      historyList.appendChild(li);
    });
  };

  const getWeather = async (city) => {
    if (!city) return;
    try {
      // Current weather
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        currentDetails.innerHTML = `<p class="error">City not found.</p>`;
        return;
      }

      currentDetails.innerHTML = `
        <h3>${data.name} (${new Date().toLocaleDateString()})</h3>
        <p><i class="fa-solid fa-temperature-three-quarters"></i> Temp: ${data.main.temp}°C</p>
        <p><i class="fa-solid fa-droplet"></i> Humidity: ${data.main.humidity}%</p>
        <p><i class="fa-solid fa-wind"></i> Wind: ${data.wind.speed} m/s</p>
        <p><i class="fa-solid fa-cloud"></i> ${data.weather[0].description}</p>
      `;

      // 5-day forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      );
      const forecastData = await forecastRes.json();
      forecastCards.innerHTML = "";

      const filtered = forecastData.list.filter(item =>
        item.dt_txt.includes("12:00:00")
      );

      filtered.forEach(day => {
        const card = document.createElement("div");
        card.classList.add("forecast-card");
        card.innerHTML = `
          <h4>${new Date(day.dt_txt).toLocaleDateString()}</h4>
          <p><i class="fa-solid fa-temperature-half"></i> ${day.main.temp}°C</p>
          <p><i class="fa-solid fa-cloud"></i> ${day.weather[0].main}</p>
        `;
        forecastCards.appendChild(card);
      });

      // Save to history
      if (!searchHistory.includes(city)) {
        searchHistory.push(city);
        localStorage.setItem("searchHistory", JSON.stringify(searchHistory));
        renderHistory();
      }
    } catch (error) {
      currentDetails.innerHTML = `<p class="error">Error fetching data. Try again later.</p>`;
      console.error(error);
    }
  };

  searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
  });

  clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem("searchHistory");
    searchHistory = [];
    renderHistory();
  });

  renderHistory();
}

// 🌾 Simple Section Fade-In Animation
const sections = document.querySelectorAll("section");
const fadeInOnScroll = () => {
  const trigger = window.innerHeight / 1.2;
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < trigger) section.classList.add("visible");
  });
};

window.addEventListener("scroll", fadeInOnScroll);
window.addEventListener("load", fadeInOnScroll);
