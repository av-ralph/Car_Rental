import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  Tabs,
  Tab,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  Avatar,
  IconButton,
  Menu,
} from '@mui/material';
import {
  DirectionsCar,
  CalendarMonth,
  Cancel,
  Info,
  Dashboard,
  Person,
  Logout,
  Menu as MenuIcon,
  Home,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useUserBookings, useCancelBooking } from '../hooks/useBookings';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { Booking } from '../types';

const drawerWidth = 260;

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
  <Box role="tabpanel" hidden={value !== index} sx={{ py: 3 }}>
    {value === index && children}
  </Box>
);

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, index: 0 },
  { text: 'My Bookings', icon: <CalendarMonth />, index: 1 },
  { text: 'Browse Cars', icon: <DirectionsCar />, index: 2 },
];

const UserDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const toast = useToast();
  const { data: bookings } = useUserBookings();
  const cancelBooking = useCancelBooking();
  const [tabValue, setTabValue] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleMobileToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleCancelBooking = async (bookingId: number) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking.mutateAsync(String(bookingId));
        toast.success('Booking cancelled successfully');
      } catch {
        toast.error('Failed to cancel booking. Please try again.');
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return 'success';
      case 'PENDING':
        return 'warning';
      case 'CANCELLED':
        return 'error';
      case 'COMPLETED':
        return 'info';
      default:
        return 'default';
    }
  };

  const activeBookings = bookings?.filter((b) => b.status === 'PENDING' || b.status === 'CONFIRMED') || [];
  const pastBookings = bookings?.filter((b) => b.status === 'COMPLETED' || b.status === 'CANCELLED') || [];
  const totalSpent = bookings?.reduce((sum, b) => sum + b.totalPrice, 0) || 0;

  const stats = [
    { label: 'Total Bookings', value: bookings?.length || 0, color: '#0ea5e9' },
    { label: 'Active', value: activeBookings.length, color: '#22c55e' },
    { label: 'Completed', value: pastBookings.length, color: '#8b5cf6' },
  ];

  const BookingCard: React.FC<{ booking: Booking }> = ({ booking }) => (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: '1px solid #e2e8f0',
        mb: 2,
      }}
    >
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={3}>
          <Box
            component="img"
            src={booking.car?.image || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=200'}
            alt={booking.car?.name}
            sx={{
              width: '100%',
              height: 120,
              borderRadius: 2,
              objectFit: 'cover',
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            {booking.car?.name}
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', mb: 1 }}>
            {booking.car?.brand}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <CalendarMonth sx={{ fontSize: 18, color: '#64748b' }} />
            <Typography variant="body2" sx={{ color: '#64748b' }}>
              {format(new Date(booking.startDate), 'MMM dd, yyyy')} -{' '}
              {format(new Date(booking.endDate), 'MMM dd, yyyy')}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#0ea5e9' }}>
            Total: ₱{booking.totalPrice.toLocaleString()}
          </Typography>
        </Grid>
        <Grid item xs={12} sm={3} sx={{ textAlign: 'right' }}>
          <Chip
            label={booking.status}
            color={getStatusColor(booking.status) as 'success' | 'warning' | 'info' | 'error' | 'default'}
            size="small"
            sx={{ mb: 2, fontWeight: 600 }}
          />
          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            {booking.status !== 'CANCELLED' && booking.status !== 'COMPLETED' && (
              <>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Info />}
                  component={Link}
                  to={`/cars/${booking.carId}`}
                  sx={{ borderColor: '#e2e8f0', color: '#64748b' }}
                >
                  View
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  color="error"
                  startIcon={<Cancel />}
                  onClick={() => handleCancelBooking(booking.id)}
                  disabled={cancelBooking.isPending}
                >
                  Cancel
                </Button>
              </>
            )}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );

  const handleMenuClick = (index: number) => {
    if (index === 2) {
      navigate('/cars');
    }
  };

  const drawer = (
    <Box sx={{ overflow: 'auto' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: '#0ea5e9', width: 40, height: 40 }}>
          <Person />
        </Avatar>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
            {user?.name}
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b' }}>
            {user?.email}
          </Typography>
        </Box>
      </Box>
      <Divider />
      <List sx={{ px: 2, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              selected={tabValue === item.index}
              onClick={() => handleMenuClick(item.index)}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': {
                  bgcolor: 'rgba(14, 165, 233, 0.1)',
                  '&:hover': { bgcolor: 'rgba(14, 165, 233, 0.15)' },
                },
              }}
            >
              <ListItemIcon sx={{ color: tabValue === item.index ? '#0ea5e9' : '#64748b', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: tabValue === item.index ? 600 : 400,
                  color: tabValue === item.index ? '#0ea5e9' : 'inherit',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List sx={{ px: 2, py: 2 }}>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2 }}>
            <ListItemIcon sx={{ color: '#ef4444', minWidth: 40 }}>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" primaryTypographyProps={{ color: '#ef4444' }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', bgcolor: '#f1f5f9', minHeight: '100vh' }}>
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleMobileToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}>
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Welcome back, {user?.name}!
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b' }}>
              Here's your booking overview.
            </Typography>
          </Box>
          <IconButton onClick={handleMobileToggle} sx={{ display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 1 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color }}>
                    {stat.value}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Bookings */}
        <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            sx={{
              borderBottom: '1px solid #e2e8f0',
              px: 2,
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
              },
            }}
          >
            <Tab label="Active Bookings" />
            <Tab label="Past Bookings" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {activeBookings.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <DirectionsCar sx={{ fontSize: 64, color: '#cbd5e1', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#64748b', mb: 2 }}>
                  No active bookings
                </Typography>
                <Button
                  component={Link}
                  to="/cars"
                  variant="contained"
                  sx={{ bgcolor: '#0ea5e9', '&:hover': { bgcolor: '#0284c7' } }}
                >
                  Browse Cars
                </Button>
              </Box>
            ) : (
              <Box sx={{ p: 2 }}>
                {activeBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </Box>
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            {pastBookings.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <DirectionsCar sx={{ fontSize: 64, color: '#cbd5e1', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#64748b' }}>
                  No past bookings
                </Typography>
              </Box>
            ) : (
              <Box sx={{ p: 2 }}>
                {pastBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </Box>
            )}
          </TabPanel>
        </Paper>
      </Box>
    </Box>
  );
};

export default UserDashboard;