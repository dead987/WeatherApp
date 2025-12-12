import weatherModel from "./model.js";

export const weatherService = {
    async fetchWeather(city){
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=70c20eda55544a6bbae134852252411&q=${city}`);
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const weather = new weatherModel(
            data.location.name,
            data.location.country,
            data.current.temp_c,
            data.current.condition.text,
            data.current.condition.icon
        );
        return weather;
    }
}