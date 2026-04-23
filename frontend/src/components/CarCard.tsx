import React from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
} from '@mui/material';
import { DirectionsCar } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  index?: number;
}

const CarCard: React.FC<CarCardProps> = ({ car, index = 0 }) => {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 4,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 20px 50px rgba(14, 165, 233, 0.18)',
        },
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden', height: 220 }}>
        <CardMedia
          component="img"
          height="220"
          image={car.image || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500'}
          alt={car.name}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
            '&:hover': {
              transform: 'scale(1.1)',
            },
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 60%)',
          }}
        />

        {!car.available && (
          <Chip
            label="Unavailable"
            color="error"
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              fontWeight: 600,
              px: 1,
              bgcolor: 'rgba(239, 68, 68, 0.9)',
              color: 'white',
            }}
          />
        )}

        <Chip
          label={car.brand}
          size="small"
          sx={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            fontWeight: 600,
            bgcolor: 'rgba(15, 23, 42, 0.85)',
            color: 'white',
            backdropFilter: 'blur(4px)',
            px: 1.5,
          }}
        />
      </Box>

      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 0.5,
            fontSize: '1.1rem',
            lineHeight: 1.3,
          }}
        >
          {car.name}
        </Typography>

        <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>
          {car.brand} - Premium Rental
        </Typography>

        <Box sx={{ mt: 'auto' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
              pb: 2,
              borderBottom: '2px solid #f1f5f9',
            }}
          >
            <Box>
              <Typography variant="h4" component="span" sx={{ fontWeight: 800, color: '#0ea5e9', fontSize: '1.75rem' }}>
                ₱{car.pricePerDay}
              </Typography>
              <Typography variant="body2" component="span" sx={{ color: '#64748b', ml: 0.5 }}>
                /day
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <DirectionsCar sx={{ fontSize: 18, color: car.available ? '#10b981' : '#ef4444' }} />
              <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 500, textTransform: 'uppercase', fontSize: '0.7rem' }}>
                {car.available ? 'Available' : 'Booked'}
              </Typography>
            </Box>
          </Box>

          <Button
            component={Link}
            to={`/cars/${car.id}`}
            variant="contained"
            fullWidth
            disabled={!car.available}
            sx={{
              bgcolor: '#0ea5e9',
              '&:hover': { bgcolor: '#0284c7' },
              borderRadius: 2,
              py: 1.25,
              fontWeight: 600,
              fontSize: '0.95rem',
              textTransform: 'none',
              letterSpacing: 0.5,
            }}
          >
            {car.available ? 'Book Now' : 'Unavailable'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CarCard;