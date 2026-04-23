import React from 'react';
import { Box, Skeleton } from '@mui/material';
import { motion } from 'framer-motion';

interface LoadingSkeletonProps {
  variant?: 'card' | 'list' | 'detail';
  count?: number;
}

export const CarCardSkeleton: React.FC = () => (
  <Box
    component={motion.div}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    sx={{
      borderRadius: 3,
      overflow: 'hidden',
      bgcolor: 'white',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    }}
  >
    <Skeleton variant="rectangular" height={200} animation="wave" />
    <Box sx={{ p: 2.5 }}>
      <Skeleton variant="text" width="60%" height={24} sx={{ mb: 1 }} />
      <Skeleton variant="text" width="40%" height={20} sx={{ mb: 2 }} />
      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <Skeleton variant="circular" width={24} height={24} />
        <Skeleton variant="circular" width={24} height={24} />
        <Skeleton variant="circular" width={24} height={24} />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Skeleton variant="text" width={80} height={32} />
        <Skeleton variant="rectangular" width={100} height={36} sx={{ borderRadius: 2 }} />
      </Box>
    </Box>
  </Box>
);

export const CarListSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: '1fr',
        sm: 'repeat(2, 1fr)',
        lg: 'repeat(3, 1fr)',
      },
      gap: 3,
    }}
  >
    {Array.from({ length: count }).map((_, index) => (
      <CarCardSkeleton key={index} />
    ))}
  </Box>
);

export const CarDetailSkeleton: React.FC = () => (
  <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
    <Box sx={{ flex: 1 }}>
      <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 3 }} />
    </Box>
    <Box sx={{ flex: 1 }}>
      <Skeleton variant="text" width="40%" height={48} />
      <Skeleton variant="text" width="60%" height={32} sx={{ mb: 2 }} />
      <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2, mb: 3 }} />
      <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
    </Box>
  </Box>
);

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ variant = 'card', count = 6 }) => {
  switch (variant) {
    case 'card':
      return <CarListSkeleton count={count} />;
    case 'list':
      return <CarListSkeleton count={count} />;
    case 'detail':
      return <CarDetailSkeleton />;
    default:
      return null;
  }
};

export default LoadingSkeleton;