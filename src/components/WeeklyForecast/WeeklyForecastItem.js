import React from 'react';
import { Box, SvgIcon, Typography } from '@mui/material';
import AirIcon from '@mui/icons-material/Air';
import FilterDramaIcon from '@mui/icons-material/FilterDrama';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import { ReactComponent as HumidityIcon } from '../../assets/humidity.svg';

const WeeklyForecastItem = ({ value, type, color = 'default', compact = false }) => {
  let iconContent;

  // Get weather-specific colors
  const getColorStyles = () => {
    switch (color) {
      case 'sunny':
        return {
          icon: 'var(--sunny-accent)',
          text: 'var(--text-primary)',
          bg: 'rgba(255, 219, 61, 0.1)',
        };
      case 'cloudy':
        return {
          icon: 'var(--cloudy-accent)',
          text: 'var(--text-primary)',
          bg: 'rgba(77, 150, 255, 0.1)',
        };
      case 'rainy':
        return {
          icon: 'var(--rainy-accent)',
          text: 'var(--text-primary)',
          bg: 'rgba(92, 124, 250, 0.1)',
        };
      case 'stormy':
        return {
          icon: 'var(--stormy-accent)',
          text: 'var(--text-primary)',
          bg: 'rgba(155, 89, 182, 0.1)',
        };
      case 'night':
        return {
          icon: 'var(--night-accent)',
          text: 'var(--text-primary)',
          bg: 'rgba(52, 152, 219, 0.1)',
        };
      default:
        return {
          icon: 'var(--default-accent)',
          text: 'var(--text-primary)',
          bg: 'rgba(240, 147, 251, 0.1)',
        };
    }
  };

  const colors = getColorStyles();

  if (type === 'temperature')
    iconContent = (
      <ThermostatIcon
        sx={{ 
          fontSize: compact ? { xs: '14px', sm: '15px' } : { xs: '15px', sm: '16px', md: '18px' },
          color: colors.icon,
        }}
      />
    );
  else if (type === 'wind')
    iconContent = (
      <AirIcon sx={{ 
        fontSize: compact ? { xs: '14px', sm: '15px' } : { xs: '15px', sm: '16px', md: '18px' },
        color: colors.icon,
      }} />
    );
  else if (type === 'clouds')
    iconContent = (
      <FilterDramaIcon
        sx={{ 
          fontSize: compact ? { xs: '14px', sm: '15px' } : { xs: '15px', sm: '16px', md: '18px' },
          color: colors.icon,
        }}
      />
    );
  else if (type === 'humidity')
    iconContent = (
      <SvgIcon
        component={HumidityIcon}
        inheritViewBox
        sx={{
          fontSize: compact ? { xs: '14px', sm: '15px' } : { xs: '15px', sm: '16px', md: '18px' },
          color: colors.icon,
        }}
      />
    );

  if (compact) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '28px',
          gap: { xs: '2px', sm: '3px' },
          width: '100%',
          padding: '0.25rem',
          background: colors.bg,
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        {iconContent}
        <Typography
          variant="caption"
          component="span"
          sx={{
            fontSize: { xs: '10px', sm: '11px' },
            fontWeight: 600,
            color: colors.text,
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1,
          }}
        >
          {value}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '31px',
        gap: { xs: '3px', sm: '4px', md: '6px' },
        width: '100%',
        padding: '0.5rem',
        background: colors.bg,
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        transition: 'all 0.2s ease',
        '&:hover': {
          background: colors.bg.replace('0.1', '0.2'),
          transform: 'translateY(-1px)',
        },
      }}
    >
      {iconContent}
      <Typography
        variant="body2"
        component="span"
        sx={{
          fontSize: { xs: '12px', sm: '13px' },
          fontWeight: 600,
          color: colors.text,
          fontFamily: 'Inter, sans-serif',
          lineHeight: 1,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
};

export default WeeklyForecastItem;
