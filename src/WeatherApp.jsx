import { useState } from "react";
import "./WeatherApp.css";
import Display from "./components/Display";
import ForecastItem from "./components/ForecastItem";
import SearchBox from "./components/SearchBox";
import { weatherCodes, weatherIcons } from "./constants";
import NoResultsDiv from "./components/NoResultsDiv";

function WeatherApi() {
    const [currentWeather, setCurrentWeather] = useState({});
    const [hourlyForecast, setHourlyForecast] = useState([]);
    const [hasNoResults, setHasNoResults] = useState(false);

    const getWeatherDetails = async (API_URL) => {
        setHasNoResults(false);
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            if (!response.ok) throw new Error();

            const matchedKey = Object.keys(weatherCodes).find((icon) =>
                weatherCodes[icon].includes(data.current.condition.code)
            );

            let result = {
                temp: Math.floor(data.current.temp_c),
                description: data.current.condition.text,
                location: data.location.name,
                weatherIcon: weatherIcons[matchedKey],
            };
            setCurrentWeather(result);

            setHourlyForecast(data.forecast.forecastday[0].hour);
        } catch {
            setHasNoResults(true);
        }
    };

    return (
        <div className="container">
            <h2 className="heading">Weather App</h2>
            <SearchBox getWeatherDetails={getWeatherDetails} />

            {hasNoResults ? (
                <NoResultsDiv />
            ) : (
                <>
                    <Display currentWeather={currentWeather} />
                    <div className="hourly-forecast">
                        <ul className="weather-list">
                            {hourlyForecast.map((item, index) => (
                                <ForecastItem key={index} forecast={item} />
                            ))}
                        </ul>
                    </div>
                </>
            )}
        </div>
    );
}

export default WeatherApi;
