import React, { useState } from "react";

const SearchBox = ({ getWeatherDetails }) => {
    const API_KEY = "cfdad775ed3a4949b9a71138250109";

    const [city, setCity] = useState("");

    const handleCitySearch = (evt) => {
        setCity(evt.target.value);
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        const API_URL = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}`;
        getWeatherDetails(API_URL);
        setCity("");
    };

    return (
        <div className="search_box">
            <form onSubmit={handleSubmit}>
                <input
                    className="city"
                    type="text"
                    placeholder="Enter City..."
                    required
                    value={city}
                    onChange={handleCitySearch}
                />
                <button className="submit-btn" type="submit">
                    Search
                </button>
            </form>
        </div>
    );
};

export default SearchBox;
