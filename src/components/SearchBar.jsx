import React, { useState } from 'react';
import { Search } from 'lucide-react';
import PropTypes from 'prop-types';

const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city);
            setCity('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="glass-card flex-between" style={{ padding: '10px 20px', marginBottom: '20px' }}>
            <input
                type="text"
                className="glass-input"
                placeholder="Search city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{ border: 'none', background: 'transparent', padding: '10px', boxShadow: 'none' }}
            />
            <button type="submit" className="glass-btn" style={{ borderRadius: '50%', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Search size={20} />
            </button>
        </form>
    );
};

SearchBar.propTypes = {
    onSearch: PropTypes.func.isRequired,
};

export default SearchBar;
