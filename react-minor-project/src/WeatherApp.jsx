import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
    let [weatherInfo,setWeatherInfo] = useState({
        city: "Delhi",
        description: "haze",
        feelsLike: 44.64,
        humidity: 33,
        temp: 40.05,
        tempMax: 40.05,
        tempMin: 40.05
    });

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }

    return (
        <div>
            <h2>Weather App by Shubham</h2>
            <SearchBox updateInfo={updateInfo}></SearchBox>
            <InfoBox info={weatherInfo}></InfoBox>
        </div>
    );
}