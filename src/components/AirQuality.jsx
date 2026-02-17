import React from 'react';
import PropTypes from 'prop-types';
import { Wind, Activity } from 'lucide-react';

const AirQuality = ({ data }) => {
    if (!data) return null;

    const { us_aqi, pm10, pm2_5, nitrogen_dioxide, ozone, sulphur_dioxide, carbon_monoxide } = data;

    const getAQIStatus = (aqi) => {
        if (aqi <= 50) return { label: 'Good', color: '#00e400' };
        if (aqi <= 100) return { label: 'Moderate', color: '#ffff00', textColor: '#000' };
        if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: '#ff7e00' };
        if (aqi <= 200) return { label: 'Unhealthy', color: '#ff0000' };
        if (aqi <= 300) return { label: 'Very Unhealthy', color: '#8f3f97' };
        return { label: 'Hazardous', color: '#7e0023' };
    };

    const status = getAQIStatus(us_aqi);

    const PollutantCard = ({ label, value, unit = 'μg/m³' }) => (
        <div className="glass-card flex-col flex-center" style={{ padding: '10px', gap: '5px', minWidth: '80px', background: 'rgba(255,255,255,0.05)' }}>
            <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{label}</span>
            <span style={{ fontWeight: 'bold' }}>{value}</span>
            <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>{unit}</span>
        </div>
    );

    return (
        <div className="glass-card flex-col" style={{ marginTop: '20px', alignItems: 'center' }}>
            <div className="flex-center" style={{ gap: '10px', marginBottom: '20px' }}>
                <Activity size={24} />
                <h3 style={{ margin: 0 }}>Air Quality Index (US)</h3>
            </div>

            <div
                style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    border: `5px solid ${status.color}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(0,0,0,0.2)',
                    boxShadow: `0 0 20px ${status.color}40`,
                    marginBottom: '20px'
                }}
            >
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{us_aqi}</span>
                <span style={{ fontSize: '0.8rem', textAlign: 'center', padding: '0 5px' }}>{status.label}</span>
            </div>

            <div style={{ width: '100%', marginBottom: '15px' }}>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                        width: `${Math.min((us_aqi / 300) * 100, 100)}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, #00e400, #ffff00, #ff7e00, #ff0000, #8f3f97, #7e0023)`,
                        transition: 'width 1s ease'
                    }} />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '10px', width: '100%' }}>
                <PollutantCard label="PM2.5" value={pm2_5} />
                <PollutantCard label="PM10" value={pm10} />
                <PollutantCard label="NO₂" value={nitrogen_dioxide} />
                <PollutantCard label="O₃" value={ozone} />
                <PollutantCard label="SO₂" value={sulphur_dioxide} />
                <PollutantCard label="CO" value={carbon_monoxide} />
            </div>
        </div>
    );
};

AirQuality.propTypes = {
    data: PropTypes.object
};

export default AirQuality;
