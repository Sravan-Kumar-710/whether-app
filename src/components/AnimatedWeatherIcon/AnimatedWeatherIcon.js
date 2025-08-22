import React from 'react';
import { Box } from '@mui/material';
import { weatherIcon } from '../../utilities/IconsUtils';

const AnimatedWeatherIcon = ({ icon, weatherCondition = 'default', size = 'medium' }) => {
  // Get size dimensions
  const getSize = () => {
    switch (size) {
      case 'small':
        return { width: '40px', height: '40px' };
      case 'medium':
        return { width: '80px', height: '80px' };
      case 'large':
        return { width: '120px', height: '120px' };
      default:
        return { width: '80px', height: '80px' };
    }
  };

  // Get weather-specific animations and effects
  const getAnimationStyles = () => {
    switch (weatherCondition) {
      case 'sunny':
        return {
          animation: 'sunnyPulse 3s ease-in-out infinite',
          filter: 'drop-shadow(0 0 10px rgba(255, 217, 61, 0.6))',
        };
      case 'cloudy':
        return {
          animation: 'cloudyFloat 4s ease-in-out infinite',
          filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))',
        };
      case 'rainy':
        return {
          animation: 'rainyBounce 2s ease-in-out infinite',
          filter: 'drop-shadow(0 0 8px rgba(79, 172, 254, 0.4))',
        };
      case 'stormy':
        return {
          animation: 'stormyShake 1.5s ease-in-out infinite',
          filter: 'drop-shadow(0 0 12px rgba(155, 89, 182, 0.5)) brightness(1.2)',
        };
      case 'night':
        return {
          animation: 'nightGlow 5s ease-in-out infinite',
          filter: 'drop-shadow(0 0 15px rgba(52, 152, 219, 0.5)) brightness(0.9) contrast(1.1)',
        };
      default:
        return {
          animation: 'float 3s ease-in-out infinite',
          filter: 'drop-shadow(0 0 8px rgba(102, 126, 234, 0.4))',
        };
    }
  };

  const animationStyles = getAnimationStyles();
  const sizeStyles = getSize();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...sizeStyles,
        ...animationStyles,
        transition: 'all 0.3s ease',
      }}
    >
      <img
        src={weatherIcon(`${icon}.png`)}
        alt="Weather icon"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />
    </Box>
  );
};

export default AnimatedWeatherIcon;
