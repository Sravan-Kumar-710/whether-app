import React from 'react';
import { Box } from '@mui/material';

const WeatherBackground = ({ weatherCondition = 'default' }) => {
  // Get weather-specific background elements
  const getBackgroundElements = () => {
    switch (weatherCondition) {
      case 'sunny':
        return (
          <>
            {/* Sun */}
            <Box
              sx={{
                position: 'absolute',
                top: '20%',
                right: '15%',
                width: '80px',
                height: '80px',
                background: 'radial-gradient(circle, #ffd93d 0%, #ff9a3c 70%, transparent 71%)',
                borderRadius: '50%',
                boxShadow: '0 0 60px rgba(255, 217, 61, 0.6), 0 0 100px rgba(255, 217, 61, 0.3)',
                animation: 'pulse 4s ease-in-out infinite',
                zIndex: 1,
              }}
            />
            {/* Sun rays */}
            <Box
              sx={{
                position: 'absolute',
                top: '20%',
                right: '15%',
                width: '120px',
                height: '120px',
                background: 'radial-gradient(circle, transparent 60%, rgba(255, 217, 61, 0.2) 70%, transparent 71%)',
                borderRadius: '50%',
                animation: 'rotate 20s linear infinite',
                zIndex: 0,
              }}
            />
          </>
        );
      
      case 'cloudy':
        return (
          <>
            {/* Cloud 1 */}
            <Box
              sx={{
                position: 'absolute',
                top: '25%',
                left: '20%',
                width: '100px',
                height: '40px',
                background: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '50px',
                boxShadow: '0 0 20px rgba(255, 255, 255, 0.3)',
                animation: 'float 8s ease-in-out infinite',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '-20px',
                  left: '20px',
                  width: '60px',
                  height: '60px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  borderRadius: '50%',
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: '-30px',
                  right: '20px',
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  borderRadius: '50%',
                },
                zIndex: 1,
              }}
            />
            {/* Cloud 2 */}
            <Box
              sx={{
                position: 'absolute',
                top: '15%',
                right: '25%',
                width: '80px',
                height: '35px',
                background: 'rgba(255, 255, 255, 0.6)',
                borderRadius: '40px',
                boxShadow: '0 0 15px rgba(255, 255, 255, 0.2)',
                animation: 'float 12s ease-in-out infinite 2s',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '-15px',
                  left: '15px',
                  width: '50px',
                  height: '50px',
                  background: 'rgba(255, 255, 255, 0.6)',
                  borderRadius: '50%',
                },
                zIndex: 1,
              }}
            />
          </>
        );
      
      case 'rainy':
        return (
          <>
            {/* Rain drops */}
            {[...Array(20)].map((_, i) => (
              <Box
                key={i}
                sx={{
                  position: 'absolute',
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: '2px',
                  height: '20px',
                  background: 'linear-gradient(to bottom, transparent, rgba(79, 172, 254, 0.8), transparent)',
                  animation: `raindrop ${1 + Math.random() * 2}s linear infinite`,
                  animationDelay: `${Math.random() * 2}s`,
                  zIndex: 1,
                }}
              />
            ))}
            {/* Cloud for rain */}
            <Box
              sx={{
                position: 'absolute',
                top: '20%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '120px',
                height: '50px',
                background: 'rgba(100, 100, 150, 0.6)',
                borderRadius: '60px',
                boxShadow: '0 0 30px rgba(100, 100, 150, 0.4)',
                animation: 'float 6s ease-in-out infinite',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '-25px',
                  left: '25px',
                  width: '70px',
                  height: '70px',
                  background: 'rgba(100, 100, 150, 0.6)',
                  borderRadius: '50%',
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: '-15px',
                  right: '25px',
                  width: '50px',
                  height: '50px',
                  background: 'rgba(100, 100, 150, 0.6)',
                  borderRadius: '50%',
                },
                zIndex: 1,
              }}
            />
          </>
        );
      
      case 'stormy':
        return (
          <>
            {/* Lightning */}
            <Box
              sx={{
                position: 'absolute',
                top: '15%',
                right: '30%',
                width: '4px',
                height: '60px',
                background: 'linear-gradient(to bottom, transparent, #ffeb3b, transparent)',
                transform: 'skewX(-20deg)',
                boxShadow: '0 0 20px #ffeb3b, 0 0 40px #ffeb3b',
                animation: 'lightning 3s ease-in-out infinite',
                opacity: 0,
                zIndex: 2,
              }}
            />
            {/* Dark clouds */}
            <Box
              sx={{
                position: 'absolute',
                top: '15%',
                left: '20%',
                width: '150px',
                height: '60px',
                background: 'rgba(50, 50, 80, 0.8)',
                borderRadius: '75px',
                boxShadow: '0 0 40px rgba(50, 50, 80, 0.6)',
                animation: 'float 5s ease-in-out infinite',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '-30px',
                  left: '30px',
                  width: '80px',
                  height: '80px',
                  background: 'rgba(50, 50, 80, 0.8)',
                  borderRadius: '50%',
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: '-20px',
                  right: '30px',
                  width: '60px',
                  height: '60px',
                  background: 'rgba(50, 50, 80, 0.8)',
                  borderRadius: '50%',
                },
                zIndex: 1,
              }}
            />
          </>
        );
      
      case 'night':
        return (
          <>
            {/* Moon */}
            <Box
              sx={{
                position: 'absolute',
                top: '15%',
                right: '20%',
                width: '60px',
                height: '60px',
                background: 'radial-gradient(circle, #e0e0e0 0%, #b0b0b0 70%, transparent 71%)',
                borderRadius: '50%',
                boxShadow: '0 0 40px rgba(224, 224, 224, 0.6), 0 0 80px rgba(224, 224, 224, 0.3)',
                animation: 'pulse 6s ease-in-out infinite',
                zIndex: 1,
              }}
            />
            {/* Stars */}
            {[...Array(15)].map((_, i) => (
              <Box
                key={i}
                sx={{
                  position: 'absolute',
                  top: `${10 + Math.random() * 80}%`,
                  left: `${Math.random() * 100}%`,
                  width: '2px',
                  height: '2px',
                  background: '#ffffff',
                  borderRadius: '50%',
                  boxShadow: '0 0 4px #ffffff, 0 0 8px #ffffff',
                  animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 2}s`,
                  zIndex: 1,
                }}
              />
            ))}
          </>
        );
      
      default:
        return (
          <>
            {/* Default decorative elements */}
            <Box
              sx={{
                position: 'absolute',
                top: '25%',
                left: '25%',
                width: '80px',
                height: '80px',
                background: 'radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%)',
                borderRadius: '50%',
                animation: 'pulse 5s ease-in-out infinite',
                zIndex: 1,
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: '25%',
                right: '25%',
                width: '60px',
                height: '60px',
                background: 'radial-gradient(circle, rgba(240, 147, 251, 0.3) 0%, transparent 70%)',
                borderRadius: '50%',
                animation: 'pulse 7s ease-in-out infinite 1s',
                zIndex: 1,
              }}
            />
          </>
        );
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {getBackgroundElements()}
    </Box>
  );
};

export default WeatherBackground;
