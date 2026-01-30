import React, { useEffect, useState } from 'react'
import './Weather.css'
import { FaSearch } from "react-icons/fa";
import humidityIcon from '../assets/humidity.png'
import windIcon from '../assets/wind.png'
import clearIcon from '../assets/clear.png'
import cloudIcon from '../assets/cloud.png'
import drizzleIcon from '../assets/drizzle.png'
import rainIcon from '../assets/rain.png'
import snowIcon from '../assets/snow.png'

const Weather = () => {
    const [weather, setWeather] = useState(null);
    const [city, setCity] = useState('mumbai');
    const [weatherIcon, setWeatherIcon] = useState(clearIcon);

    const getWeather = async (cityName) => {
        const my_api_key = import.meta.env.VITE_OPENWEATHER_API_KEY;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${my_api_key}`);
        const jsonData = await response.json();
        return jsonData;
    }

    const getWeatherIcon = (weatherData) => {
        const tempCelsius = weatherData.main.temp - 273.15;
        const humidity = weatherData.main.humidity;
        const windSpeed = weatherData.wind.speed;

        if (tempCelsius < 0) {
            return snowIcon;
        } else if (tempCelsius < 10 && humidity > 80) {
            return rainIcon;
        } else if (humidity > 85) {
            return rainIcon;
        } else if (humidity > 70 && tempCelsius < 20) {
            return drizzleIcon;
        } else if (humidity > 60) {
            return cloudIcon;
        } else {
            return clearIcon;
        }
    }

    useEffect(() => {
        getWeather(city).then((r) => {
            setWeather(r);
            setWeatherIcon(getWeatherIcon(r));
        })
    }, [])

    const handleSearch = () => {
        const input = document.querySelector('input').value;
        if (input) {
            getWeather(input).then((r) => {
                setWeather(r);
                setWeatherIcon(getWeatherIcon(r));
            });
        }
    }

    if (!weather) return <div>Loading...</div>;

    return (
        <div>
            <h1 className='heading'>Weather</h1>
            <div className="container">
                <div className="weather_container">
                    <div className="search_box">
                        <input type="text" placeholder='Enter city name' />
                        <button onClick={handleSearch}>
                            <FaSearch />
                        </button>
                    </div>
                    <div className="cityname">
                        {weather.name}, {weather.sys.country}
                    </div>
                    <img className="weather_image" src={weatherIcon} alt="weather_image" />
                    <div className="temperature">
                        {Math.round(weather.main.temp - 273.15)}&#176;C
                    </div>
                    <div className="weather_data">
                        <div className="col">
                            <img src={humidityIcon} className="data_icon" />
                            <div>
                                <p className="data_value">{weather.main.humidity}%</p>
                                <p className="data_label">Humidity</p>
                            </div>
                        </div>
                        <div className="col">
                            <img src={windIcon} className="data_icon" />
                            <div>
                                <p className="data_value">{weather.wind.speed} km/h</p>
                                <p className="data_label">Wind Speed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Weather