import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  Fade,
  Slide,
  Zoom 
} from '@mui/material';
import Search from './components/Search/Search';
import WeeklyForecast from './components/WeeklyForecast/WeeklyForecast';
import TodayWeather from './components/TodayWeather/TodayWeather';
import WeatherBackground from './components/WeatherBackground/WeatherBackground';
import { fetchWeatherData } from './api/OpenWeatherService';
import { transformDateFormat } from './utilities/DatetimeUtils';
import UTCDatetime from './components/Reusable/UTCDatetime';
import LoadingBox from './components/Reusable/LoadingBox';
import ErrorBox from './components/Reusable/ErrorBox';
import { ALL_DESCRIPTIONS } from './utilities/DateConstants';
import {
  getTodayForecastWeather,
  getWeekForecastWeather,
} from './utilities/DataUtils';

function App() {
  const [todayWeather, setTodayWeather] = useState(null);
  const [todayForecast, setTodayForecast] = useState([]);
  const [weekForecast, setWeekForecast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [weatherCondition, setWeatherCondition] = useState('default');

  useEffect(() => {
    // Update body class based on weather condition for dynamic backgrounds
    const body = document.body;
    body.className = ''; // Clear previous classes
    body.classList.add(weatherCondition);
  }, [weatherCondition]);

  const determineWeatherCondition = (weatherData) => {
    if (!weatherData || !weatherData.weather || !weatherData.weather[0]) {
      return 'default';
    }

    const icon = weatherData.weather[0].icon;
    const main = weatherData.weather[0].main.toLowerCase();
    
    // Determine weather condition based on icon and main description
    if (main.includes('clear')) {
      return icon.includes('n') ? 'night' : 'sunny';
    } else if (main.includes('cloud')) {
      return 'cloudy';
    } else if (main.includes('rain') || main.includes('drizzle')) {
      return 'rainy';
    } else if (main.includes('thunderstorm')) {
      return 'stormy';
    } else if (main.includes('snow') || main.includes('sleet')) {
      return 'cloudy'; // Use cloudy gradient for snow
    } else {
      return 'default';
    }
  };

  const searchChangeHandler = async (enteredData) => {
    // Reset error state when starting a new search
    setError(false);
    
    if (!enteredData || !enteredData.value) {
      setError(true);
      return;
    }

    const [latitude, longitude] = enteredData.value.split(' ');

    setIsLoading(true);

    const currentDate = transformDateFormat();
    const date = new Date();
    let dt_now = Math.floor(date.getTime() / 1000);

    try {
      const [todayWeatherResponse, weekForecastResponse] =
        await fetchWeatherData(latitude, longitude);
      
      // Check if weather data is valid
      if (!todayWeatherResponse || !weekForecastResponse || todayWeatherResponse.cod !== 200) {
        throw new Error('Invalid weather data received');
      }

      const all_today_forecasts_list = getTodayForecastWeather(
        weekForecastResponse,
        currentDate,
        dt_now
      );

      const all_week_forecasts_list = getWeekForecastWeather(
        weekForecastResponse,
        ALL_DESCRIPTIONS
      );

      setTodayForecast([...all_today_forecasts_list]);
      setTodayWeather({ city: enteredData.label, ...todayWeatherResponse });
      setWeekForecast({
        city: enteredData.label,
        list: all_week_forecasts_list,
      });

      // Set weather condition for dynamic background
      setWeatherCondition(determineWeatherCondition(todayWeatherResponse));
    } catch (error) {
      console.error('Search error:', error);
      setError(true);
      setWeatherCondition('default');
    }

    setIsLoading(false);
  };

  let appContent = (
    <Fade in={true} timeout={1000}>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        sx={{
          width: '100%',
          minHeight: '500px',
          textAlign: 'center',
        }}
      >
        <Zoom in={true} timeout={800}>
          <Box
            component="img"
            src="/logo512.png"
            alt="Weather App Logo"
            sx={{
              width: { xs: '80px', sm: '100px', md: '120px' },
              height: 'auto',
              marginBottom: '2rem',
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
            }}
          />
        </Zoom>
        <Slide in={true} direction="up" timeout={600}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              background: 'linear-gradient(45deg, #fff, #e0e0e0)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            Weather Forecast
          </Typography>
        </Slide>
        <Slide in={true} direction="up" timeout={800}>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
              color: 'var(--text-secondary)',
              maxWidth: '400px',
              lineHeight: 1.6,
              marginBottom: '2rem',
            }}
          >
            Explore current weather data and 6-day forecast for cities worldwide. 
            Get detailed insights with beautiful visualizations.
          </Typography>
        </Slide>
      </Box>
    </Fade>
  );

  if (todayWeather && todayForecast && weekForecast) {
    appContent = (
      <Fade in={true} timeout={500}>
        <React.Fragment>
          <Grid item xs={12} lg={7}>
            <TodayWeather 
              data={todayWeather} 
              forecastList={todayForecast} 
              weatherCondition={weatherCondition}
            />
          </Grid>
          <Grid item xs={12} lg={5}>
            <WeeklyForecast data={weekForecast} weatherCondition={weatherCondition} />
          </Grid>
        </React.Fragment>
      </Fade>
    );
  }

  if (error) {
    appContent = (
      <Fade in={true} timeout={500}>
        <ErrorBox
          margin="3rem auto"
          flex="inherit"
          errorMessage="Failed to fetch weather data. Please try again or check your internet connection."
        />
      </Fade>
    );
  }

  if (isLoading) {
    appContent = (
      <Fade in={true} timeout={500}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            minHeight: '500px',
          }}
        >
          <LoadingBox value="1">
            <Typography
              variant="h6"
              sx={{
                color: 'var(--text-secondary)',
                fontFamily: 'Inter',
              }}
            >
              Loading weather data...
            </Typography>
          </LoadingBox>
        </Box>
      </Fade>
    );
  }

  return (
    <Box sx={{ position: 'relative' }}>
      {/* Weather Background */}
      <WeatherBackground weatherCondition={weatherCondition} />
      
      <Container
        maxWidth={false}
        sx={{
          maxWidth: { xs: '95%', sm: '90%', md: '1200px' },
          width: '100%',
          minHeight: '100vh',
          margin: '0 auto',
          padding: { xs: '1rem 0', sm: '2rem 0' },
          position: 'relative',
          zIndex: 1,
        }}
      >
      {/* Header Section */}
      <Box
        sx={{
          marginBottom: { xs: '2rem', sm: '3rem' },
          padding: { xs: '1rem', sm: '1.5rem' },
          background: 'var(--card-bg)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow)',
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
          sx={{
            width: '100%',
          }}
        >
          <Box
            component="img"
            src="/logo512.png"
            alt="Weather App Logo"
            sx={{
              height: { xs: '32px', sm: '40px', md: '48px' },
              width: 'auto',
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.2))',
            }}
          />

          <UTCDatetime />
        </Box>
        
        {/* Search Component */}
        <Box sx={{ marginTop: '1.5rem' }}>
          <Search onSearchChange={searchChangeHandler} />
        </Box>
      </Box>

      {/* Main Content */}
      <Grid 
        container 
        spacing={3}
        sx={{
          marginBottom: '2rem',
        }}
      >
        {appContent}
      </Grid>

      {/* Footer */}
      <Box
        sx={{
          textAlign: 'center',
          padding: '2rem 0',
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
        }}
      >
        <Typography variant="body2">
          Powered by OpenWeather API • Built with React & Material-UI
        </Typography>
      </Box>
    </Container>
    </Box>
  );
}

export default App;
