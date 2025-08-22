import React, { useState, useCallback } from 'react';
import { AsyncPaginate } from 'react-select-async-paginate';
import { fetchCities } from '../../api/OpenWeatherService';
import { 
  Box, 
  Typography, 
  Fade,
  Zoom,
  useTheme 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const Search = ({ onSearchChange }) => {
  const [searchValue, setSearchValue] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const theme = useTheme();

  const loadOptions = useCallback(async (inputValue) => {
    if (!inputValue || inputValue.trim().length < 2) {
      return { options: [] };
    }

    setIsLoading(true);
    try {
      const citiesList = await fetchCities(inputValue);
      
      return {
        options: citiesList.data.map((city) => {
          return {
            value: `${city.latitude} ${city.longitude}`,
            label: `${city.name}, ${city.countryCode}`,
            country: city.country,
            countryCode: city.countryCode,
          };
        }),
      };
    } catch (error) {
      console.error('Error loading city options:', error);
      return { options: [] };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const onChangeHandler = (enteredData) => {
    setSearchValue(enteredData);
    onSearchChange(enteredData);
  };

  const onInputChange = (inputValue, { action }) => {
    if (action === 'clear') {
      setSearchValue(null);
    }
  };

  const onFocus = () => setIsFocused(true);
  const onBlur = () => setIsFocused(false);

  const customStyles = {
    control: (base, state) => ({
      ...base,
      background: 'rgba(255, 255, 255, 0.1)',
      border: `1px solid ${isFocused ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)'}`,
      borderRadius: '16px',
      padding: '8px 16px',
      boxShadow: isFocused ? '0 0 0 2px rgba(255, 255, 255, 0.1)' : 'none',
      transition: 'all 0.3s ease',
      minHeight: '56px',
      '&:hover': {
        borderColor: 'rgba(255, 255, 255, 0.3)',
        background: 'rgba(255, 255, 255, 0.15)',
      },
    }),
    input: (base) => ({
      ...base,
      color: '#ffffff',
      fontFamily: theme.typography.fontFamily,
      fontSize: '1rem',
    }),
    placeholder: (base) => ({
      ...base,
      color: 'rgba(255, 255, 255, 0.6)',
      fontFamily: theme.typography.fontFamily,
    }),
    singleValue: (base) => ({
      ...base,
      color: '#ffffff',
      fontFamily: theme.typography.fontFamily,
    }),
    menu: (base) => ({
      ...base,
      background: 'rgba(40, 40, 40, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      marginTop: '8px',
      overflow: 'hidden',
    }),
    menuList: (base) => ({
      ...base,
      padding: '8px',
      '&::-webkit-scrollbar': {
        width: '8px',
      },
      '&::-webkit-scrollbar-track': {
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '4px',
      },
      '&::-webkit-scrollbar-thumb': {
        background: 'rgba(255, 255, 255, 0.3)',
        borderRadius: '4px',
      },
    }),
    option: (base, state) => ({
      ...base,
      background: state.isSelected 
        ? 'rgba(102, 126, 234, 0.2)' 
        : state.isFocused 
        ? 'rgba(255, 255, 255, 0.1)' 
        : 'transparent',
      color: '#ffffff',
      padding: '12px 16px',
      borderRadius: '8px',
      marginBottom: '4px',
      fontFamily: theme.typography.fontFamily,
      transition: 'all 0.2s ease',
      '&:active': {
        background: 'rgba(102, 126, 234, 0.3)',
      },
    }),
    loadingIndicator: (base) => ({
      ...base,
      color: 'rgba(255, 255, 255, 0.6)',
    }),
    clearIndicator: (base) => ({
      ...base,
      color: 'rgba(255, 255, 255, 0.6)',
      '&:hover': {
        color: '#ffffff',
      },
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: 'rgba(255, 255, 255, 0.6)',
      '&:hover': {
        color: '#ffffff',
      },
    }),
  };

  const formatOptionLabel = ({ label, countryCode }) => (
    <Box display="flex" alignItems="center" gap={1}>
      <LocationOnIcon sx={{ fontSize: 18, color: 'rgba(255, 255, 255, 0.7)' }} />
      <Box>
        <Typography variant="body1" sx={{ color: '#ffffff', fontWeight: 500 }}>
          {label}
        </Typography>
        <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
          {countryCode}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ position: 'relative' }}>
      <Fade in={true} timeout={800}>
        <Box>
          <AsyncPaginate
            placeholder={
              <Box display="flex" alignItems="center" gap={1}>
                <SearchIcon sx={{ fontSize: 20, color: 'rgba(255, 255, 255, 0.6)' }} />
                <span>Search for cities worldwide...</span>
              </Box>
            }
            debounceTimeout={600}
            value={searchValue}
            onChange={onChangeHandler}
            onInputChange={onInputChange}
            loadOptions={loadOptions}
            isLoading={isLoading}
            isClearable={true}
            onFocus={onFocus}
            onBlur={onBlur}
            styles={customStyles}
            formatOptionLabel={formatOptionLabel}
            noOptionsMessage={({ inputValue }) =>
              inputValue && inputValue.length < 2 ? (
                <Box display="flex" alignItems="center" gap={1} p={2}>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                    Type at least 2 characters to search
                  </Typography>
                </Box>
              ) : (
                <Box display="flex" alignItems="center" gap={1} p={2}>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                    No cities found. Try a different search term.
                  </Typography>
                </Box>
              )
            }
            loadingMessage={() => (
              <Box display="flex" alignItems="center" gap={1} p={2}>
                <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                  Searching cities...
                </Typography>
              </Box>
            )}
          />
        </Box>
      </Fade>
      
      {/* Search Hint */}
      {!searchValue && !isFocused && (
        <Zoom in={true} timeout={1000}>
          <Typography
            variant="caption"
            sx={{
              position: 'absolute',
              bottom: '-20px',
              left: '16px',
              color: 'rgba(255, 255, 255, 0.5)',
              fontSize: '0.75rem',
            }}
          >
            Try searching for "London", "New York", or "Tokyo"
          </Typography>
        </Zoom>
      )}
    </Box>
  );
};

export default Search;
