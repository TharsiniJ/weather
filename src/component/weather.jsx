import React, { useEffect, useRef, useState } from 'react'
import './weather.css'
import sunny_icon from '../asset/sunny.png'
import cloud_icon from '../asset/cloud_day.jpg'
import drizzle_icon from '../asset/drizzle.png'
import rain_icon from '../asset/rain.png'
import snow_icon from '../asset/snow.jpg'
import clear_night_icon from '../asset/clear_night.png'
import Moon_icon from '../asset/Moon.jpg'
import thunderstorm_icon from '../asset/thunderstorm.png'
import drizzlen_icon from '../asset/drizzle_night.png'
import cloudn_icon from '../asset/cloud_n.jpg'
const API_KEY = '4556a5686ac8fcf4e5fc6a4b5cd9f7e7';
const Weather = () => {
  const inputRef = useRef()
  const [weatherData, setWeatherData] = useState(false);
  const allicons={
    "01d": sunny_icon,
    "01n": Moon_icon,
    "02d": cloud_icon,
    "02n": clear_night_icon,
    "03d": cloud_icon,
    "03n": cloudn_icon,
    "04d": drizzle_icon,
    "04n": drizzlen_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "11n": thunderstorm_icon,
    "11d": thunderstorm_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  }
  const search = async (city)=>{
    if(city === "")
    {
      alert("Enter City Name");
    }
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      const Response = await fetch (url);
      const data = await Response.json();


      if(!Response.ok){
        alert(data.message);
        return;
      }
      console.log(data);
      const icon = allicons[data.weather[0].icon] || sunny_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windspeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      })
      }
    
    catch(error){
      setWeatherData(false);
      console.error("Error in fetching data")

    }
  }
  useEffect(()=>{
    search("Shimla");
  },[])
  return (
    <div className='weather'>
        <div className='search-bar'>
            <input type="text" ref={inputRef} className="form-control"  placeholder='Search'></input>
            <i className="bi bi-search" onClick={()=>search(inputRef.current.value)}></i>

        </div>
        {weatherData?<>
          <img src={weatherData.icon} alt="" className='weather-icon'></img>
        <p className='temperature'>{weatherData.temperature} C</p>
        <p className='location'>{weatherData.location}</p>
        <div className='weather-data'>
          <div className='col'>
          <i className="bi bi-moisture"></i>
            <div>
              <p>{weatherData.humidity}</p>
              <span>Humidity</span>
            </div>
          </div>
          <div className='col'>
          <i className="bi bi-wind"></i>
            <div>
              <p>{weatherData.windspeed} Km/h</p>
              <span>Wind</span>
            </div>
          </div>
        </div>
        </>:<></>}
       
    </div>
  )
}

export default Weather