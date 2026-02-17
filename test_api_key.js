import axios from 'axios';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Manually load .env file since we are running with node, not vite
const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
    const envConfig = dotenv.parse(fs.readFileSync(envPath));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

const API_KEY = process.env.VITE_WEATHER_API_KEY;

if (!API_KEY || API_KEY === 'PASTE_YOUR_API_KEY_HERE') {
    console.error('❌ Error: API Key not set or is still the placeholder.');
    console.log('Please check your .env file.');
    process.exit(1);
}

const city = 'London';
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;

console.log(`Testing API with key: ${API_KEY.substring(0, 4)}... (hidden)`);
console.log(`URL: ${url.replace(API_KEY, 'HIDDEN_KEY')}`);

try {
    const response = await axios.get(url);
    console.log('✅ Success! API Response received.');
    console.log(`City: ${response.data.name}, Temp: ${response.data.main.temp}`);
} catch (error) {
    console.error('❌ API Call Failed:');
    if (error.response) {
        console.error(`Status: ${error.response.status}`);
        console.error(`Data:`, error.response.data);
    } else {
        console.error(error.message);
    }
}
