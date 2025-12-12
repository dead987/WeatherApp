import { weatherService } from './service.js'

const searchBtn = document.querySelector('#search-btn');
displayWeather()
searchBtn.addEventListener('click', displayWeather)

const city = document.querySelector('#city-name')
const icon = document.querySelector('#weather-icon')
const temp = document.querySelector('#temperature')
const conditionText = document.querySelector('#condition-text')
const cityInput = document.querySelector('#city-input')
const loader = document.querySelector('#loader');
const errorMsg = document.querySelector('#error-msg');

async function displayWeather () {
    errorMsg.classList.add('hidden');
    icon.classList.add('hidden');
  const cityName = cityInput.value;
  console.log(cityName);
  loader.classList.remove('hidden');
  try {
    const weatherData = await weatherService.fetchWeather(cityName)
    console.log(weatherData)
    icon.src = weatherData.icon
    icon.classList.remove('hidden');
    temp.textContent = `${weatherData.temp} °C`
    conditionText.textContent = weatherData.conditionText
    city.textContent = `${weatherData.city}, ${weatherData.country}`
  } catch (error) {
    console.error('Error fetching weather data:', error)
    errorMsg.classList.remove('hidden');
    temp.textContent = '';
    conditionText.textContent = '';
    city.textContent = '';
    icon.src = '';
  } finally {
    loader.classList.add('hidden');
  }
}


