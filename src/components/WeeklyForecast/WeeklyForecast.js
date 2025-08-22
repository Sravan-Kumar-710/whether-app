import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Fade } from '@mui/material';
import { getWeekDays } from '../../utilities/DatetimeUtils';
import { weatherIcon } from '../../utilities/IconsUtils';
import WeeklyForecastItem from './WeeklyForecastItem';
import ErrorBox from '../Reusable/ErrorBox';
import UnfedForecastItem from './UnfedForecastItem';
import WeatherChart from '../WeatherChart/WeatherChart';

const WeeklyForecast = ({ data, weatherCondition = 'default' }) => {
  const forecastDays = getWeekDays();

  const noDataProvided =
    !data ||
    Object.keys(data).length === 0 ||
    !data.list ||
    data.list.length === 0;

  let content = (
    <Card sx={{ 
      background: 'var(--card-bg)',
      backdropFilter: 'blur(10px)',
      border: '1px solid var(--border-color)',
      borderRadius: '20px',
      boxShadow: 'var(--shadow)',
      padding: '2rem',
    }}>
      <ErrorBox type="error" />
    </Card>
  );

  if (!noDataProvided) {
    content = (
      <Fade in={true} timeout={800}>
        <Grid container spacing={3}>
          {/* Temperature Chart */}
          <Grid item xs={12}>
            <WeatherChart data={data} weatherCondition={weatherCondition} />
          </Grid>

          {/* Daily Forecast Cards */}
          {data.list.map((item, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card 
                sx={{ 
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '20px',
                  boxShadow: 'var(--shadow)',
                  transition: 'all 0.3s ease',
                  height: '100%',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 'var(--shadow), var(--glow)',
                  },
                }}
              >
                <CardContent sx={{ padding: { xs: '1rem', sm: '1.5rem' } }}>
                  {/* Day and Weather Icon */}
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                  }}>
                    <Typography
                      variant="h6"
                      sx={{
                        color: 'var(--text-primary)',
                        fontWeight: 600,
                        fontSize: { xs: '0.9rem', sm: '1rem' },
                      }}
                    >
                      {forecastDays[idx]}
                    </Typography>
                    <Box
                      sx={{
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src={weatherIcon(`${item.icon}.png`)}
                        alt={item.description}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.2))',
                        }}
                      />
                    </Box>
                  </Box>

                  {/* Weather Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'var(--text-secondary)',
                      textTransform: 'capitalize',
                      marginBottom: '1rem',
                      fontSize: { xs: '0.8rem', sm: '0.9rem' },
                    }}
                  >
                    {item.description}
                  </Typography>

                  {/* Weather Metrics Grid */}
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <WeeklyForecastItem
                        type="temperature"
                        value={Math.round(item.temp) + '°C'}
                        color={weatherCondition}
                        compact
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <WeeklyForecastItem
                        type="humidity"
                        value={item.humidity + '%'}
                        color={weatherCondition}
                        compact
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <WeeklyForecastItem
                        type="wind"
                        value={item.wind + ' m/s'}
                        color={weatherCondition}
                        compact
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <WeeklyForecastItem
                        type="clouds"
                        value={item.clouds + '%'}
                        color={weatherCondition}
                        compact
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}

          {/* Placeholder for missing days */}
          {data.list.length < 7 && (
            <Grid item xs={12} sm={6} md={4}>
              <Card 
                sx={{ 
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '20px',
                  boxShadow: 'var(--shadow)',
                  height: '100%',
                  opacity: 0.6,
                }}
              >
                <CardContent sx={{ 
                  padding: { xs: '1rem', sm: '1.5rem' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                }}>
                  <UnfedForecastItem
                    day={forecastDays[data.list.length]}
                    value="NaN"
                    src={weatherIcon('unknown.png')}
                  />
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      </Fade>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{
          color: 'var(--text-primary)',
          fontWeight: 700,
          marginBottom: '2rem',
          textAlign: 'center',
          background: 'linear-gradient(45deg, var(--text-primary), var(--text-secondary))',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        7-Day Forecast
      </Typography>
      {content}
    </Box>
  );
};

export default WeeklyForecast;
