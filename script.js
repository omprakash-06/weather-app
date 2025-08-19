const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('.search button');
const weatherIcon = document.querySelector('.weather-icon');

document.addEventListener('DOMContentLoaded', () => {
  async function fetchWeather(city) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=Q69J8PWFR8KDWMCEDMMZ73852&contentType=json`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.error) {
        alert('City not found. Please try again.');
        return;
      }
      console.log(data);
      // Current Weather
      document.querySelector('.city').textContent = data.address;
      document.querySelector('.temp').textContent = data.currentConditions.temp + '°C';
      document.querySelector('.humidity').textContent = data.currentConditions.humidity + '%';
      document.querySelector('.wind').textContent = data.currentConditions.windspeed + ' km/h';
      document.querySelector('.sunrise').textContent = data.currentConditions.sunrise;
      document.querySelector('.sunset').textContent = data.currentConditions.sunset;

      weatherIcon.src = getWeatherIcon(data.currentConditions.icon);

      // Forecast
      const forecastContainer = document.querySelector('.forecast');
      forecastContainer.innerHTML = "";

      data.days.slice(0, 7).forEach(day => {
        const forecastEl = document.createElement('div');
        forecastEl.classList.add('forecast-day');

        forecastEl.innerHTML = `
          <p><strong>${new Date(day.datetime).toLocaleDateString('en-US', { weekday: 'short' })}</strong></p>
          <img src="${getWeatherIcon(day.icon)}" alt="${day.icon}">
          <p>${day.temp}°C</p>
          <p>${day.conditions}</p>
          <p>🌅 ${day.sunrise}</p>
          <p>🌇 ${day.sunset}</p>
        `;

        forecastContainer.appendChild(forecastEl);
      });

    } catch (error) {
      console.error('Error fetching weather data:', error);
      alert('Error fetching weather data. Please try again later.');
    }
  }

  function getWeatherIcon(icon) {
    switch (icon) {
      case "clear-day": return "https://img.icons8.com/fluency/96/sun.png";
      case "clear-night": return "https://img.icons8.com/fluency/96/moon.png";
      case "rain": return "https://img.icons8.com/fluency/96/rain.png";
      case "partly-cloudy-day": return "https://img.icons8.com/fluency/96/partly-cloudy-day.png";
      case "partly-cloudy-night": return "https://img.icons8.com/fluency/96/partly-cloudy-night.png";
      case "cloudy": return "https://img.icons8.com/fluency/96/cloud.png";
      default: return "https://img.icons8.com/fluency/96/weather.png";
    }
  }

  searchBtn.addEventListener('click', () => {
    const city = searchBox.value.trim();
    if (city) {
      fetchWeather(city);
    } else {
      alert('Please enter a city name.');
    }
  });

  searchBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      searchBtn.click();
    }
  });
});
