import { useEffect, useState } from "react";

export function useSensorData() {
    const [humidity, setHumidity] = useState(0);
    const [temperature, setTemperature] = useState(0);

    useEffect(() => {
        const fetchData = async () => {

            try {
                const res = await
                    fetch(`http://localhost:3000/data?t=${Date.now()}`);
                const data = await res.json();

                console.log("FRONT SENSOR:", data);

                setHumidity(data.humidity);
                setTemperature(data.temperature);
            } catch (error) {
                console.error(error);
            }
        };

        fetchData();

        const interval = setInterval(fetchData, 60000);

        return () => clearInterval(interval);
    }, []);

    return { humidity, temperature };
}
