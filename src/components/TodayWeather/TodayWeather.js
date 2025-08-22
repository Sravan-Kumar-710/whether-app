import React from 'react';
import { 
  Grid, 
  Card, 
  CardContent,
  Fade,
  Zoom 
} from '@mui/material';
import AirConditions from './AirConditions/AirConditions';
import DailyForecast from './Forecast/DailyForecast';
import Details from './Details/Details';

const TodayWeather = ({ data, forecastList, weatherCondition = 'default' }) => {
  return (
    <Fade in={true} timeout={800}>
      <Grid container spacing={3}>
        {/* Main Weather Card */}
        <Grid item xs={12} md={6}>
          <Zoom in={true} timeout={600}>
            <Card 
              sx={{ 
                background: 'var(--card-bg)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--border-color)',
                borderRadius: '20px',
                boxShadow: 'var(--shadow)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 'var(--shadow), var(--glow)',
                },
              }}
            >
              <CardContent sx={{ padding: { xs: '1.5rem', sm: '2rem' } }}>
                <Details data={data} weatherCondition={weatherCondition} />
              </CardContent>
            </Card>
          </Zoom>
        </Grid>

        {/* Air Conditions Card */}
        <Grid item xs={12} md={6}>
          <Zoom in={true} timeout={800}>
            <Card 
              sx={{ 
                background: 'var(--card-bg)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--border-color)',
                borderRadius: '20px',
                boxShadow: 'var(--shadow)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 'var(--shadow), var(--glow)',
                },
              }}
            >
              <CardContent sx={{ padding: { xs: '1.5rem', sm: '2rem' } }}>
                <AirConditions data={data} weatherCondition={weatherCondition} />
              </CardContent>
            </Card>
          </Zoom>
        </Grid>

        {/* Daily Forecast Card - Full Width */}
        <Grid item xs={12}>
          <Zoom in={true} timeout={1000}>
            <Card 
              sx={{ 
                background: 'var(--card-bg)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--border-color)',
                borderRadius: '20px',
                boxShadow: 'var(--shadow)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 'var(--shadow), var(--glow)',
                },
              }}
            >
              <CardContent sx={{ padding: { xs: '1.5rem', sm: '2rem' } }}>
                <DailyForecast data={data} forecastList={forecastList} weatherCondition={weatherCondition} />
              </CardContent>
            </Card>
          </Zoom>
        </Grid>
      </Grid>
    </Fade>
  );
};

export default TodayWeather;
