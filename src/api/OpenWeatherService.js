const GEO_API_URL = 'https://wft-geo-db.p.rapidapi.com/v1/geo';

const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';
const WEATHER_API_KEY = 'aa2caaba300fbb881034a5759577fe9b';

const GEO_API_OPTIONS = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': '4f0dcce84bmshac9e329bd55fd14p17ec6fjsnff18c2e61917',
    'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com',
  },
};

export async function fetchWeatherData(lat, lon) {
  try {
    let [weatherPromise, forecastPromise] = await Promise.all([
      fetch(
        `${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
      ),
      fetch(
        `${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
      ),
    ]);

    // Check if responses are OK
    if (!weatherPromise.ok) {
      throw new Error(`Weather API error: ${weatherPromise.status} ${weatherPromise.statusText}`);
    }
    
    if (!forecastPromise.ok) {
      throw new Error(`Forecast API error: ${forecastPromise.status} ${forecastPromise.statusText}`);
    }

    const weatherResponse = await weatherPromise.json();
    const forecastResponse = await forecastPromise.json();
    
    // Validate the responses
    if (weatherResponse.cod !== 200) {
      throw new Error(`Weather API returned error: ${weatherResponse.message || 'Unknown error'}`);
    }
    
    if (forecastResponse.cod !== '200') {
      throw new Error(`Forecast API returned error: ${forecastResponse.message || 'Unknown error'}`);
    }

    return [weatherResponse, forecastResponse];
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error; // Re-throw to be handled by the caller
  }
}

export async function fetchCities(input) {
  try {
    if (!input || input.trim().length < 2) {
      return { data: [] };
    }

    const response = await fetch(
      `${GEO_API_URL}/cities?minPopulation=10000&namePrefix=${input}`,
      GEO_API_OPTIONS
    );

    if (!response.ok) {
      throw new Error(`Geo API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Validate the response structure
    if (!data || !Array.isArray(data.data)) {
      throw new Error('Invalid response format from Geo API');
    }

    return data;
  } catch (error) {
    console.error('Error fetching cities:', error);
    // Return empty data instead of undefined to prevent crashes
    return { data: [] };
  }
}
