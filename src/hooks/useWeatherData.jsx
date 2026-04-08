import { useEffect, useState } from "react";

export function useWeatherData() {
    const [weather, setWeather] = useState(null);
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const REFRESH_INTERVAL = 60000;

    useEffect(() => {
        const fetchWeather = async () => {
            console.log("FETCH CALLED", new Date().toLocaleTimeString());

            try {
                const res = await
                    fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=Jumet,BE`);
                const data = await res.json();

                if (!data.current) {
                    console.error("API ERROR:", data);
                    return;
                }

                console.log("FRONT:", data);
                console.log("ENV HOOK:", import.meta.env);

                setWeather({
                    temp: data.current.temp_c,
                    humidity: data.current.humidity,
                    time: data.current.last_updated,
                    updatedAt: Date.now(),
                });
            } catch (error) {
                console.error("Erreur API météo", error)
            }
        };

        fetchWeather();

        const interval = setInterval(fetchWeather, REFRESH_INTERVAL)

        return () => clearInterval(interval);
    }, [API_KEY]);

    return { weather };
}