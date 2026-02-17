import axios from 'axios';

// Open-Meteo does not require an API key
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';
const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive';

const wmoToIcon = (code) => {
  const mapping = {
    0: { icon: '01d', desc: 'Clear sky' },
    1: { icon: '02d', desc: 'Mainly clear' },
    2: { icon: '03d', desc: 'Partly cloudy' },
    3: { icon: '04d', desc: 'Overcast' },
    45: { icon: '50d', desc: 'Fog' },
    48: { icon: '50d', desc: 'Depositing rime fog' },
    51: { icon: '09d', desc: 'Light drizzle' },
    53: { icon: '09d', desc: 'Moderate drizzle' },
    55: { icon: '09d', desc: 'Dense drizzle' },
    61: { icon: '10d', desc: 'Slight rain' },
    63: { icon: '10d', desc: 'Moderate rain' },
    65: { icon: '10d', desc: 'Heavy rain' },
    71: { icon: '13d', desc: 'Slight snow fall' },
    73: { icon: '13d', desc: 'Moderate snow fall' },
    75: { icon: '13d', desc: 'Heavy snow fall' },
    80: { icon: '09d', desc: 'Slight rain showers' },
    81: { icon: '09d', desc: 'Moderate rain showers' },
    82: { icon: '09d', desc: 'Violent rain showers' },
    95: { icon: '11d', desc: 'Thunderstorm' },
    96: { icon: '11d', desc: 'Thunderstorm with slight hail' },
    99: { icon: '11d', desc: 'Thunderstorm with heavy hail' },
  };
  return mapping[code] || { icon: '03d', desc: 'Unknown' };
};

const getCoordinates = async (city) => {
  try {
    const response = await axios.get(GEOCODING_URL, {
      params: { name: city, count: 1, language: 'en', format: 'json' }
    });
    if (!response.data.results || response.data.results.length === 0) {
      throw new Error('City not found');
    }
    return response.data.results[0];
  } catch (error) {
    throw error;
  }
};

export const fetchCurrentWeather = async (city, units = 'metric') => {
  try {
    const { latitude, longitude, name, country } = await getCoordinates(city);

    const response = await axios.get(WEATHER_URL, {
      params: {
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m',
        daily: 'sunrise,sunset,temperature_2m_max,temperature_2m_min',
        timezone: 'auto',
        temperature_unit: units === 'imperial' ? 'fahrenheit' : 'celsius',
        wind_speed_unit: units === 'imperial' ? 'mph' : 'ms',
      }
    });

    const current = response.data.current;
    const daily = response.data.daily;
    const weatherInfo = wmoToIcon(current.weather_code);

    // Map to OWM format expected by components
    return {
      name,
      sys: {
        country,
        sunrise: new Date(daily.sunrise[0]).getTime() / 1000,
        sunset: new Date(daily.sunset[0]).getTime() / 1000
      },
      main: {
        temp: current.temperature_2m,
        feels_like: current.apparent_temperature,
        temp_min: daily.temperature_2m_min[0],
        temp_max: daily.temperature_2m_max[0],
        humidity: current.relative_humidity_2m,
        pressure: current.pressure_msl
      },
      weather: [{
        description: weatherInfo.desc,
        icon: weatherInfo.icon
      }],
      wind: {
        speed: current.wind_speed_10m
      },
      visibility: 10000, // Open-Meteo visibility is separate, mocking for now or fetching extra
      coord: { lat: latitude, lon: longitude }
    };

  } catch (error) {
    console.error("Open-Meteo Error:", error);
    throw error;
  }
};

export const fetchForecast = async (city, units = 'metric') => {
  try {
    const { latitude, longitude } = await getCoordinates(city);

    const response = await axios.get(WEATHER_URL, {
      params: {
        latitude,
        longitude,
        hourly: 'temperature_2m,weather_code',
        timezone: 'auto',
        temperature_unit: units === 'imperial' ? 'fahrenheit' : 'celsius',
      }
    });

    const hourly = response.data.hourly;
    const list = [];

    // Convert hourly arrays to list of objects
    // Taking every 3rd hour to simulate 3-hour forecast like OWM (approx)
    for (let i = 0; i < hourly.time.length; i += 3) {
      const weatherInfo = wmoToIcon(hourly.weather_code[i]);
      list.push({
        dt: new Date(hourly.time[i]).getTime() / 1000,
        dt_txt: hourly.time[i].replace('T', ' ') + ':00', // "2023-10-10 12:00:00"
        main: {
          temp: hourly.temperature_2m[i]
        },
        weather: [{
          icon: weatherInfo.icon,
          description: weatherInfo.desc
        }]
      });
    }

    return { list };

  } catch (error) {
    throw error;
  }
};

export const fetchHistory = async (lat, lon, date, units = 'metric') => {
  // Open-Meteo Archive API
  // Date expected as YYYY-MM-DD
  try {
    const dateObj = new Date(date * 1000);
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    const dateString = `${yyyy}-${mm}-${dd}`;

    const response = await axios.get(ARCHIVE_URL, {
      params: {
        latitude: lat,
        longitude: lon,
        start_date: dateString,
        end_date: dateString,
        daily: 'temperature_2m_mean,weather_code,wind_speed_10m_max',
        timezone: 'auto',
        temperature_unit: units === 'imperial' ? 'fahrenheit' : 'celsius',
        wind_speed_unit: units === 'imperial' ? 'mph' : 'ms',
      }
    });

    const daily = response.data.daily;
    if (!daily || !daily.time || daily.time.length === 0) return { data: [] };

    const weatherInfo = wmoToIcon(daily.weather_code[0]);

    // Map to OWM History format
    return {
      data: [{
        temp: daily.temperature_2m_mean[0],
        humidity: 50, // Not typically in daily archive overview without hourly aggregation
        wind_speed: daily.wind_speed_10m_max[0],
        weather: [{
          icon: weatherInfo.icon,
          description: weatherInfo.desc
        }]
      }]
    };

  } catch (error) {
    console.warn("History API call failed", error);
    throw error;
  }
}

export const fetchAirQuality = async (lat, lon) => {
  const AQI_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';
  try {
    const response = await axios.get(AQI_URL, {
      params: {
        latitude: lat,
        longitude: lon,
        current: 'us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone',
      }
    });
    return response.data.current;
  } catch (error) {
    console.error("Air Quality API error:", error);
    return null;
  }
};
