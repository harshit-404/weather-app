document.addEventListener('DOMContentLoaded', () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherButton = document.getElementById("get-weather-btn");
  const WeatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const apiKey = '652ef358cbbb495ca164990fbad8491a'; //env var

  getWeatherButton.addEventListener('click', async() => {
    const city = cityInput.value.trim();
    if (city === "") return;
    //it may throw error
    //server/db is always in another continent
    try {
      const weatherData = await fetchWeatherData(city);
      
   






      displayWeatherData(weatherData)
     
    }
    catch {
      showError();
    }


  })

  async function fetchWeatherData(city) {
    //gets the data
     const apiKey = "";
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
        );
      console.log(typeof response);
      console.log(response);
      if(!response.ok){
        throw new Error("City not found");  
      }
      const data= await response.json()
      return data
      displayWeatherData(data)
  }
  function displayWeatherData(Data) {
    console.log(Data);

    const {name,main,weather}=Data
    cityNameDisplay.textContent=name
    temperatureDisplay.textContent= `Temperature is ${main.feels_like}`
    descriptionDisplay.textContent= `Weather : ${weather[0].description}`


    //unlock the dispaly
    WeatherInfo.classList.remove('hidden')
    errorMessage.classList.add('hidden')
    
  }
  function showError() {
    WeatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden')
  }


   
});