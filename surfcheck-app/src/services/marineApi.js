// Open-Meteo Marine API service
const MARINE_API_URL = 'https://marine-api.open-meteo.com/v1/marine';

/**
 * Fetch surf conditions for a specific location
 * @param {number} latitude - Location latitude
 * @param {number} longitude - Location longitude
 * @returns {Promise} Marine weather data
 */
export const fetchSurfConditions = async (latitude, longitude) => {
  try {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      hourly: [
        'wave_height',
        'wave_direction',
        'wave_period',
        'wind_wave_height',
        'wind_wave_direction',
        'wind_wave_period',
        'swell_wave_height',
        'swell_wave_direction',
        'swell_wave_period',
      ].join(','),
      daily: 'wave_height_max,wave_direction_dominant,wave_period_max',
      current_weather: true,
      timezone: 'America/Sao_Paulo',
    });

    const response = await fetch(`${MARINE_API_URL}?${params}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return parseMarineData(data);
  } catch (error) {
    console.error('Error fetching surf conditions:', error);
    throw error;
  }
};

/**
 * Parse marine API data into a more usable format
 */
const parseMarineData = (data) => {
  const now = new Date();
  const currentHourIndex = data.hourly.time.findIndex(time => {
    const timeDate = new Date(time);
    return timeDate >= now;
  });

  const current = {
    waveHeight: data.hourly.wave_height[currentHourIndex],
    waveDirection: data.hourly.wave_direction[currentHourIndex],
    wavePeriod: data.hourly.wave_period[currentHourIndex],
    swellHeight: data.hourly.swell_wave_height[currentHourIndex],
    swellDirection: data.hourly.swell_wave_direction[currentHourIndex],
    swellPeriod: data.hourly.swell_wave_period[currentHourIndex],
    windWaveHeight: data.hourly.wind_wave_height[currentHourIndex],
    timestamp: data.hourly.time[currentHourIndex],
  };

  return {
    current,
    hourly: data.hourly,
    daily: data.daily,
    latitude: data.latitude,
    longitude: data.longitude,
  };
};

/**
 * Fetch weather data (wind, temperature) from Open-Meteo Weather API
 */
export const fetchWeatherData = async (latitude, longitude) => {
  try {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current: 'temperature_2m,wind_speed_10m,wind_direction_10m',
      hourly: 'temperature_2m,wind_speed_10m,wind_direction_10m',
      timezone: 'America/Sao_Paulo',
    });

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);

    if (!response.ok) {
      throw new Error(`Weather API Error: ${response.status}`);
    }

    const data = await response.json();
    return {
      temperature: data.current.temperature_2m,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

/**
 * Get direction label from degrees
 */
export const getDirectionLabel = (degrees) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

/**
 * Calculate surf quality score (0-100)
 */
export const calculateSurfScore = (conditions, userLevel) => {
  let score = 50; // Base score

  const { waveHeight, wavePeriod, windSpeed } = conditions;

  // Wave height scoring based on user level
  const idealWaveHeight = {
    beginner: 0.8,
    intermediate: 1.5,
    advanced: 2.5,
  }[userLevel] || 1.5;

  const heightDiff = Math.abs(waveHeight - idealWaveHeight);
  score -= heightDiff * 15;

  // Period scoring (longer is generally better)
  if (wavePeriod > 10) score += 20;
  else if (wavePeriod > 7) score += 10;
  else if (wavePeriod < 5) score -= 15;

  // Wind speed scoring (less is better for clean waves)
  if (windSpeed < 10) score += 20;
  else if (windSpeed < 20) score += 5;
  else if (windSpeed > 30) score -= 20;

  return Math.max(0, Math.min(100, Math.round(score)));
};
