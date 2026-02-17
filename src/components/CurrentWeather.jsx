import React from 'react';
import PropTypes from 'prop-types';
import { MapPin, ArrowUp, ArrowDown, Wind, Droplets, Thermometer } from 'lucide-react';

const CurrentWeather = ({ data, units }) => {
    if (!data) return null;

    const { name, sys, main, weather, wind } = data;
    const temp = Math.round(main.temp);
    const feelsLike = Math.round(main.feels_like);
    const description = weather[0].description;
    const iconCode = weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    const unitSymbol = units === 'metric' ? '°C' : '°F';

    return (
        <div className="glass-card flex-col" style={{ alignItems: 'center', marginBottom: '20px' }}>
            <div className="flex-center" style={{ gap: '10px', fontSize: '1.2rem', fontWeight: 'bold' }}>
                <MapPin size={20} />
                <span>{name}, {sys.country}</span>
            </div>

            <div className="flex-center">
                <img src={iconUrl} alt={description} style={{ width: '150px', height: '150px' }} />
            </div>

            <div style={{ fontSize: '4rem', fontWeight: 'bold', lineHeight: '1' }}>
                {temp}{unitSymbol}
            </div>

            <div style={{ textTransform: 'capitalize', fontSize: '1.2rem', marginTop: '10px', opacity: 0.9 }}>
                {description}
            </div>

            <div className="flex-between" style={{ width: '100%', marginTop: '30px', padding: '0 20px' }}>
                <div className="flex-col text-center">
                    <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>Feels Like</span>
                    <span style={{ fontWeight: 'bold' }}>{feelsLike}{unitSymbol}</span>
                </div>
                <div className="flex-col text-center">
                    <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>High/Low</span>
                    <span style={{ fontWeight: 'bold' }}>{Math.round(main.temp_max)}°/{Math.round(main.temp_min)}°</span>
                </div>
            </div>
        </div>
    );
};

CurrentWeather.propTypes = {
    data: PropTypes.object,
    units: PropTypes.string.isRequired,
};

export default CurrentWeather;
