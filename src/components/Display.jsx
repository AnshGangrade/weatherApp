import PreviewImage from "../assets/Preview.svg";

const Display = ({ currentWeather }) => {
  if (!currentWeather.temp) {
    return (
      <div className="curr_cond">
        <img
          className="weather_icon"
          src={PreviewImage}
          alt="preview"
        />
        <p className="preview-text">Search for a city to see the weather</p>
      </div>
    );
  }

  return (
    <div className="curr_cond">
      <img
        className="weather_icon"
        src={currentWeather.weatherIcon}
        alt={currentWeather.description}
      />
      <div className="weather_info">
        <span className="temp">{currentWeather.temp}&deg;C</span>
        <span className="desc">{currentWeather.description}</span>
        <span className="location">{currentWeather.location}</span>
      </div>
    </div>
  );
};

export default Display;
