import { useSensorData } from "../hooks/useSensorData.jsx";
import { useWeatherData } from "../hooks/useWeatherData.jsx";
import {Card} from "./Card.jsx";
import "./Sensor.css"

function Sensor() {
    const { humidity, temperature } = useSensorData();
    const { weather } = useWeatherData();

    return (
        <div className="card-container">
            <Card title="Sensor living" temp={temperature} humidity={humidity}/>
            {weather && (
                <Card
                    title="Météo Jumet"
                    temp={weather.temp}
                    humidity={weather.humidity}
                    lastUpdate={weather.time}
                />
            )}
        </div>
    );
}

export default Sensor;