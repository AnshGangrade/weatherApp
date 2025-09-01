import { weatherCodes, weatherIcons } from "../constants";

const ForecastItem = ({ forecast }) => {
  const time = forecast.time.split(" ")[1].substring(0, 5); // get "HH:MM"
  const temp = Math.floor(forecast.temp_c);

  // find which icon to use
  const weatherKey = Object.keys(weatherCodes).find((icon) =>
    weatherCodes[icon].includes(forecast.condition.code)
  );

  return (
    <li className="weather-item">
      <p className="time">{time}</p>
      <img
        src={weatherIcons[weatherKey]}
        className="weather-icon"
        alt={forecast.condition.text}
      />
      <p className="temp">{temp}°</p>
    </li>
  );
};

export default ForecastItem;
