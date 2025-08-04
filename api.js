// This function fetches weather data from OpenWeatherMap API based on city input
function getWeather() {
  // Get city name from input box
  const city = document.getElementById("cityInput").value;

  // API key from OpenWeatherMap
  const apiKey = "324295636157ef00aea9a4d4e3095e05";

  // Build the full API URL with the city name and key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  // Handle case where input is empty
  if (!city) {
    document.getElementById("weatherOutput").innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  // Show loading message while waiting for API response
  document.getElementById("weatherOutput").innerHTML = "<p>Loading...</p>";

  // Use fetch to call the API
  fetch(url)
    .then(response => response.json())
    .then(data => {
      // If API returns error (e.g., city not found)
      if (data.cod !== 200) {
        document.getElementById("weatherOutput").innerHTML = `<p>Error: ${data.message}</p>`;
        return;
      }

      // Format and display weather data on the page
      const weatherHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Feels like:</strong> ${data.main.feels_like} °C</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">
      `;

      document.getElementById("weatherOutput").innerHTML = weatherHTML;
    })
    .catch(error => {
      // Show error message if fetch fails
      console.error("Error:", error);
      document.getElementById("weatherOutput").innerHTML = "<p>Could not fetch weather data.</p>";
    });
}
g