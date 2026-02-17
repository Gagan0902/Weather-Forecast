import React from 'react';
import PropTypes from 'prop-types';
import { Wind, Droplets, Eye, Gauge, Sunrise, Sunset } from 'lucide-react';

const DetailCard = ({ icon: Icon, label, value }) => (
    <div className="glass-card flex-col flex-center" style={{ padding: '15px', gap: '5px' }}>
        <Icon size={24} style={{ opacity: 0.8 }} />
        <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>{label}</span>
        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{value}</span>
    </div>
);

const WeatherDetails = ({ data, units }) => {
    if (!data) return null;

    const { main, wind, visibility, sys } = data;
    const speedUnit = units === 'metric' ? 'm/s' : 'mph';

    const formatTime = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '15px', marginTop: '20px' }}>
            <DetailCard icon={Droplets} label="Humidity" value={`${main.humidity}%`} />
            <DetailCard icon={Wind} label="Wind Speed" value={`${Math.round(wind.speed)} ${speedUnit}`} />
            <DetailCard icon={Gauge} label="Pressure" value={`${main.pressure} hPa`} />
            <DetailCard icon={Eye} label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} />
            <DetailCard icon={Sunrise} label="Sunrise" value={formatTime(sys.sunrise)} />
            <DetailCard icon={Sunset} label="Sunset" value={formatTime(sys.sunset)} />
        </div>
    );
};

WeatherDetails.propTypes = {
    data: PropTypes.object,
    units: PropTypes.string
};

export default WeatherDetails;
