import React from 'react';
import PropTypes from 'prop-types';

const Forecast = ({ data, units }) => {
    if (!data || !data.list) return null;

    // Filter to get one entry per day (e.g., around 12:00:00)
    // The API returns data every 3 hours. 
    const dailyForecast = data.list.filter((item) => item.dt_txt.includes('12:00:00'));

    const unitSymbol = units === 'metric' ? '°C' : '°F';

    return (
        <div className="glass-card" style={{ marginTop: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>5-Day Forecast</h3>
            <div style={{ display: 'flex', overflowX: 'auto', gap: '15px', paddingBottom: '10px' }}>
                {dailyForecast.map((item) => (
                    <div key={item.dt} className="glass-card" style={{ minWidth: '120px', padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.9rem', marginBottom: '5px' }}>
                            {new Date(item.dt * 1000).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                        </span>
                        <img
                            src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                            alt={item.weather[0].description}
                            style={{ width: '50px', height: '50px' }}
                        />
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
                            {Math.round(item.main.temp)}{unitSymbol}
                        </span>
                        <span style={{ fontSize: '0.8rem', textTransform: 'capitalize', textAlign: 'center' }}>
                            {item.weather[0].description}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

Forecast.propTypes = {
    data: PropTypes.object,
    units: PropTypes.string,
};

export default Forecast;
