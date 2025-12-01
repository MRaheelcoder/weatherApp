const currentLocationBtn = document.getElementById("current-location-btn");
const weatherIcon = document.getElementById("weather-icon");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const weatherMain = document.getElementById("weather-main");
const locationOutput = document.getElementById("location");
const currentLocationText = document.getElementById("current-location-text");
const coordinatesText = document.getElementById("coordinates-text");

const API_KEY = "use_your_own_openweathermap_api_key_here";

async function getCityFromCoords(lat, lon) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch location data");
    }

    const data = await response.json();

    if (data && data.length > 0) {
      const city = data[0].name;
      const country = data[0].country;
      return `${city}, ${country}`;
    }
    return "Unknown Location";
  } catch (error) {
    console.error("Error getting city name:", error);
    return "Location Unknown";
  }
}

async function getWeatherByCoords(lat, lon) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
}

function displayWeather(data, locationName) {
  if (!data) {
    alert("Failed to get weather data. Please try again.");
    return;
  }

  const safe = (value) => (value === undefined ? "N/A" : value);

  const iconCode = data.weather?.[0]?.icon;
  if (iconCode) {
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.style.display = "block";
  }

  weatherMain.textContent = safe(data.weather?.[0]?.description);
  mainTemperature.textContent = `${safe(data.main?.temp)}°C`;
  feelsLike.textContent = `${safe(data.main?.feels_like)}°C`;
  humidity.textContent = `${safe(data.main?.humidity)}%`;
  wind.textContent = `${safe(data.wind?.speed)} m/s`;
  windGust.textContent = safe(data.wind?.gust) ? `${data.wind.gust} m/s` : "N/A";

  locationOutput.textContent = locationName;
  currentLocationText.textContent = locationName;
}

function getUserLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser");
    return;
  }

  currentLocationBtn.textContent = "Getting Location...";
  currentLocationBtn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;


      coordinatesText.textContent = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;

      try {

        const locationName = await getCityFromCoords(lat, lon);
        const weatherData = await getWeatherByCoords(lat, lon);

        displayWeather(weatherData, locationName);
     
        currentLocationBtn.textContent = "Refresh Weather";
        currentLocationBtn.disabled = false;

      } catch (error) {
        alert("Error getting weather data. Please try again.");
        currentLocationBtn.textContent = "Get My Location Weather";
        currentLocationBtn.disabled = false;
      }
    },
    (error) => {
   
      let errorMessage = "Unable to retrieve your location. ";

      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage += "Please allow location access.";
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage += "Location information is unavailable.";
          break;
        case error.TIMEOUT:
          errorMessage += "Location request timed out.";
          break;
        default:
          errorMessage += "An unknown error occurred.";
      }

      alert(errorMessage);
      currentLocationBtn.textContent = "Get My Location Weather";
      currentLocationBtn.disabled = false;
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
}

currentLocationBtn.addEventListener("click", getUserLocation);
currentLocationText.textContent = "Click the button above to start";