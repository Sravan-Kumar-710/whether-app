import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Card, CardContent, Typography, Box } from '@mui/material';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const WeatherChart = ({ data, weatherCondition = 'default' }) => {
  if (!data || !data.list || data.list.length === 0) {
    return (
      <Card sx={{ 
        background: 'var(--card-bg)',
        backdropFilter: 'blur(10px)',
        border: '1px solid var(--border-color)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow)',
        padding: '1.5rem',
      }}>
        <Typography variant="body2" sx={{ color: 'var(--text-muted)' }}>
          No forecast data available for chart
        </Typography>
      </Card>
    );
  }

  // Prepare chart data
  const forecastData = data.list.slice(0, 7); // Get next 7 days
  const labels = forecastData.map((item, index) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const date = new Date();
    date.setDate(date.getDate() + index);
    return days[date.getDay()];
  });

  const temperatures = forecastData.map(item => Math.round(item.temp));
  const minTemp = Math.min(...temperatures);
  const maxTemp = Math.max(...temperatures);

  // Get weather-specific chart colors
  const getChartColors = () => {
    switch (weatherCondition) {
      case 'sunny':
        return {
          line: 'rgba(255, 107, 107, 0.8)',
          fill: 'rgba(255, 107, 107, 0.2)',
          point: 'rgba(255, 107, 107, 1)',
          pointHover: 'rgba(255, 107, 107, 0.8)',
        };
      case 'cloudy':
        return {
          line: 'rgba(77, 150, 255, 0.8)',
          fill: 'rgba(77, 150, 255, 0.2)',
          point: 'rgba(77, 150, 255, 1)',
          pointHover: 'rgba(77, 150, 255, 0.8)',
        };
      case 'rainy':
        return {
          line: 'rgba(79, 172, 254, 0.8)',
          fill: 'rgba(79, 172, 254, 0.2)',
          point: 'rgba(79, 172, 254, 1)',
          pointHover: 'rgba(79, 172, 254, 0.8)',
        };
      case 'stormy':
        return {
          line: 'rgba(75, 108, 183, 0.8)',
          fill: 'rgba(75, 108, 183, 0.2)',
          point: 'rgba(75, 108, 183, 1)',
          pointHover: 'rgba(75, 108, 183, 0.8)',
        };
      case 'night':
        return {
          line: 'rgba(52, 152, 219, 0.8)',
          fill: 'rgba(52, 152, 219, 0.2)',
          point: 'rgba(52, 152, 219, 1)',
          pointHover: 'rgba(52, 152, 219, 0.8)',
        };
      default:
        return {
          line: 'rgba(102, 126, 234, 0.8)',
          fill: 'rgba(102, 126, 234, 0.2)',
          point: 'rgba(102, 126, 234, 1)',
          pointHover: 'rgba(102, 126, 234, 0.8)',
        };
    }
  };

  const colors = getChartColors();

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: temperatures,
        borderColor: colors.line,
        backgroundColor: colors.fill,
        pointBackgroundColor: colors.point,
        pointHoverBackgroundColor: colors.pointHover,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        fill: true,
        tension: 0.4,
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#2d3436',
        bodyColor: '#2d3436',
        borderColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `${context.parsed.y}°C`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: 'var(--text-secondary)',
          font: {
            family: 'Inter, sans-serif',
            size: 12,
            weight: 500,
          },
        },
      },
      y: {
        min: minTemp - 2,
        max: maxTemp + 2,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
          drawBorder: false,
        },
        ticks: {
          color: 'var(--text-secondary)',
          font: {
            family: 'Inter, sans-serif',
            size: 12,
            weight: 500,
          },
          callback: function(value) {
            return value + '°';
          },
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
    animations: {
      tension: {
        duration: 1000,
        easing: 'linear',
        from: 1,
        to: 0,
        loop: true,
      },
    },
  };

  return (
    <Card 
      sx={{ 
        background: 'var(--card-bg)',
        backdropFilter: 'blur(10px)',
        border: '1px solid var(--border-color)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow)',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 'var(--shadow), var(--glow)',
        },
      }}
    >
      <CardContent sx={{ padding: { xs: '1.5rem', sm: '2rem' } }}>
        <Typography
          variant="h6"
          sx={{
            color: 'var(--text-primary)',
            fontWeight: 600,
            marginBottom: '1.5rem',
            textAlign: 'center',
          }}
        >
          7-Day Temperature Forecast
        </Typography>
        
        <Box sx={{ height: '250px', width: '100%' }}>
          <Line data={chartData} options={options} />
        </Box>
        
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '1rem',
          padding: '0.5rem',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
        }}>
          <Typography variant="body2" sx={{ color: 'var(--text-muted)' }}>
            Min: {minTemp}°C
          </Typography>
          <Typography variant="body2" sx={{ color: 'var(--text-muted)' }}>
            Max: {maxTemp}°C
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default WeatherChart;
