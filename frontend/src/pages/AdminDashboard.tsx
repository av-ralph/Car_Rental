import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Switch,
  FormControlLabel,
  CircularProgress,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  DirectionsCar,
  Edit,
  Delete,
  Add,
  CalendarMonth,
  CheckCircle,
  Cancel,
  Dashboard,
  People,
  Logout,
  Menu,
  TrendingUp,
  AttachMoney,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { useCars, useCreateCar, useUpdateCar, useDeleteCar } from '../hooks/useCars';
import { useBookings, useUpdateBookingStatus } from '../hooks/useBookings';
import { useToast } from '../components/Toast';
import { Car, CarFormData } from '../types';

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

const carSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  brand: z.string().min(1, 'Brand is required'),
  pricePerDay: z.number().min(1, 'Price must be at least 1'),
  image: z.string().url('Invalid URL').optional().or(z.literal('')),
  available: z.boolean(),
});

type CarFormInputs = z.infer<typeof carSchema>;

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, index: 0 },
  { text: 'Cars', icon: <DirectionsCar />, index: 1 },
  { text: 'Bookings', icon: <CalendarMonth />, index: 2 },
];

const AdminDashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const toast = useToast();
  const [tabValue, setTabValue] = useState(0);
  const [carDialogOpen, setCarDialogOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: cars, isLoading: carsLoading } = useCars();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();
  const createCar = useCreateCar();
  const updateCar = useUpdateCar();
  const deleteCar = useDeleteCar();
  const updateBookingStatus = useUpdateBookingStatus();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CarFormInputs>({
    resolver: zodResolver(carSchema),
    defaultValues: {
      available: true,
    },
  });

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const openCarDialog = (car?: Car) => {
    if (car) {
      setSelectedCar(car);
      reset({
        name: car.name,
        brand: car.brand,
        pricePerDay: car.pricePerDay,
        image: car.image || '',
        available: car.available,
      });
    } else {
      setSelectedCar(null);
      reset({
        name: '',
        brand: '',
        pricePerDay: 0,
        image: '',
        available: true,
      });
    }
    setCarDialogOpen(true);
  };

  const closeCarDialog = () => {
    setCarDialogOpen(false);
    setSelectedCar(null);
    reset({
      name: '',
      brand: '',
      pricePerDay: 0,
      image: '',
      available: true,
    });
  };

  const onSubmitCar = async (data: CarFormInputs) => {
    try {
      const carData: CarFormData = {
        ...data,
        image: data.image || '',
      };
      if (selectedCar) {
        await updateCar.mutateAsync({ id: String(selectedCar.id), data: carData });
        toast.success('Car updated successfully');
      } else {
        await createCar.mutateAsync(carData);
        toast.success('Car created successfully');
      }
      closeCarDialog();
    } catch {
      toast.error('Operation failed. Please try again.');
    }
  };

  const handleDeleteCar = async (carId: number) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await deleteCar.mutateAsync(String(carId));
        toast.success('Car deleted successfully');
      } catch {
        toast.error('Failed to delete car');
      }
    }
  };

  const handleUpdateStatus = async (bookingId: number, status: string) => {
    try {
      await updateBookingStatus.mutateAsync({ id: String(bookingId), status });
      toast.success(`Booking ${status.toLowerCase()} successfully`);
    } catch {
      toast.error('Failed to update booking');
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
      default:
        return 'default';
    }
  };

  const totalRevenue = bookings?.reduce((sum, b) => sum + b.totalPrice, 0) || 0;
  const pendingCount = bookings?.filter((b) => b.status === 'PENDING').length || 0;
  const confirmedCount = bookings?.filter((b) => b.status === 'CONFIRMED').length || 0;
  const availableCars = cars?.filter((c) => c.available).length || 0;

  const stats = [
    { 
      title: 'Total Cars', 
      value: cars?.length || 0, 
      icon: <DirectionsCar />, 
      color: '#0ea5e9',
      bg: 'rgba(14, 165, 233, 0.1)'
    },
    { 
      title: 'Total Bookings', 
      value: bookings?.length || 0, 
      icon: <CalendarMonth />, 
      color: '#8b5cf6',
      bg: 'rgba(139, 92, 246, 0.1)'
    },
    { 
      title: 'Confirmed', 
      value: confirmedCount, 
      icon: <CheckCircle />, 
      color: '#22c55e',
      bg: 'rgba(34, 197, 94, 0.1)'
    },
    { 
      title: 'Pending', 
      value: pendingCount, 
      icon: <TrendingUp />, 
      color: '#f59e0b',
      bg: 'rgba(245, 158, 11, 0.1)'
    },
  ];

  const revenueStats = [
    { title: 'Total Revenue', value: `₱${totalRevenue.toLocaleString()}`, icon: <AttachMoney />, color: '#22c55e' },
  ];

  const drawer = (
    <Box sx={{ overflow: 'auto' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: '#0ea5e9', width: 40, height: 40 }}>
          <DirectionsCar />
        </Avatar>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
            DriveX
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b' }}>
            Admin Panel
          </Typography>
        </Box>
      </Box>
      <Divider />
      <List sx={{ px: 2, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              selected={tabValue === item.index}
              onClick={() => setTabValue(item.index)}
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
                  color: tabValue === item.index ? '#0ea5e9' : 'inherit'
                }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ mt: 'auto' }} />
      <List sx={{ px: 2, py: 2 }}>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2 }}>
            <ListItemIcon sx={{ color: '#64748b', minWidth: 40 }}>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', bgcolor: '#f1f5f9', minHeight: '100vh' }}>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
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
              Welcome back, {user?.name || 'Admin'}
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b' }}>
              Here's what's happening with your fleet today.
            </Typography>
          </Box>
          <IconButton
            onClick={handleDrawerToggle}
            sx={{ display: { sm: 'none' } }}
          >
            <Menu />
          </IconButton>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                      {stat.title}
                    </Typography>
                    <Box sx={{ p: 1, borderRadius: 2, bgcolor: stat.bg }}>
                      {React.cloneElement(stat.icon, { sx: { fontSize: 20, color: stat.color } })}
                    </Box>
                  </Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stat.value}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Revenue Card */}
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0', mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="body2" sx={{ color: '#64748b', mb: 1 }}>
                Total Revenue
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, color: '#22c55e' }}>
                ₱{totalRevenue.toLocaleString()}
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.1)', width: 56, height: 56 }}>
              <AttachMoney sx={{ fontSize: 28, color: '#22c55e' }} />
            </Avatar>
          </Box>
        </Paper>

        {/* Tabs */}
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
                fontSize: '1rem',
              },
            }}
          >
            <Tab label="Cars Management" icon={<DirectionsCar />} iconPosition="start" />
            <Tab label="Bookings Management" icon={<CalendarMonth />} iconPosition="start" />
          </Tabs>

          {/* Cars Tab */}
          <TabPanel value={tabValue} index={0}>
            <Box sx={{ p: 2 }}>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => openCarDialog()}
                sx={{
                  bgcolor: '#0ea5e9',
                  '&:hover': { bgcolor: '#0284c7' },
                }}
              >
                Add New Car
              </Button>
            </Box>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 600 }}>Car</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Brand</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Price/Day</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {carsLoading ? (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                        <CircularProgress />
                      </TableCell>
                    </TableRow>
                  ) : cars?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                        <Typography sx={{ color: '#64748b' }}>No cars yet. Add your first car!</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    cars?.map((car) => (
                      <TableRow key={car.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar
                              variant="rounded"
                              src={car.image}
                              sx={{ width: 60, height: 60 }}
                            >
                              <DirectionsCar />
                            </Avatar>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                              {car.name}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{car.brand}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>₱{car.pricePerDay.toLocaleString()}</TableCell>
                        <TableCell>
                          <Chip
                            label={car.available ? 'Available' : 'Unavailable'}
                            color={car.available ? 'success' : 'error'}
                            size="small"
                            sx={{ fontWeight: 500 }}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <IconButton
                            onClick={() => openCarDialog(car)}
                            sx={{ color: '#0ea5e9' }}
                          >
                            <Edit />
                          </IconButton>
                          <IconButton
                            onClick={() => handleDeleteCar(car.id)}
                            sx={{ color: '#ef4444' }}
                          >
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Bookings Tab */}
          <TabPanel value={tabValue} index={1}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Car</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Dates</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Total</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }} align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {bookingsLoading ? (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                        <CircularProgress />
                      </TableCell>
                    </TableRow>
                  ) : bookings?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                        <Typography sx={{ color: '#64748b' }}>No bookings yet</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    bookings?.map((booking) => (
                      <TableRow key={booking.id} hover>
                        <TableCell>#{booking.id}</TableCell>
                        <TableCell>{booking.car?.name}</TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {booking.user?.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {booking.user?.email}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {format(new Date(booking.startDate), 'MMM dd')} -{' '}
                          {format(new Date(booking.endDate), 'MMM dd, yyyy')}
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>₱{booking.totalPrice.toLocaleString()}</TableCell>
                        <TableCell>
                          <Chip
                            label={booking.status}
                            color={getStatusColor(booking.status) as 'success' | 'warning' | 'info' | 'error' | 'default'}
                            size="small"
                            sx={{ fontWeight: 500 }}
                          />
                        </TableCell>
                        <TableCell align="right">
                          {booking.status === 'PENDING' && (
                            <>
                              <IconButton
                                color="success"
                                onClick={() => handleUpdateStatus(booking.id, 'CONFIRMED')}
                                sx={{ mr: 1 }}
                              >
                                <CheckCircle />
                              </IconButton>
                              <IconButton
                                color="error"
                                onClick={() => handleUpdateStatus(booking.id, 'CANCELLED')}
                              >
                                <Cancel />
                              </IconButton>
                            </>
                          )}
                          {booking.status === 'CONFIRMED' && (
                            <Button
                              size="small"
                              color="error"
                              onClick={() => handleUpdateStatus(booking.id, 'CANCELLED')}
                            >
                              Cancel
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>
        </Paper>
      </Box>

      {/* Car Dialog */}
      <Dialog open={carDialogOpen} onClose={closeCarDialog} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>
          {selectedCar ? 'Edit Car' : 'Add New Car'}
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit(onSubmitCar)} sx={{ pt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  {...register('name')}
                  fullWidth
                  label="Car Name"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('brand')}
                  fullWidth
                  label="Brand"
                  error={!!errors.brand}
                  helperText={errors.brand?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('pricePerDay', { valueAsNumber: true })}
                  fullWidth
                  type="number"
                  label="Price Per Day"
                  error={!!errors.pricePerDay}
                  helperText={errors.pricePerDay?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('image')}
                  fullWidth
                  label="Image URL"
                  placeholder="https://..."
                  error={!!errors.image}
                  helperText={errors.image?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch {...register('available')} defaultChecked={selectedCar?.available ?? true} />
                  }
                  label="Available for rental"
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={closeCarDialog} sx={{ color: '#64748b' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit(onSubmitCar)}
            disabled={createCar.isPending || updateCar.isPending}
            sx={{ bgcolor: '#0ea5e9', '&:hover': { bgcolor: '#0284c7' } }}
          >
            {createCar.isPending || updateCar.isPending ? (
              <CircularProgress size={24} />
            ) : selectedCar ? (
              'Update Car'
            ) : (
              'Add Car'
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminDashboard;