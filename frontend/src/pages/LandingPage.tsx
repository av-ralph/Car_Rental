import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { motion } from 'framer-motion';
import CarCard from '../components/CarCard';
import { useFeaturedCars } from '../hooks/useCars';
import HeroBackground3D from '../components/HeroBackground3D';

const LandingPage: React.FC = () => {
  const { data: featuredCars } = useFeaturedCars();

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          height: '100vh',
          minHeight: 700,
          background: 'linear-gradient(135deg, #0f172a 0%, #0c0f1a 50%, #1e293b 100%)',
          overflow: 'hidden',
        }}
      >
        {/* 3D Background */}
        <HeroBackground3D />

        {/* Gradient overlays for text readability */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '60%',
            height: '100%',
            background: 'linear-gradient(to right, rgba(15, 23, 42, 0.98) 0%, rgba(15, 23, 42, 0.7) 60%, transparent 100%)',
            zIndex: 1,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '30%',
            background: 'linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, transparent 100%)',
            zIndex: 1,
          }}
        />

        {/* Hero Content */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            px: { xs: 3, md: 6, lg: 10 },
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Typography
              variant="overline"
              sx={{
                color: '#0ea5e9',
                fontWeight: 700,
                letterSpacing: 6,
                fontSize: '0.85rem',
                mb: 2,
                display: 'block',
              }}
            >
              PREMIUM CAR RENTAL
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '3rem', sm: '4rem', md: '5rem', lg: '6rem' },
                fontWeight: 900,
                color: 'white',
                lineHeight: 0.95,
                mb: 3,
              }}
            >
              Drive
              <Box
                component="span"
                sx={{
                  display: 'block',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #f97316 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Your Dream
              </Box>
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: '#94a3b8',
                mb: 4,
                maxWidth: 450,
                lineHeight: 1.7,
                fontSize: { xs: '1rem', md: '1.1rem' },
              }}
            >
              Experience luxury like never before. Premium vehicles at competitive prices.
              Book your perfect ride in seconds.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                component={Link}
                to="/cars"
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  bgcolor: '#0ea5e9',
                  color: 'white',
                  px: 5,
                  py: 1.8,
                  borderRadius: 3,
                  fontSize: '1rem',
                  fontWeight: 700,
                  boxShadow: '0 8px 32px rgba(14, 165, 233, 0.5)',
                  '&:hover': {
                    bgcolor: '#0284c7',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 40px rgba(14, 165, 233, 0.6)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Browse Fleet
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: 'white',
                  px: 5,
                  py: 1.8,
                  borderRadius: 3,
                  fontSize: '1rem',
                  fontWeight: 700,
                  '&:hover': {
                    borderColor: '#0ea5e9',
                    bgcolor: 'rgba(14, 165, 233, 0.15)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Get Started
              </Button>
            </Box>

            {/* Scroll hint */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 30,
                left: { xs: 3, md: 6, lg: 10 },
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: 24,
                  height: 40,
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: 12,
                  display: 'flex',
                  justifyContent: 'center',
                  pt: 1,
                }}
              >
                <Box
                  sx={{
                    width: 4,
                    height: 8,
                    bgcolor: '#0ea5e9',
                    borderRadius: 2,
                    animation: 'scrollBounce 2s infinite',
                    '@keyframes scrollBounce': {
                      '0%, 100%': { transform: 'translateY(0)', opacity: 1 },
                      '50%': { transform: 'translateY(8px)', opacity: 0.5 },
                    },
                  }}
                />
              </Box>
              <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                Scroll
              </Typography>
            </Box>
          </motion.div>
        </Box>

        {/* Stats bar */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            gap: { xs: 4, md: 10 },
            py: 4,
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            zIndex: 2,
          }}
        >
          {[
            { value: '500+', label: 'Premium Cars' },
            { value: '10K+', label: 'Happy Customers' },
            { value: '50+', label: 'Cities' },
            { value: '24/7', label: 'Support' },
          ].map((stat, i) => (
            <Box key={i} sx={{ textAlign: 'center' }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5 }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Featured Cars Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 3, md: 6 }, bgcolor: '#f8fafc' }}>
        <Box sx={{ maxWidth: 1400, mx: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
                Featured Vehicles
              </Typography>
              <Typography variant="body1" sx={{ color: '#64748b', maxWidth: 600, mx: 'auto' }}>
                Discover our handpicked selection of premium vehicles
              </Typography>
            </Box>
          </motion.div>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 4 }}>
            {featuredCars?.slice(0, 6).map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <CarCard car={car} index={index} />
              </motion.div>
            ))}
          </Box>

          <Box sx={{ textAlign: 'center', mt: 8 }}>
            <Button
              component={Link}
              to="/cars"
              variant="outlined"
              size="large"
              endIcon={<ArrowForward />}
              sx={{
                borderColor: '#0ea5e9',
                color: '#0ea5e9',
                px: 5,
                py: 1.5,
                borderRadius: 3,
                '&:hover': { borderColor: '#0284c7', bgcolor: 'rgba(14, 165, 233, 0.05)' },
              }}
            >
              View All Cars
            </Button>
          </Box>
        </Box>
      </Box>

      {/* How It Works Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          px: { xs: 3, md: 6 },
          background: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
                How It Works
              </Typography>
              <Typography variant="body1" sx={{ color: '#64748b' }}>
                Renting your dream car is easier than you think
              </Typography>
            </Box>
          </motion.div>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4 }}>
            {[
              { step: '01', title: 'Choose', desc: 'Browse our premium collection' },
              { step: '02', title: 'Book', desc: 'Select dates and reserve' },
              { step: '03', title: 'Drive', desc: 'Pick up and enjoy' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Box sx={{ textAlign: 'center', p: 4 }}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: 900,
                      color: '#0ea5e9',
                      fontSize: { xs: '3.5rem', md: '4.5rem' },
                      mb: 1,
                    }}
                  >
                    {item.step}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    {item.desc}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: { xs: 10, md: 14 },
          px: { xs: 3, md: 6 },
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: 'white',
              mb: 2,
              fontSize: { xs: '1.75rem', md: '2.5rem' },
            }}
          >
            Ready to Start Your Journey?
          </Typography>
          <Typography variant="body1" sx={{ color: '#94a3b8', mb: 5 }}>
            Join thousands who chose DriveX.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link}
              to="/register"
              variant="contained"
              size="large"
              sx={{
                bgcolor: '#0ea5e9',
                color: 'white',
                px: 5,
                py: 1.8,
                borderRadius: 3,
                fontWeight: 700,
                '&:hover': { bgcolor: '#0284c7' },
              }}
            >
              Get Started
            </Button>
            <Button
              component={Link}
              to="/cars"
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.3)',
                color: 'white',
                px: 5,
                py: 1.8,
                borderRadius: 3,
                '&:hover': { borderColor: '#0ea5e9', bgcolor: 'rgba(14, 165, 233, 0.1)' },
              }}
            >
              Browse Cars
            </Button>
          </Box>
        </motion.div>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: '#0f172a', py: 5, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 3, md: 6 }, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: '#64748b' }}>
            &copy; 2026 DriveX. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default LandingPage;