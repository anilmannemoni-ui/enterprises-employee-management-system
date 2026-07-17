import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box, Drawer, AppBar, Toolbar, Typography, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, IconButton, Avatar,
  Menu, MenuItem, Divider, Badge, Tooltip, Chip
} from '@mui/material';
import {
  Dashboard, People, Business, AdminPanelSettings,
  AttachMoney, EventNote, HowToReg, Assessment, Analytics,
  Notifications, Menu as MenuIcon, ChevronLeft, Logout, AccountCircle
} from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';

const DRAWER_WIDTH = 260;

const navItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/admin' },
  { label: 'Employees', icon: <People />, path: '/admin/employees' },
  { label: 'Departments', icon: <Business />, path: '/admin/departments' },
  { label: 'Roles', icon: <AdminPanelSettings />, path: '/admin/roles' },
  { label: 'Salary', icon: <AttachMoney />, path: '/admin/salary' },
  { label: 'Leave Approval', icon: <EventNote />, path: '/admin/leave' },
  { label: 'Attendance', icon: <HowToReg />, path: '/admin/attendance' },
  { label: 'Reports', icon: <Assessment />, path: '/admin/reports' },
  { label: 'Analytics', icon: <Analytics />, path: '/admin/analytics' },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: open ? DRAWER_WIDTH : 72,
          flexShrink: 0,
          transition: 'width 0.25s',
          '& .MuiDrawer-paper': {
            width: open ? DRAWER_WIDTH : 72,
            transition: 'width 0.25s',
            overflow: 'hidden',
            bgcolor: 'background.paper',
            borderRight: '1px solid rgba(255,255,255,0.06)',
          },
        }}
      >
        {/* Logo */}
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, minHeight: 64 }}>
          <Box sx={{
            width: 38, height: 38, borderRadius: 2,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0
          }}>
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>E</Typography>
          </Box>
          {open && (
            <Box>
              <Typography variant="subtitle1" fontWeight={700} noWrap>EEMS Admin</Typography>
              <Chip label="Administrator" size="small" color="primary" sx={{ height: 18, fontSize: 10 }} />
            </Box>
          )}
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />

        {/* Nav Items */}
        <List sx={{ px: 1, py: 1, flex: 1 }}>
          {navItems.map(({ label, icon, path }) => {
            const active = location.pathname === path || (path !== '/admin' && location.pathname.startsWith(path));
            return (
              <ListItem key={path} disablePadding sx={{ mb: 0.5 }}>
                <Tooltip title={!open ? label : ''} placement="right">
                  <ListItemButton
                    onClick={() => navigate(path)}
                    sx={{
                      borderRadius: 2,
                      bgcolor: active ? 'primary.main' : 'transparent',
                      color: active ? '#fff' : 'text.secondary',
                      '&:hover': { bgcolor: active ? 'primary.dark' : 'rgba(255,255,255,0.05)' },
                      minHeight: 44,
                    }}
                  >
                    <ListItemIcon sx={{ color: 'inherit', minWidth: open ? 40 : 'auto' }}>
                      {icon}
                    </ListItemIcon>
                    {open && <ListItemText primary={label} primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }} />}
                  </ListItemButton>
                </Tooltip>
              </ListItem>
            );
          })}
        </List>

        {/* Collapse button */}
        <Box sx={{ p: 1 }}>
          <Divider sx={{ mb: 1, borderColor: 'rgba(255,255,255,0.06)' }} />
          <ListItemButton onClick={() => setOpen(!open)} sx={{ borderRadius: 2, justifyContent: open ? 'flex-start' : 'center' }}>
            <ListItemIcon sx={{ minWidth: open ? 40 : 'auto' }}>
              {open ? <ChevronLeft /> : <MenuIcon />}
            </ListItemIcon>
            {open && <ListItemText primary="Collapse" primaryTypographyProps={{ fontSize: 13 }} />}
          </ListItemButton>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top Bar */}
        <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.06)', bgcolor: 'background.paper' }}>
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight={600}>
              Enterprise Employee Management
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton color="inherit">
                <Badge badgeContent={3} color="error"><Notifications /></Badge>
              </IconButton>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 14 }}>
                  {user?.username?.charAt(0).toUpperCase()}
                </Avatar>
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        {/* User Menu */}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
          <MenuItem disabled><Typography variant="body2">{user?.username}</Typography></MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}><Logout fontSize="small" sx={{ mr: 1 }} />Logout</MenuItem>
        </Menu>

        {/* Page Content */}
        <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;
