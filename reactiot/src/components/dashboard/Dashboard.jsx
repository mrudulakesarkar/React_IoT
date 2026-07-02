import React from 'react';
import { useState, useEffect } from 'react';
import { database } from "../../firebase";
import { ref, onValue } from "firebase/database";
import "./dashboard.css";

const Dashboard = () => {
    const [SensorData, setSensorData] = useState(
        {
            Temperature: 0,
            Humidity: 0,
            Gas: 0,
        });

    useEffect(() => {
        const sensorRef = ref(database, "SensorData");

        onValue(sensorRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                setSensorData(data);
            }
        });
    }, []);

    return (
        <>
            <div className='dashboard'>
                <h1>smart industry</h1>

                <div className='card-container'>

                    <div className='temp'>
                        <h2>Temperature</h2>
                        <p>{SensorData.Temperature} C</p>
                    </div>

                    <div className='humidity'>
                        <h2>Humidity</h2>
                        <p>{SensorData.Humidity} %</p>
                    </div>

                    <div className=' gas'>
                        <h2>Gas</h2>
                        <p>{SensorData.Gas} </p>
                    </div>

                </div>

            </div>
        </>
    )
}

export default Dashboard
