const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const placeEl = document.getElementById("place");
const tempEl = document.getElementById("temp");
const descEl = document.getElementById("desc");
const windEl = document.getElementById("wind");
const humidityEl = document.getElementById("humidity");

// WMO weather codes -> friendly description
const WEATHER_CODES = {
  0: "Clear sky ☀️",
  1: "Mainly clear 🌤️",
  2: "Partly cloudy ⛅",
  3: "Overcast ☁️",
  45: "Fog 🌫️",
  48: "Depositing rime fog 🌫️",
  51: "Light drizzle 🌦️",
  53: "Moderate drizzle 🌦️",
  55: "Dense drizzle 🌧️",
  61: "Slight rain 🌧️",
  63: "Moderate rain 🌧️",
  65: "Heavy rain 🌧️",
  71: "Slight snow 🌨️",
  73: "Moderate snow 🌨️",
  75: "Heavy snow ❄️",
  80: "Rain showers 🌦️",
  81: "Heavy showers 🌧️",
  82: "Violent showers ⛈️",
  95: "Thunderstorm ⛈️",
  96: "Thunderstorm w/ hail ⛈️",
  99: "Severe thunderstorm ⛈️",
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  resultEl.classList.add("hidden");
  statusEl.textContent = `Looking up "${city}"...`;

  try {
    // 1) Geocode the city name (Open-Meteo, no API key required)
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      city
    )}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    if (!geoRes.ok) throw new Error("Geocoding request failed");
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      statusEl.textContent = `No results found for "${city}".`;
      return;
    }

    const { latitude, longitude, name, country, admin1 } = geoData.results[0];

    // 2) Fetch current weather
    const wxUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`;
    const wxRes = await fetch(wxUrl);
    if (!wxRes.ok) throw new Error("Weather request failed");
    const wxData = await wxRes.json();
    const c = wxData.current;

    placeEl.textContent = [name, admin1, country].filter(Boolean).join(", ");
    tempEl.textContent = `${Math.round(c.temperature_2m)}°F`;
    descEl.textContent = WEATHER_CODES[c.weather_code] || "Unknown conditions";
    windEl.textContent = `${Math.round(c.wind_speed_10m)} mph`;
    humidityEl.textContent = `${c.relative_humidity_2m}%`;

    statusEl.textContent = "";
    resultEl.classList.remove("hidden");
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Something went wrong. Please try again.";
  }
});
