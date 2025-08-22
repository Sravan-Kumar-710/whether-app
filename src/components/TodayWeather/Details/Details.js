import React from 'react';
import { 
  Grid, 
  Box, 
  Typography,
  Fade 
} from '@mui/material';
import { getDayMonthFromDate } from '../../../utilities/DatetimeUtils';
import { weatherIcon } from '../../../utilities/IconsUtils';
import ErrorBox from '../../Reusable/ErrorBox';

const dayMonth = getDayMonthFromDate();

const Details = ({ data, weatherCondition = 'default' }) => {
  const noDataProvided =
    !data || Object.keys(data).length === 0 || data.cod === '404';

  let content = <ErrorBox flex="1" type="error" />;

  if (!noDataProvided) {
    const weatherMain = data.weather[0].main.toLowerCase();
    const weatherIconClass = weatherMain.includes('clear') ? 'sunny' : 
                            weatherMain.includes('cloud') ? 'cloudy' :
                            weatherMain.includes('rain') ? 'rainy' :
                            weatherMain.includes('storm') ? 'stormy' : 'default';

    // Get weather-specific gradient based on condition
    const getWeatherGradient = () => {
      switch (weatherCondition) {
        case 'sunny':
          return 'linear-gradient(45deg, var(--sunny-primary), var(--sunny-secondary))';
        case 'cloudy':
          return 'linear-gradient(45deg, var(--cloudy-primary), var(--cloudy-secondary))';
        case 'rainy':
          return 'linear-gradient(45deg, var(--rainy-primary), var(--rainy-secondary))';
        case 'stormy':
          return 'linear-gradient(45deg, var(--stormy-primary), var(--stormy-secondary))';
        case 'night':
          return 'linear-gradient(45deg, var(--night-primary), var(--night-secondary))';
        default:
          return 'linear-gradient(45deg, var(--default-primary), var(--default-secondary))';
      }
    };

    content = (
      <Fade in={true} timeout={600}>
        <Grid container spacing={3}>
          {/* City and Date */}
          <Grid item xs={12}>
            <Box
              sx={{
                textAlign: 'center',
                marginBottom: '2rem',
              }}
            >
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
                  color: 'var(--text-primary)',
                  marginBottom: '0.5rem',
                  background: getWeatherGradient(),
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                }}
              >
                {data.city}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: 'var(--text-secondary)',
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  fontWeight: 400,
                }}
              >
                Today • {dayMonth}
              </Typography>
            </Box>
          </Grid>

          {/* Temperature and Weather Icon */}
          <Grid item xs={12}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: '1rem', sm: '2rem' },
                marginBottom: '2rem',
              }}
            >
              {/* Weather Icon */}
              <Box
                className={`weather-icon ${weatherIconClass}`}
                sx={{
                  width: { xs: '80px', sm: '100px', md: '120px' },
                  height: { xs: '80px', sm: '100px', md: '120px' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'float 3s ease-in-out infinite',
                  filter: weatherCondition === 'night' ? 'brightness(0.8) contrast(1.2)' : 'none',
                }}
              >
                <img
                  src={weatherIcon(`${data.weather[0].icon}.png`)}
                  alt={data.weather[0].description}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
                  }}
                />
              </Box>

              {/* Temperature */}
              <Box
                sx={{
                  textAlign: 'center',
                }}
              >
                <Typography
                  variant="h1"
                  component="div"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: '3rem', sm: '4rem', md: '5rem' },
                    color: 'var(--text-primary)',
                    lineHeight: 1,
                    marginBottom: '0.5rem',
                    background: getWeatherGradient(),
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                }}
                >
                  {Math.round(data.main.temp)}°
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: 'var(--text-secondary)',
                    fontSize: { xs: '0.9rem', sm: '1.1rem' },
                    fontWeight: 500,
                    textTransform: 'capitalize',
                  }}
                >
                  {data.weather[0].description}
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Additional Weather Info */}
          <Grid item xs={12}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' },
                gap: '1rem',
                padding: '1.5rem',
                background: 'var(--card-bg)',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="body2"
                  sx={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}
                >
                  Feels Like
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: 'var(--text-primary)', fontWeight: 600 }}
                >
                  {Math.round(data.main.feels_like)}°C
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="body2"
                  sx={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}
                >
                  Humidity
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: 'var(--text-primary)', fontWeight: 600 }}
                >
                  {data.main.humidity}%
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="body2"
                  sx={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}
                >
                  Wind
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: 'var(--text-primary)', fontWeight: 600 }}
                >
                  {data.wind.speed} m/s
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="body2"
                  sx={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}
                >
                  Pressure
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: 'var(--text-primary)', fontWeight: 600 }}
                >
                  {data.main.pressure} hPa
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Fade>
    );
  }

  return content;
};

export default Details;
