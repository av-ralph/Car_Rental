import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Button,
  InputAdornment,
  Slider,
} from '@mui/material';
import { Search, Clear, Tune, DirectionsCar } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import CarCard from '../components/CarCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useCars } from '../hooks/useCars';

const CarsPage: React.FC = () => {
  const { data: allCars, isLoading, error, refetch } = useCars();
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000]);

  const brands = useMemo(() => {
    return [...new Set(allCars?.map((car) => car.brand))].filter(Boolean).sort();
  }, [allCars]);

  const maxPrice = useMemo(() => {
    const prices = allCars?.map((car) => car.pricePerDay) || [];
    return Math.max(...prices, 1000);
  }, [allCars]);

  const filteredCars = useMemo(() => {
    return allCars?.filter((car) => {
      const matchesSearch =
        !search ||
        car.name.toLowerCase().includes(search.toLowerCase()) ||
        car.brand.toLowerCase().includes(search.toLowerCase());
      const matchesBrand = !brandFilter || car.brand === brandFilter;
      const matchesPrice =
        car.pricePerDay >= priceRange[0] && car.pricePerDay <= priceRange[1];
      return matchesSearch && matchesBrand && matchesPrice;
    });
  }, [allCars, search, brandFilter, priceRange]);

  const activeFiltersCount = [brandFilter, priceRange[0] > 0 || priceRange[1] < maxPrice]
    .filter(Boolean).length;

  const clearFilters = () => {
    setSearch('');
    setBrandFilter('');
    setPriceRange([0, maxPrice]);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          py: { xs: 4, md: 8 },
          mb: 4,
        }}
      >
        <Container maxWidth="xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <DirectionsCar sx={{ fontSize: 40, color: '#0ea5e9' }} />
              <Typography
                variant="h3"
                sx={{ fontWeight: 800, color: 'white', fontSize: { xs: '1.75rem', md: '2.5rem' } }}
              >
                Our Fleet
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ color: '#94a3b8', mb: { xs: 3, md: 4 } }}>
              Choose from our premium collection of luxury vehicles
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
              <TextField
                placeholder="Search by name or brand..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{
                  flex: 1,
                  minWidth: 280,
                  maxWidth: 500,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.4)' },
                    '&.Mui-focused fieldset': { borderColor: '#0ea5e9' },
                    '& input::placeholder': { color: '#94a3b8', opacity: 1 },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: '#94a3b8' }} />
                    </InputAdornment>
                  ),
                  endAdornment: search ? (
                    <InputAdornment position="end">
                      <Clear
                        sx={{ color: '#94a3b8', cursor: 'pointer', '&:hover': { color: 'white' } }}
                        onClick={() => setSearch('')}
                      />
                    </InputAdornment>
                  ) : null,
                }}
              />
              <Button
                variant={showFilters ? 'contained' : 'outlined'}
                startIcon={<Tune />}
                onClick={() => setShowFilters(!showFilters)}
                sx={{
                  borderColor: 'rgba(255,255,255,0.3)',
                  color: 'white',
                  bgcolor: showFilters ? '#0ea5e9' : 'transparent',
                  '&:hover': { bgcolor: showFilters ? '#0284c7' : 'rgba(14,165,233,0.1)' },
                }}
              >
                Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </Button>
            </Box>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box
                    sx={{
                      mt: 2,
                      p: 3,
                      borderRadius: 2,
                      bgcolor: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    <Grid container spacing={3} alignItems="center">
                      <Grid item xs={12} sm={6} md={4}>
                        <FormControl fullWidth size="small">
                          <InputLabel sx={{ color: '#94a3b8' }}>Brand</InputLabel>
                          <Select
                            value={brandFilter}
                            label="Brand"
                            onChange={(e) => setBrandFilter(e.target.value)}
                            sx={{
                              bgcolor: 'rgba(255,255,255,0.1)',
                              color: 'white',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.2)' },
                              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.4)' },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#0ea5e9' },
                              '& .MuiSvgIcon-root': { color: '#94a3b8' },
                            }}
                          >
                            <MenuItem value="">All Brands</MenuItem>
                            {brands.map((brand) => (
                              <MenuItem key={brand} value={brand}>
                                {brand}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <Typography variant="body2" sx={{ color: '#94a3b8', mb: 1 }}>
                          Price Range: ₱{priceRange[0]} - ₱{priceRange[1]}
                        </Typography>
                        <Slider
                          value={priceRange}
                          onChange={(_, val) => setPriceRange(val as number[])}
                          valueLabelDisplay="auto"
                          min={0}
                          max={maxPrice}
                          sx={{
                            color: '#0ea5e9',
                            '& .MuiSlider-thumb': { bgcolor: '#0ea5e9' },
                            '& .MuiSlider-track': { bgcolor: '#0ea5e9' },
                            '& .MuiSlider-rail': { bgcolor: 'rgba(255,255,255,0.2)' },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <Button
                          fullWidth
                          variant="text"
                          startIcon={<Clear />}
                          onClick={clearFilters}
                          sx={{ color: '#94a3b8', '&:hover': { color: 'white' } }}
                        >
                          Clear All Filters
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>

            {(search || brandFilter || priceRange[0] > 0 || priceRange[1] < maxPrice) && (
              <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {search && (
                  <Chip
                    label={`Search: "${search}"`}
                    onDelete={() => setSearch('')}
                    onClick={() => setSearch('')}
                    sx={{
                      bgcolor: 'rgba(14, 165, 233, 0.2)',
                      color: '#0ea5e9',
                      cursor: 'pointer',
                      '& .MuiChip-deleteIcon': { color: '#0ea5e9', '&:hover': { color: '#38bdf8' } },
                    }}
                  />
                )}
                {brandFilter && (
                  <Chip
                    label={`Brand: ${brandFilter}`}
                    onDelete={() => setBrandFilter('')}
                    sx={{
                      bgcolor: 'rgba(14, 165, 233, 0.2)',
                      color: '#0ea5e9',
                      '& .MuiChip-deleteIcon': { color: '#0ea5e9', '&:hover': { color: '#38bdf8' } },
                    }}
                  />
                )}
                {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
                  <Chip
                    label={`Price: ₱{priceRange[0]}-₱{priceRange[1]}`}
                    onDelete={() => setPriceRange([0, maxPrice])}
                    sx={{
                      bgcolor: 'rgba(14, 165, 233, 0.2)',
                      color: '#0ea5e9',
                      '& .MuiChip-deleteIcon': { color: '#0ea5e9', '&:hover': { color: '#38bdf8' } },
                    }}
                  />
                )}
              </Box>
            )}
          </motion.div>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ pb: 8, px: { xs: 2, sm: 3 } }}>
        {isLoading ? (
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <LoadingSkeleton variant="card" />
              </Grid>
            ))}
          </Grid>
        ) : error ? (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h6" sx={{ color: '#64748b', mb: 2 }}>
              Error loading cars
            </Typography>
            <Button variant="outlined" onClick={() => refetch()}>
              Try Again
            </Button>
          </Box>
        ) : filteredCars?.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <DirectionsCar sx={{ fontSize: 80, color: '#e2e8f0', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#64748b', mb: 2 }}>
              {allCars?.length === 0 ? 'No Cars Available' : 'No Matching Results'}
            </Typography>
            <Typography variant="body1" sx={{ color: '#94a3b8', mb: 4 }}>
              {allCars?.length === 0
                ? 'Check back later for our premium collection'
                : 'Try adjusting your search or filters'}
            </Typography>
            <Button
              variant="contained"
              onClick={clearFilters}
              startIcon={<Clear />}
              sx={{ bgcolor: '#0ea5e9', '&:hover': { bgcolor: '#0284c7' } }}
            >
              Clear All Filters
            </Button>
          </Box>
        ) : (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="body2" sx={{ color: '#64748b' }}>
                Showing{' '}
                <Box component="span" sx={{ fontWeight: 600, color: '#0f172a' }}>
                  {filteredCars?.length}
                </Box>{' '}
                of{' '}
                <Box component="span" sx={{ fontWeight: 600, color: '#0f172a' }}>
                  {allCars?.length}
                </Box>{' '}
                cars
              </Typography>
            </Box>
            <Grid container spacing={3}>
              {filteredCars?.map((car, index) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={car.id}>
                  <CarCard car={car} index={index} />
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Container>
    </Box>
  );
};

export default CarsPage;