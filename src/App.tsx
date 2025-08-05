import styles from "./App.module.css"
import Alert from "./components/Alert/Alert"
import Form from "./components/Form/form"
import Spinner from "./components/Spinner/Spinner"
import WeatherDatail from "./components/WeatherDatail/WeatherDatail"
import useWeather from "./hooks/useWeather"



function App() {

  const {weather, loading, notFound, fetchWeather, hasWeatherData } = useWeather()
  

  return (
    <>
    <h1 className={styles.title}>Buscador de clima</h1>
    <div className={styles.container}>
      <Form fetchWeather={fetchWeather}/>
      {loading && <Spinner />}
      {hasWeatherData && <WeatherDatail weather={weather} />}
      {notFound && <Alert>Ciudad no Encontrada</Alert>}

    </div>
    </>
  )
}

export default App
