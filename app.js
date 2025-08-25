document.addEventListener("DOMContentLoaded", function () {
  //defining variables
  const getDataBtn = document.getElementById("get-data");
  const weatherDataDiv = document.querySelector(".weather-data");
  const cityInput = document.getElementById("city-inp");

  //set-up apis
  const OPENWEATHER_API_KEY = "your_openweather_api_key";
  const UNSPLASH_API_KEY = "your_unsplash_api_key";

  //unsplash API URL
  const UNSPLASH_API_URL = "https://api.unsplash.com/search/photos";

  //fetching image from unsplash according to the weather description
  const fetchImage = async (query) => {
    try {
      const response = await axios.get(UNSPLASH_API_URL, {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_API_KEY}`,
        },
        params: {
          query,
          per_page: 1,
        },
      });
      return response.data.results[0].urls.small_s3;
    } catch (error) {
      console.error("Error fetching image:", error);
      return null;
    }
  };

  //render weather data accordingly and fetch images from unsplash
  const renderWeatherData = async (data) => {
    if (data.cod && data.message) {
      weatherDataDiv.innerHTML = `<div class="alert alert-warning" role="alert">
                                    ${data.message}
                                  </div>`;
      return;
    }

    const { main: weather, coord, name, weather: weatherInfo } = data;
    const imageQuery = `${name} weather ${weatherInfo[0].description}`;
    const imageUrl = await fetchImage(imageQuery);

    //injecting html in weatherDataDiv
    weatherDataDiv.innerHTML = `
      <div class="card mt-4 shadow-lg">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">${name}</h2>
          ${
            imageUrl
              ? `<img src="${imageUrl}" alt="Weather Image" class="img-fluid rounded mb-3" />`
              : ""
          }
          <ul class="list-group list-group-flush">
            <li class="list-group-item">📍 Latitude: ${coord.lat}, Longitude: ${
      coord.lon
    }</li>
    <li class="list-group-item">☁️ Weather: ${weatherInfo[0].description}</li>
            <li class="list-group-item">🌡️ Temperature: ${weather.temp} °C</li>
            <li class="list-group-item">🥶 Feels like: ${
              weather.feels_like
            } °C</li>
            <li class="list-group-item">💧 Humidity: ${weather.humidity}%</li>
            <li class="list-group-item">🌊 Pressure: ${
              weather.pressure
            } hPa</li>
            <li class="list-group-item">🌄 Sea Level: ${
              weather.sea_level || "N/A"
            } m</li>
            <li class="list-group-item">🏔️ Max Temp: ${weather.temp_max} °C</li>
            <li class="list-group-item">🏔️ Min Temp: ${weather.temp_min} °C</li>
          </ul>
        </div>
      </div>
    `;
  };

  //fetch weather data from OpenWeather API
  const fetchData = async () => {
    const cityName = cityInput.value;
    if (!cityName || cityName.trim() === "") {
      weatherDataDiv.innerHTML = `<div class="alert alert-info" role="alert">
                                    Please enter a city name.
                                  </div>`;
      return;
    }

    try {
      const API_BASE_URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${OPENWEATHER_API_KEY}&units=metric`;
      const result = await axios.get(API_BASE_URL);
      renderWeatherData(result.data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      weatherDataDiv.innerHTML = `<div class="alert alert-danger" role="alert">
                                    City not found. Please try again.
                                  </div>`;
    }
  };

  //detecting the button click
  getDataBtn.addEventListener("click", fetchData);
});
