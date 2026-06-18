const weatherCodeMap = {
  0: ["Clear Sky", "sun.png"],
  1: ["Mainly Clear", "sun.png"],
  2: ["Partly Cloudy", "cloudy.png"],
  3: ["Overcast", "overcast.png"],
  45: ["Fog", "fog.png"],
  48: ["Depositing Rime Fog", "fog.png"],
  51: ["Light Drizzle", "rain.png"],
  53: ["Moderate Drizzle", "rain.png"],
  55: ["Dense Drizzle", "rain.png"],
  56: ["Light Freezing Drizzle", "rain.png"],
  57: ["Dense Freezing Drizzle", "rain.png"],
  61: ["Slight Rain", "rain.png"],
  63: ["Moderate Rain", "rain.png"],
  65: ["Heavy Rain", "rain.png"],
  66: ["Light Freezing Rain", "rain.png"],
  67: ["Dense Freezing Rain", "rain.png"],
  71: ["Light Snow", "snow.png"],
  73: ["Moderate Snow", "snow.png"],
  75: ["Heavy Snow", "snow.png"],
  77: ["Snow Grains", "snow.png"],
  80: ["Slight Rain Showers", "rain.png"],
  81: ["Moderate Rain Showers", "rain.png"],
  82: ["Violent Rain Showers", "rain.png"],
  85: ["Slight Snow Showers", "snow.png"],
  86: ["Heavy Snow Showers", "snow.png"],
  95: ["Thunderstorm", "thunderstorm.png"],
  96: ["Thunderstorm With Slight Hail", "thunderstorm.png"],
  99: ["Thunderstorm With Heavy Hail", "thunderstorm.png"],
};


const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value
  if(!city) return;

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`,
    );
    const geoData = await geoRes.json();
    if (!geoData.results?.length) {
      alert("City not found")
      return
    }

    const { name, longitude, latitude, country } = geoData.results[0];

    // get weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();
    const w = weatherData.current_weather
    const [condition, image] = weatherCodeMap[w.weathercode] || ["Unknown", ""];

    document.getElementById("city").textContent = name === country ? name : `${name}, ${country}`

    document.getElementById("weather-condition").textContent = condition;
    document.getElementById("temperature").textContent = w.temperature;
    document.getElementById("wind-speed").textContent = w.windspeed;
    document.getElementById("weather-image").src = image;

  } catch (err) {
    console.log("Error:", err);
  }
}

