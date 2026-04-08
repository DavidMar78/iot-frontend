import "./Card.css";
import { IoWaterOutline } from "react-icons/io5";
import { CiTempHigh } from "react-icons/ci";
import { RxUpdate } from "react-icons/rx";

export function Card({title, temp, humidity, lastUpdate}) {
    return (
        <div className="card">
            <div className="title-container">
                <h2>{title}</h2>
            </div>
            <p><CiTempHigh /> {temp} °C</p>
            <p><IoWaterOutline /> {humidity} %</p>
            <p><RxUpdate /> {lastUpdate}</p>
        </div>
    )
}