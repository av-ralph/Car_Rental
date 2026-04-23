import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  useTheme,
  useMediaQuery,
  Divider,
  Avatar,
  Badge,
} from '@mui/material';
import {
  Menu as MenuIcon,
  DirectionsCar,
  Person,
  Logout,
  Dashboard,
  AdminPanelSettings,
  Close,
  CalendarMonth,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Cars', path: '/cars' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <AppBar
        component={motion.header}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        position="fixed"
        sx={{
          background: scrolled
            ? 'rgba(255, 255, 255, 0.85)'
            : 'rgba(255, 255, 255, 0.5)',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(10px)',
          boxShadow: scrolled
            ? '0 4px 30px rgba(0, 0, 0, 0.1)'
            : 'none',
          borderBottom: scrolled ? '1px solid rgba(0, 0, 0, 0.05)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <Toolbar
          sx={{
            justifyContent: 'space-between',
            px: { xs: 2, md: 6 },
            py: 1,
            maxWidth: 1400,
            width: '100%',
            mx: 'auto',
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              gap: 1,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(14, 165, 233, 0.4)',
              }}
            >
              <DirectionsCar sx={{ color: 'white', fontSize: 24 }} />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.5px',
                background: 'linear-gradient(135deg, #0f172a 0%, #0ea5e9 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: { xs: 'none', sm: 'block' },
              }}
            >
              DriveX
            </Typography>
          </Box>

          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.path}
                  component={Link}
                  to={link.path}
                  sx={{
                    color: isActive(link.path) ? '#0ea5e9' : '#64748b',
                    fontWeight: isActive(link.path) ? 600 : 500,
                    fontSize: '0.95rem',
                    px: 2.5,
                    py: 1,
                    borderRadius: 2,
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: isActive(link.path) ? '60%' : '0%',
                      height: 3,
                      background: 'linear-gradient(90deg, #0ea5e9, #38bdf8)',
                      borderRadius: 2,
                      transition: 'width 0.2s ease',
                    },
                    '&:hover': {
                      bgcolor: 'rgba(14, 165, 233, 0.08)',
                      '&::before': {
                        width: '60%',
                      },
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isAuthenticated ? (
              <>
                {!isMobile && (
                  <IconButton
                    onClick={handleMenu}
                    sx={{
                      ml: 1,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                      },
                    }}
                  >
                    <Badge
                      overlap="circular"
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      badgeContent={
                        <Box
                          sx={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            bgcolor: '#22c55e',
                            border: '2px solid white',
                          }}
                        />
                      }
                    >
                      <Avatar
                        sx={{
                          width: 38,
                          height: 38,
                          bgcolor: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
                          background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                          fontWeight: 600,
                          fontSize: '0.95rem',
                        }}
                      >
                        {user?.name?.charAt(0).toUpperCase()}
                      </Avatar>
                    </Badge>
                  </IconButton>
                )}
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                  PaperProps={{
                    sx: {
                      mt: 1.5,
                      minWidth: 200,
                      borderRadius: 2,
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12)',
                      border: '1px solid rgba(0, 0, 0, 0.05)',
                    },
                  }}
                >
                  <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#0f172a' }}>
                      {user?.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.8rem' }}>
                      {user?.email}
                    </Typography>
                  </Box>
                  <Divider />
                  {user?.role === 'ADMIN' && (
                    <MenuItem
                      component={Link}
                      to="/admin"
                      onClick={handleClose}
                      sx={{ gap: 1.5, py: 1.5 }}
                    >
                      <AdminPanelSettings sx={{ color: '#0ea5e9' }} /> Admin Panel
                    </MenuItem>
                  )}
                  <MenuItem
                    component={Link}
                    to="/dashboard"
                    onClick={handleClose}
                    sx={{ gap: 1.5, py: 1.5 }}
                  >
                    <Dashboard sx={{ color: '#0ea5e9' }} /> Dashboard
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ gap: 1.5, py: 1.5, color: '#ef4444' }}>
                    <Logout sx={{ color: '#ef4444' }} /> Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                {!isMobile && (
                  <Button
                    component={Link}
                    to="/login"
                    sx={{
                      color: '#64748b',
                      fontWeight: 500,
                      px: 2.5,
                      '&:hover': {
                        bgcolor: 'rgba(14, 165, 233, 0.08)',
                        color: '#0ea5e9',
                      },
                    }}
                  >
                    Login
                  </Button>
                )}
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                    boxShadow: '0 4px 14px rgba(14, 165, 233, 0.35)',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                    fontWeight: 600,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                      boxShadow: '0 6px 20px rgba(14, 165, 233, 0.45)',
                      transform: 'translateY(-1px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  {isMobile ? 'Sign Up' : 'Get Started'}
                </Button>
              </>
            )}

            {isMobile && (
              <IconButton
                onClick={() => setMobileOpen(true)}
                sx={{
                  color: '#0f172a',
                  '&:hover': { bgcolor: 'rgba(14, 165, 233, 0.1)' },
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: '100%',
            maxWidth: 320,
            background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 1.5,
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <DirectionsCar sx={{ color: 'white', fontSize: 20 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'white' }}>
                DriveX
              </Typography>
            </Box>
            <IconButton onClick={() => setMobileOpen(false)} sx={{ color: 'white' }}>
              <Close />
            </IconButton>
          </Box>

          {isAuthenticated && (
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: 'rgba(255, 255, 255, 0.05)',
                mb: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                    fontWeight: 600,
                  }}
                >
                  {user?.name?.charAt(0).toUpperCase()}
                </Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 600, color: 'white' }}>
                    {user?.name}
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                    {user?.email}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}

          <List sx={{ px: 0 }}>
            {navLinks.map((link) => (
              <ListItem key={link.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    borderRadius: 2,
                    bgcolor: isActive(link.path) ? 'rgba(14, 165, 233, 0.15)' : 'transparent',
                    '&:hover': { bgcolor: 'rgba(14, 165, 233, 0.1)' },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: isActive(link.path) ? 600 : 500,
                      color: isActive(link.path) ? '#0ea5e9' : 'white',
                    }}
                  >
                    {link.label}
                  </Typography>
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

          {isAuthenticated ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {user?.role === 'ADMIN' && (
                <Button
                  fullWidth
                  variant="outlined"
                  component={Link}
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    '&:hover': { borderColor: '#0ea5e9', bgcolor: 'rgba(14, 165, 233, 0.1)' },
                  }}
                  startIcon={<AdminPanelSettings />}
                >
                  Admin Panel
                </Button>
              )}
              <Button
                fullWidth
                variant="outlined"
                component={Link}
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  '&:hover': { borderColor: '#0ea5e9', bgcolor: 'rgba(14, 165, 233, 0.1)' },
                }}
                startIcon={<Dashboard />}
              >
                Dashboard
              </Button>
              <Button
                fullWidth
                variant="contained"
                color="error"
                onClick={handleLogout}
                startIcon={<Logout />}
              >
                Logout
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Button
                fullWidth
                variant="outlined"
                component={Link}
                to="/login"
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  '&:hover': { borderColor: '#0ea5e9', bgcolor: 'rgba(14, 165, 233, 0.1)' },
                }}
              >
                Login
              </Button>
              <Button
                fullWidth
                variant="contained"
                component={Link}
                to="/register"
                onClick={() => setMobileOpen(false)}
                sx={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                  boxShadow: '0 4px 14px rgba(14, 165, 233, 0.35)',
                }}
              >
                Sign Up
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>

      <Toolbar />
    </>
  );
};

export default Navbar;