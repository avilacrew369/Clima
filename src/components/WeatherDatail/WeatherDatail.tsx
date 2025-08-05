import type { Weather } from "../../hooks/useWeather"
import { formatTemperature } from "../../utils"
import styles from './WeatherDatail.module.css'

type WeatherDatailProps = {
    weather: Weather
}
export default function WeatherDatail({weather} : WeatherDatailProps) {
  return (
    <div className={styles.container}>
        <h2>Clima de: {weather.name}</h2>
        <p className={styles.current}>{ formatTemperature(weather.main.temp)}&deg;C</p>
        <div className={styles.temperatures}>
            <p>Min: <span>{ formatTemperature(weather.main.temp_min)}&deg;C</span></p>
            <p>MAX:<span>{ formatTemperature(weather.main.temp_max)}&deg;C</span></p>
        </div>


    </div>
  )
}
