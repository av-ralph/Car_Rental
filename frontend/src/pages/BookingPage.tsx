import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import { ArrowBack, CalendarMonth, DirectionsCar, CheckCircle } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format, addDays } from 'date-fns';
import { useCar } from '../hooks/useCars';
import { useCreateBooking, useCalculatePrice } from '../hooks/useBookings';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import LoadingSkeleton from '../components/LoadingSkeleton';

const BookingPage: React.FC = () => {
  const { carId } = useParams<{ carId: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const toast = useToast();
  const { data: car, isLoading: carLoading } = useCar(carId || '');
  const createBooking = useCreateBooking();

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const startDateStr = startDate ? format(startDate, 'yyyy-MM-dd') : '';
  const endDateStr = endDate ? format(endDate, 'yyyy-MM-dd') : '';
  const { data: priceData } = useCalculatePrice(carId || '', startDateStr, endDateStr);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/booking/${carId}` } } });
    }
  }, [isAuthenticated, navigate, carId]);

  const handleBooking = async () => {
    if (!carId || !startDate || !endDate) return;

    try {
      await createBooking.mutateAsync({
        carId,
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
      });
      setBookingSuccess(true);
      toast.success('Booking confirmed!', 'Thank you for your reservation');
    } catch {
      toast.error('Booking failed. Please try again.');
    }
  };

  if (carLoading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
        <Container maxWidth="md">
          <LoadingSkeleton variant="detail" />
        </Container>
      </Box>
    );
  }

  if (!car) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            Car Not Found
          </Typography>
          <Button component={Link} to="/cars" variant="contained">
            Browse Cars
          </Button>
        </Box>
      </Box>
    );
  }

  if (bookingSuccess) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#f8fafc',
        }}
      >
        <Container maxWidth="sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Paper sx={{ p: 4, borderRadius: 4, textAlign: 'center' }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  bgcolor: 'rgba(34, 197, 94, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                }}
              >
                <CheckCircle sx={{ fontSize: 48, color: '#22c55e' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                Booking Confirmed!
              </Typography>
              <Typography variant="body1" sx={{ color: '#64748b', mb: 4 }}>
                Your reservation for {car.make} {car.model} has been confirmed.
                Check your email for details.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Button
                  variant="contained"
                  onClick={() => navigate('/dashboard')}
                  sx={{
                    bgcolor: '#0ea5e9',
                    '&:hover': { bgcolor: '#0284c7' },
                    borderRadius: 2,
                  }}
                >
                  View My Bookings
                </Button>
                <Button
                  variant="outlined"
                  component={Link}
                  to="/cars"
                  sx={{
                    borderColor: '#e2e8f0',
                    color: '#64748b',
                    borderRadius: 2,
                  }}
                >
                  Browse More Cars
                </Button>
              </Box>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    );
  }

  const minDate = addDays(new Date(), 1);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            component={Link}
            to={`/cars/${carId}`}
            startIcon={<ArrowBack />}
            sx={{
              mb: 3,
              color: '#64748b',
              '&:hover': { bgcolor: 'rgba(14, 165, 233, 0.1)' },
            }}
          >
            Back to Car Details
          </Button>
        </motion.div>

        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  Book Your Ride
                </Typography>

                <Box sx={{ display: 'flex', gap: 3, mb: 4 }}>
                  <Box
                    component="img"
                    src={car.image || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=300'}
                    alt={car.model}
                    sx={{
                      width: 120,
                      height: 90,
                      borderRadius: 2,
                      objectFit: 'cover',
                    }}
                  />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {car.make} {car.model}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      {car.year} • {car.transmission} • {car.fuelType}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0ea5e9', mt: 1 }}>
                      ₱{car.pricePerDay}/day
                    </Typography>
                  </Box>
                </Box>

                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <DatePicker
                      label="Pick-up Date"
                      value={startDate}
                      onChange={(date) => setStartDate(date)}
                      minDate={minDate}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          required: true,
                        },
                      }}
                    />
                    <DatePicker
                      label="Return Date"
                      value={endDate}
                      onChange={(date) => setEndDate(date)}
                      minDate={startDate || minDate}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          required: true,
                        },
                      }}
                    />
                  </Box>
                </LocalizationProvider>

                {priceData && (
                  <Box sx={{ mt: 3, p: 2, borderRadius: 2, bgcolor: '#f8fafc' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        Duration
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {priceData.days} days
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        Daily Rate
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        ₱{car.pricePerDay}/day
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        pt: 1,
                        borderTop: '1px solid #e2e8f0',
                      }}
                    >
                      <Typography variant="body1" sx={{ fontWeight: 700 }}>
                        Total
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: '#0ea5e9' }}>
                        ₱{priceData.totalPrice}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </Paper>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                  Booking Summary
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DirectionsCar sx={{ color: '#64748b' }} />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {car.make} {car.model}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b' }}>
                        {car.year} {car.category}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CalendarMonth sx={{ color: '#64748b' }} />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {startDate ? format(startDate, 'MMM dd, yyyy') : '-'}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#64748b' }}>
                        to {endDate ? format(endDate, 'MMM dd, yyyy') : '-'}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={!startDate || !endDate || createBooking.isPending}
                  onClick={handleBooking}
                  sx={{
                    mt: 3,
                    bgcolor: '#0ea5e9',
                    '&:hover': { bgcolor: '#0284c7' },
                    borderRadius: 2,
                    py: 1.5,
                    fontWeight: 600,
                  }}
                >
                  {createBooking.isPending ? (
                    <CircularProgress size={24} sx={{ color: 'white' }} />
                  ) : (
                    'Confirm Booking'
                  )}
                </Button>

                <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    Free cancellation up to 24 hours before pickup
                  </Typography>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BookingPage;