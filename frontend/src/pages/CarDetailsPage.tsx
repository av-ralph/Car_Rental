import React from 'react';
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Paper,
} from '@mui/material';
import { ArrowBack, CalendarMonth, Share } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useCar } from '../hooks/useCars';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

const CarDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const { data: car, isLoading, error } = useCar(id || '');

  const handleBooking = () => {
    if (!isAuthenticated) {
      navigate(`/login?redirect=/booking/${id}`);
      return;
    }
    navigate(`/booking/${id}`);
  };

  if (isLoading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ height: 400, bgcolor: '#e2e8f0', borderRadius: 4 }} />
        </Container>
      </Box>
    );
  }

  if (error || !car) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            Car Not Found
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', mb: 3 }}>
            The car you're looking for doesn't exist or has been removed.
          </Typography>
          <Button component={Link} to="/cars" variant="contained">
            Browse Cars
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <Box sx={{ bgcolor: '#0f172a', py: 6, mb: 4 }}>
        <Container maxWidth="lg">
          <Button
            component={Link}
            to="/cars"
            startIcon={<ArrowBack />}
            sx={{ mb: 2, color: '#94a3b8', '&:hover': { color: 'white' } }}
          >
            Back to Cars
          </Button>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Box sx={{ position: 'relative', borderRadius: 4, overflow: 'hidden' }}>
                <img
                  src={car.image || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800'}
                  alt={car.name}
                  style={{
                    width: '100%',
                    height: 450,
                    objectFit: 'cover',
                  }}
                />
                {!car.available && (
                  <Chip
                    label="Unavailable"
                    color="error"
                    size="medium"
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      fontWeight: 600,
                    }}
                  />
                )}
              </Box>
            </motion.div>

            <Paper
              elevation={0}
              sx={{ mt: 3, p: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                Vehicle Details
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: '#64748b' }}>
                      Brand
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {car.brand}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: '#64748b' }}>
                      Model
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {car.name}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Paper
                elevation={0}
                sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0', position: 'sticky', top: 20 }}
              >
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {car.name}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#64748b' }}>
                    {car.brand}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    mb: 3,
                    p: 2,
                    borderRadius: 2,
                    bgcolor: '#f8fafc',
                  }}
                >
                  <CalendarMonth sx={{ color: '#0ea5e9' }} />
                  <Box>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      Daily Rate
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#0ea5e9' }}>
                      ₱{car.pricePerDay}
                      <Typography component="span" variant="body2" sx={{ color: '#64748b', fontWeight: 400 }}>
                        /day
                      </Typography>
                    </Typography>
                  </Box>
                </Box>

                {isAuthenticated ? (
                  car.available ? (
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleBooking}
                      sx={{
                        bgcolor: '#0ea5e9',
                        '&:hover': { bgcolor: '#0284c7' },
                        borderRadius: 2,
                        py: 1.5,
                      }}
                    >
                      Book This Car
                    </Button>
                  ) : (
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 2,
                        bgcolor: 'rgba(239, 68, 68, 0.1)',
                        textAlign: 'center',
                      }}
                    >
                      <Typography variant="body1" sx={{ fontWeight: 600, color: '#ef4444' }}>
                        This car is currently unavailable
                      </Typography>
                    </Box>
                  )
                ) : (
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>
                      Please login to book this car
                    </Typography>
                    <Button
                      component={Link}
                      to="/login"
                      variant="contained"
                      fullWidth
                      sx={{
                        bgcolor: '#0ea5e9',
                        '&:hover': { bgcolor: '#0284c7' },
                        borderRadius: 2,
                        py: 1.5,
                      }}
                    >
                      Login to Book
                    </Button>
                  </Box>
                )}

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Share />}
                  sx={{
                    mt: 2,
                    borderColor: '#e2e8f0',
                    color: '#64748b',
                    '&:hover': { borderColor: '#0ea5e9', color: '#0ea5e9' },
                  }}
                >
                  Share
                </Button>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CarDetailsPage;