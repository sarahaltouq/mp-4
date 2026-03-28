"use client";

import { useState } from "react"; //getting react hook

export default function Home() { //main page component home
    const [city, setCity] = useState(""); //city state var and starting empty string
    const [data, setData] = useState<any>(null); //data state var and starting null
    const [error, setError] = useState(""); //error state var and starting empty string

    async function handleSubmit(event: any) { //the user clicking submit is the event
        event.preventDefault();
        setError("");
        setData(null);

        try {
            const response = await fetch("/api/weather?city=" + city);
            const result = await response.json();

            if (!response.ok) {
                setError("Error fetching data");
                return;
            }

            setData(result);
        } catch {
            setError("Something went wrong");
        }
    }

    let today = null;
    if (data && data.days) {
        today = data.days[0];
    }

    let umbrellawords = "";
    let jacketwords = "";
    let sunscreenwords = "";

    if (today) {
        if (today.precipprob >= 40) {
            umbrellawords = "Bring umbrella pleaase";
        } else {
            umbrellawords = "No umbrella needed";
        }

        if (today.tempmax <= 50) {
            jacketwords = "Wear jacket pleaaase";
        } else {
            jacketwords = "No jacket needed";
        }

        if (today.uvindex >= 6) {
            sunscreenwords = "Use sunscreen pleaase";
        } else {
            sunscreenwords = "No sunscreen needed";
        }
    }

    return (
        <div className="container">
            <div className="card">
                <h1>Weather Helper</h1>
                <p>Enter your city</p>

                <form onSubmit={handleSubmit}>
                    <input
                        className="input"
                        type="text"
                        placeholder="City"
                        value={city}
                        onChange={(event: any) => setCity(event.target.value)}
                    />
                    <button className="button" type="submit">
                        Search
                    </button>
                </form>

                {error && <p>{error}</p>}
            </div>

            {today && (
                <div className="card">
                    <h2>{data.resolvedAddress}</h2>
                    <p>{today.conditions}</p>
                    <p>Temp: {today.temp}°F</p>
                    <p>High: {today.tempmax}°F</p>
                    <p>Low: {today.tempmin}°F</p>

                    <div className="advice-container">
                        <div className="advice-box">
                            <p>☔</p>
                            <p>{umbrellawords}</p>
                        </div>

                        <div className="advice-box">
                            <p>🧥</p>
                            <p>{jacketwords}</p>
                        </div>

                        <div className="advice-box">
                            <p>🧴</p>
                            <p>{sunscreenwords}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}