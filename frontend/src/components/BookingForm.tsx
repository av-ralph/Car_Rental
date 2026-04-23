import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Box,
  Button,
  Typography,
  Paper,
  CircularProgress,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format, addDays } from 'date-fns';
import { useCalculatePrice } from '../hooks/useBookings';
import { useCreateBooking } from '../hooks/useBookings';

interface BookingFormProps {
  carId: string;
  pricePerDay: number;
  onSuccess?: () => void;
}

interface FormData {
  startDate: Date | null;
  endDate: Date | null;
}

const BookingForm: React.FC<BookingFormProps> = ({ carId, pricePerDay, onSuccess }) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const { handleSubmit, setValue } = useForm<FormData>();
  const createBooking = useCreateBooking();

  const startDateStr = startDate ? format(startDate, 'yyyy-MM-dd') : '';
  const endDateStr = endDate ? format(endDate, 'yyyy-MM-dd') : '';
  const { data: priceData } = useCalculatePrice(carId, startDateStr, endDateStr);

  useEffect(() => {
    setValue('startDate', startDate);
  }, [startDate, setValue]);

  useEffect(() => {
    setValue('endDate', endDate);
  }, [endDate, setValue]);

  const onSubmit = async (data: FormData) => {
    if (!data.startDate || !data.endDate) return;

    try {
      await createBooking.mutateAsync({
        carId,
        startDate: format(data.startDate, 'yyyy-MM-dd'),
        endDate: format(data.endDate, 'yyyy-MM-dd'),
      });
      onSuccess?.();
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };

  const minDate = addDays(new Date(), 1);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Paper
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          border: '1px solid #e2e8f0',
          bgcolor: 'white',
        }}
      >
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
          Book This Car
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <DatePicker
            label="Start Date"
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
            label="End Date"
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

          {priceData && (
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: 'rgba(14, 165, 233, 0.1)',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  mb: 1,
                }}
              >
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Duration
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {priceData.days} days
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  mb: 1,
                }}
              >
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Price per day
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  ₱{pricePerDay}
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

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={!startDate || !endDate || createBooking.isPending}
            sx={{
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
        </Box>
      </Paper>
    </LocalizationProvider>
  );
};

export default BookingForm;