const apiKey = "400cbfa7dc9411d445e3d3377186f6a8"; // ✅ Your API Key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");


searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    console.log("Fetching:", url); // debug log
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found ❌");
    }
    const data = await response.json();
    showWeather(data);
  } catch (error) {
    weatherResult.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}

function showWeather(data) {
  const { name, main, weather, sys } = data;
  weatherResult.innerHTML = `
    <h2>${name}, ${sys.country}</h2>
    <h3>${main.temp}°C</h3>
    <p>${weather[0].description}</p>
    <p>Feels like: ${main.feels_like}°C</p>
    <p>Humidity: ${main.humidity}%</p>
  `;
}
