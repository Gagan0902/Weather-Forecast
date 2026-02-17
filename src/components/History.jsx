import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { fetchHistory } from '../api/weather';

const History = ({ lat, lon, units }) => {
    const [date, setDate] = useState('');
    const [historyData, setHistoryData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleDateChange = async (e) => {
        const selectedDate = e.target.value;
        setDate(selectedDate);
        if (!lat || !lon) return;

        setLoading(true);
        setError('');
        setHistoryData(null);

        try {
            // Convert date to unix timestamp (midday)
            const timestamp = Math.floor(new Date(selectedDate).getTime() / 1000) + 43200;
            const data = await fetchHistory(lat, lon, timestamp, units);
            setHistoryData(data);
        } catch (err) {
            setError('Could not fetch history. Your API key might not support this feature (One Call 3.0 required).');
        } finally {
            setLoading(false);
        }
    };

    const unitSymbol = units === 'metric' ? '°C' : '°F';

    return (
        <div className="glass-card" style={{ marginTop: '20px' }}>
            <h3>Weather History</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '10px' }}>Select a date to see past weather (requires paid API key).</p>

            <input
                type="date"
                value={date}
                onChange={handleDateChange}
                className="glass-input"
                style={{ color: 'white-space', marginBottom: '15px', colorScheme: 'dark' }}
            />

            {loading && <div className="loading-spinner"></div>}

            {error && <div style={{ color: '#ff6b6b', marginTop: '10px', background: 'rgba(255,0,0,0.1)', padding: '10px', borderRadius: '10px' }}>{error}</div>}

            {historyData && historyData.data && historyData.data[0] && (
                <div className="glass-card" style={{ marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
                    <div className="flex-col flex-center">
                        <img
                            src={`https://openweathermap.org/img/wn/${historyData.data[0].weather[0].icon}@2x.png`}
                            alt={historyData.data[0].weather[0].description}
                        />
                        <span style={{ textTransform: 'capitalize' }}>{historyData.data[0].weather[0].description}</span>
                    </div>

                    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                        {Math.round(historyData.data[0].temp)}{unitSymbol}
                    </div>

                    <div className="flex-col">
                        <span>Humidity: {historyData.data[0].humidity}%</span>
                        <span>Wind: {historyData.data[0].wind_speed} {units === 'metric' ? 'm/s' : 'mph'}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

History.propTypes = {
    lat: PropTypes.number,
    lon: PropTypes.number,
    units: PropTypes.string.isRequired,
};

export default History;
