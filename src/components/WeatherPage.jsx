import React from 'react'
import SearchBar from "./SearchBar"
import CurrentWeatherCard from "./CurrentWeatherCard"
import ForecastDay from "./ForecastDay"
import { useState,useEffect } from 'react'

function WeatherPage(){
    //state
    const [currentWeather,setCurrentWeather] = useState(null)
    const [forecastData,setForecastData] = useState(null)
    const [city,setCity] = useState("Hyderabad")
    const [error,setError] = useState(null)
    const [isLoading,setIsLoading] = useState(false)

    //API key
    const apiKey = '5762113c33e8212dbf65297619fce067'
    
        //handle search by city
        const handleSearch=(newCity)=>{
            if(newCity !== null){
                //update city
                setCity(newCity)
                //reset state
                setCurrentWeather(null)
                setForecastData(null)
                setError(null)
            }
        }


    //fetch data fby city from 2 APIs
    const fetchData = async()=>{
        setIsLoading(true)
        setError(null)
        try{
            //fetch current weather info 
            const currentRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            //fetch forecast data
            const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)

            //check res
            if(!currentRes.ok || !forecastRes.ok){
                throw new Error("City not found")
            }

            //extract res
            const currentData=await currentRes.json()
            const forecastList = await forecastRes.json()

            //console.log("Current weather :",currentData)
            //console.log("Forecast data :",forecastList)

            //update state
            setCurrentWeather(currentData)
            setForecastData(forecastList)

        }catch(err){
            setError("Failed to fetch data")
            setCurrentWeather(null)
            setForecastData(null)
        }finally{
            setIsLoading(false)
        }
    };

    //fetch data when app lunches
    useEffect(()=>{
        fetchData()
    },[city])

    return(
        <div className='container'>
            <SearchBar onSearch={handleSearch} isLoading={isLoading}/>

            {/* error */}
            {
                error!==null && <div className="bg-danger text-white fs-2 p-4">
                    {error}
                </div>
            }

            {/* pass currentData as prop only if it is ot null */}
            {currentWeather &&  <CurrentWeatherCard data={currentWeather} city={city}/>}
            
            {forecastData?.list && (
                <div className="forecast-section">
                <h3>📅 5 Day Forecast</h3>

                <div className="forecast-row">
                {forecastData.list.slice(0, 10).map((forecastObj, index) => (
                <ForecastDay data={forecastObj} key={index} />
            ))}
    </div>
  </div>
)}
        </div>
    );
}

export default WeatherPage