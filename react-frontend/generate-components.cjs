const fs = require('fs');
const path = require('path');

const dirs = [
  'src/layouts',
  'src/pages',
  'src/components/common',
  'src/components/charts'
];

const files = {
  'src/layouts/HRLayout.jsx': `import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, IconButton, Avatar, Menu, MenuItem, Divider, Badge, Tooltip, Chip } from '@mui/material';
import { Dashboard, People, PersonAdd, AssignmentTurnedIn, Star, AttachMoney, TrendingUp, Menu as MenuIcon, ChevronLeft, Logout, Notifications } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';

const DRAWER_WIDTH = 260;
const navItems = [
  { label: 'Employee Records', icon: <People />, path: '/hr/records' },
  { label: 'Recruitment', icon: <PersonAdd />, path: '/hr/recruitment' },
  { label: 'Onboarding', icon: <AssignmentTurnedIn />, path: '/hr/onboarding' },
  { label: 'Performance', icon: <Star />, path: '/hr/performance' },
  { label: 'Payroll', icon: <AttachMoney />, path: '/hr/payroll' },
  { label: 'Promotions', icon: <TrendingUp />, path: '/hr/promotions' },
];

const HRLayout = () => {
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
      <Drawer variant="permanent" sx={{ width: open ? DRAWER_WIDTH : 72, flexShrink: 0, '& .MuiDrawer-paper': { width: open ? DRAWER_WIDTH : 72, transition: 'width 0.25s', overflow: 'hidden', bgcolor: 'background.paper', borderRight: '1px solid rgba(255,255,255,0.06)' } }}>
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, minHeight: 64 }}>
          <Box sx={{ width: 38, height: 38, borderRadius: 2, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>E</Typography>
          </Box>
          {open && (
            <Box>
              <Typography variant="subtitle1" fontWeight={700} noWrap>EEMS HR</Typography>
              <Chip label="HR Manager" size="small" color="primary" sx={{ height: 18, fontSize: 10 }} />
            </Box>
          )}
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
        <List sx={{ px: 1, py: 1, flex: 1 }}>
          {navItems.map(({ label, icon, path }) => {
            const active = location.pathname.startsWith(path);
            return (
              <ListItem key={path} disablePadding sx={{ mb: 0.5 }}>
                <Tooltip title={!open ? label : ''} placement="right">
                  <ListItemButton onClick={() => navigate(path)} sx={{ borderRadius: 2, bgcolor: active ? 'primary.main' : 'transparent', color: active ? '#fff' : 'text.secondary', '&:hover': { bgcolor: active ? 'primary.dark' : 'rgba(255,255,255,0.05)' }, minHeight: 44 }}>
                    <ListItemIcon sx={{ color: 'inherit', minWidth: open ? 40 : 'auto' }}>{icon}</ListItemIcon>
                    {open && <ListItemText primary={label} primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }} />}
                  </ListItemButton>
                </Tooltip>
              </ListItem>
            );
          })}
        </List>
        <Box sx={{ p: 1 }}>
          <Divider sx={{ mb: 1, borderColor: 'rgba(255,255,255,0.06)' }} />
          <ListItemButton onClick={() => setOpen(!open)} sx={{ borderRadius: 2, justifyContent: open ? 'flex-start' : 'center' }}>
            <ListItemIcon sx={{ minWidth: open ? 40 : 'auto' }}>{open ? <ChevronLeft /> : <MenuIcon />}</ListItemIcon>
            {open && <ListItemText primary="Collapse" primaryTypographyProps={{ fontSize: 13 }} />}
          </ListItemButton>
        </Box>
      </Drawer>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.06)', bgcolor: 'background.paper' }}>
          <Toolbar sx={{ justifyContent: 'flex-end' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton color="inherit"><Badge badgeContent={0} color="error"><Notifications /></Badge></IconButton>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}><Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 14 }}>{user?.username?.charAt(0).toUpperCase()}</Avatar></IconButton>
            </Box>
          </Toolbar>
        </AppBar>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
          <MenuItem disabled><Typography variant="body2">{user?.username}</Typography></MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}><Logout fontSize="small" sx={{ mr: 1 }} />Logout</MenuItem>
        </Menu>
        <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}><Outlet /></Box>
      </Box>
    </Box>
  );
};
export default HRLayout;`,
  'src/layouts/EmployeeLayout.jsx': `import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, IconButton, Avatar, Menu, MenuItem, Divider, Badge, Tooltip, Chip } from '@mui/material';
import { Dashboard, AccountCircle, HowToReg, EventNote, Receipt, CalendarMonth, Menu as MenuIcon, ChevronLeft, Logout, Notifications } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';

const DRAWER_WIDTH = 260;
const navItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/employee' },
  { label: 'My Profile', icon: <AccountCircle />, path: '/employee/profile' },
  { label: 'Attendance', icon: <HowToReg />, path: '/employee/attendance' },
  { label: 'Apply Leave', icon: <EventNote />, path: '/employee/leave' },
  { label: 'Salary Slips', icon: <Receipt />, path: '/employee/salary' },
  { label: 'Holidays', icon: <CalendarMonth />, path: '/employee/holidays' },
  { label: 'Notifications', icon: <Notifications />, path: '/employee/notifications' },
];

const EmployeeLayout = () => {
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
      <Drawer variant="permanent" sx={{ width: open ? DRAWER_WIDTH : 72, flexShrink: 0, '& .MuiDrawer-paper': { width: open ? DRAWER_WIDTH : 72, transition: 'width 0.25s', overflow: 'hidden', bgcolor: 'background.paper', borderRight: '1px solid rgba(255,255,255,0.06)' } }}>
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, minHeight: 64 }}>
          <Box sx={{ width: 38, height: 38, borderRadius: 2, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>E</Typography>
          </Box>
          {open && (
            <Box>
              <Typography variant="subtitle1" fontWeight={700} noWrap>EEMS Portal</Typography>
              <Chip label="Employee" size="small" color="primary" sx={{ height: 18, fontSize: 10 }} />
            </Box>
          )}
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
        <List sx={{ px: 1, py: 1, flex: 1 }}>
          {navItems.map(({ label, icon, path }) => {
            const active = location.pathname === path || (path !== '/employee' && location.pathname.startsWith(path));
            return (
              <ListItem key={path} disablePadding sx={{ mb: 0.5 }}>
                <Tooltip title={!open ? label : ''} placement="right">
                  <ListItemButton onClick={() => navigate(path)} sx={{ borderRadius: 2, bgcolor: active ? 'primary.main' : 'transparent', color: active ? '#fff' : 'text.secondary', '&:hover': { bgcolor: active ? 'primary.dark' : 'rgba(255,255,255,0.05)' }, minHeight: 44 }}>
                    <ListItemIcon sx={{ color: 'inherit', minWidth: open ? 40 : 'auto' }}>{icon}</ListItemIcon>
                    {open && <ListItemText primary={label} primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }} />}
                  </ListItemButton>
                </Tooltip>
              </ListItem>
            );
          })}
        </List>
        <Box sx={{ p: 1 }}>
          <Divider sx={{ mb: 1, borderColor: 'rgba(255,255,255,0.06)' }} />
          <ListItemButton onClick={() => setOpen(!open)} sx={{ borderRadius: 2, justifyContent: open ? 'flex-start' : 'center' }}>
            <ListItemIcon sx={{ minWidth: open ? 40 : 'auto' }}>{open ? <ChevronLeft /> : <MenuIcon />}</ListItemIcon>
            {open && <ListItemText primary="Collapse" primaryTypographyProps={{ fontSize: 13 }} />}
          </ListItemButton>
        </Box>
      </Drawer>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.06)', bgcolor: 'background.paper' }}>
          <Toolbar sx={{ justifyContent: 'flex-end' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton color="inherit"><Badge badgeContent={0} color="error"><Notifications /></Badge></IconButton>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}><Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 14 }}>{user?.username?.charAt(0).toUpperCase()}</Avatar></IconButton>
            </Box>
          </Toolbar>
        </AppBar>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
          <MenuItem disabled><Typography variant="body2">{user?.username}</Typography></MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}><Logout fontSize="small" sx={{ mr: 1 }} />Logout</MenuItem>
        </Menu>
        <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}><Outlet /></Box>
      </Box>
    </Box>
  );
};
export default EmployeeLayout;`,
  'src/pages/LoginPage.jsx': `import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, InputAdornment, IconButton, Alert, CircularProgress, Paper } from '@mui/material';
import { AccountCircle, Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', data);
      login(response.data.token);
      
      const role = response.data.roles ? response.data.roles[0] : 'EMPLOYEE';
      if (role === 'ADMIN') navigate('/admin');
      else if (role === 'HR') navigate('/hr');
      else navigate('/employee');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(45deg, #0f172a 30%, #1e1b4b 90%)', p: 2 }}>
      <Paper elevation={24} sx={{ p: 4, width: '100%', maxWidth: 420, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Box sx={{ width: 48, height: 48, borderRadius: 2, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 24 }}>E</Typography>
          </Box>
          <Typography variant="h5" fontWeight={700} gutterBottom>Enterprise EMS</Typography>
          <Typography variant="body2" color="text.secondary">Sign in to your account</Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField fullWidth margin="normal" label="Username" {...register('username', { required: 'Username is required' })} error={!!errors.username} helperText={errors.username?.message} InputProps={{ startAdornment: <InputAdornment position="start"><AccountCircle /></InputAdornment> }} />
          <TextField fullWidth margin="normal" label="Password" type={showPassword ? 'text' : 'password'} {...register('password', { required: 'Password is required' })} error={!!errors.password} helperText={errors.password?.message} InputProps={{ startAdornment: <InputAdornment position="start"><Lock /></InputAdornment>, endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)} edge="end">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> }} sx={{ mb: 3 }} />
          
          <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ py: 1.5, fontSize: 16, fontWeight: 600, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};
export default LoginPage;`,
  'src/pages/NotFoundPage.jsx': `import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
      <Typography variant="h1" fontWeight={800} sx={{ background: 'linear-gradient(135deg, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 2 }}>404</Typography>
      <Typography variant="h5" color="text.secondary" gutterBottom>Page Not Found</Typography>
      <Button variant="contained" onClick={() => navigate('/login')} sx={{ mt: 4 }}>Go to Login</Button>
    </Box>
  );
};
export default NotFoundPage;`,
  'src/pages/UnauthorizedPage.jsx': `import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Lock } from '@mui/icons-material';

const UnauthorizedPage = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
      <Lock sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
      <Typography variant="h4" fontWeight={700} gutterBottom>403 - Access Denied</Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>You don't have permission to access this resource.</Typography>
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mt: 4 }}>Go Back</Button>
    </Box>
  );
};
export default UnauthorizedPage;`,
  'src/components/common/StatCard.jsx': `import { Box, Typography, Paper } from '@mui/material';

const StatCard = ({ title, value, icon, color = '#6366f1', subtitle }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: \`0 8px 25px \${color}30\` }, position: 'relative', overflow: 'hidden' }}>
    <Box sx={{ position: 'absolute', top: -10, right: -10, opacity: 0.1, fontSize: 80, color }}>{icon}</Box>
    <Typography variant="body2" color="text.secondary" gutterBottom>{title}</Typography>
    <Typography variant="h4" fontWeight={700} sx={{ color }}>{value}</Typography>
    {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
  </Paper>
);
export default StatCard;`,
  'src/components/common/DataTable.jsx': `import { useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, TextField, InputAdornment, Box, LinearProgress, IconButton } from '@mui/material';
import { Search, SentimentDissatisfied, Edit, Delete, Visibility } from '@mui/icons-material';

const DataTable = ({ columns, rows = [], loading = false, onEdit, onDelete, onView }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const filteredRows = rows.filter(row => 
    Object.values(row).some(val => String(val).toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', borderRadius: 2, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <Box sx={{ p: 2 }}>
        <TextField size="small" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} sx={{ width: 300 }} />
      </Box>
      {loading && <LinearProgress />}
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.field} sx={{ bgcolor: 'rgba(99,102,241,0.1)', fontWeight: 600 }}>{col.headerName}</TableCell>
              ))}
              {(onEdit || onDelete || onView) && <TableCell sx={{ bgcolor: 'rgba(99,102,241,0.1)', fontWeight: 600, align: 'right' }}>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.length === 0 && !loading ? (
              <TableRow>
                <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 5 }}>
                  <SentimentDissatisfied sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
                  <div>No records found</div>
                </TableCell>
              </TableRow>
            ) : (
              filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => (
                <TableRow hover role="checkbox" tabIndex={-1} key={row.id || i}>
                  {columns.map((col) => (
                    <TableCell key={col.field}>
                      {col.renderCell ? col.renderCell(row) : row[col.field]}
                    </TableCell>
                  ))}
                  {(onEdit || onDelete || onView) && (
                    <TableCell align="right">
                      {onView && <IconButton size="small" color="primary" onClick={() => onView(row)}><Visibility fontSize="small" /></IconButton>}
                      {onEdit && <IconButton size="small" color="info" onClick={() => onEdit(row)}><Edit fontSize="small" /></IconButton>}
                      {onDelete && <IconButton size="small" color="error" onClick={() => onDelete(row)}><Delete fontSize="small" /></IconButton>}
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination rowsPerPageOptions={[5, 10, 25]} component="div" count={filteredRows.length} rowsPerPage={rowsPerPage} page={page} onPageChange={handleChangePage} onRowsPerPageChange={handleChangeRowsPerPage} />
    </Paper>
  );
};
export default DataTable;`,
  'src/components/common/ConfirmDialog.jsx': `import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, Slide } from '@mui/material';
import { Warning } from '@mui/icons-material';
import { forwardRef } from 'react';

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const ConfirmDialog = ({ open, onClose, onConfirm, title = 'Confirm Action', message = 'Are you sure?', confirmText = 'Confirm', severity = 'warning' }) => (
  <Dialog open={open} onClose={onClose} TransitionComponent={Transition} PaperProps={{ sx: { borderRadius: 3, bgcolor: 'background.paper' } }}>
    <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Warning color={severity} /> {title}
    </DialogTitle>
    <DialogContent><DialogContentText>{message}</DialogContentText></DialogContent>
    <DialogActions sx={{ p: 2 }}>
      <Button onClick={onClose} variant="outlined">Cancel</Button>
      <Button onClick={onConfirm} variant="contained" color={severity}>{confirmText}</Button>
    </DialogActions>
  </Dialog>
);
export default ConfirmDialog;`,
  'src/components/common/PageHeader.jsx': `import { Box, Typography, Divider } from '@mui/material';

const PageHeader = ({ title, subtitle, action }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
      <Box>
        <Typography variant="h4" fontWeight={700}>{title}</Typography>
        {subtitle && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{subtitle}</Typography>}
      </Box>
      {action}
    </Box>
    <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
  </Box>
);
export default PageHeader;`,
  'src/components/common/LoadingOverlay.jsx': `import { Box, CircularProgress, Typography } from '@mui/material';
const LoadingOverlay = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400, gap: 2 }}>
    <CircularProgress size={48} />
    <Typography color="text.secondary">Loading...</Typography>
  </Box>
);
export default LoadingOverlay;`,
  'src/components/common/SnackbarNotification.jsx': `import { Snackbar, Alert, Slide } from '@mui/material';
const SnackbarNotification = ({ open, message, severity = 'success', onClose }) => (
  <Snackbar open={open} autoHideDuration={4000} onClose={onClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} TransitionComponent={Slide}>
    <Alert onClose={onClose} severity={severity} variant="filled" sx={{ borderRadius: 2, width: '100%' }}>{message}</Alert>
  </Snackbar>
);
export default SnackbarNotification;`,
  'src/components/charts/MonthlyHiringChart.jsx': `import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <Box sx={{ bgcolor: '#1e293b', p: 1.5, borderRadius: 2, border: '1px solid rgba(255,255,255,0.1)' }}>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
        <Typography variant="body1" fontWeight={600} color="#6366f1">{payload[0].value} hires</Typography>
      </Box>
    );
  }
  return null;
};

const MonthlyHiringChart = ({ data = [] }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
    <Typography variant="h6" fontWeight={600} gutterBottom>Monthly Hiring</Typography>
    <Box sx={{ height: 300, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
          <defs>
            <linearGradient id="hiringGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          <Bar dataKey="count" fill="url(#hiringGrad)" radius={[6,6,0,0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);
export default MonthlyHiringChart;`,
  'src/components/charts/AttendancePieChart.jsx': `import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const COLORS = ['#22c55e', '#ef4444', '#f59e0b', '#6366f1'];

const AttendancePieChart = ({ data = [] }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
    <Typography variant="h6" fontWeight={600} gutterBottom>Attendance Overview</Typography>
    <Box sx={{ height: 300, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none">
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} itemStyle={{ color: '#fff' }} />
          <Legend iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);
export default AttendancePieChart;`,
  'src/components/charts/DepartmentChart.jsx': `import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const DepartmentChart = ({ data = [] }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
    <Typography variant="h6" fontWeight={600} gutterBottom>Department Distribution</Typography>
    <Box sx={{ height: 300, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
          <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
          <defs>
            <linearGradient id="deptGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <Bar dataKey="employees" fill="url(#deptGrad)" radius={[0,6,6,0]} maxBarSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);
export default DepartmentChart;`,
  'src/components/charts/SalaryExpenseChart.jsx': `import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const SalaryExpenseChart = ({ data = [] }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
    <Typography variant="h6" fontWeight={600} gutterBottom>Salary Expense Trend</Typography>
    <Box sx={{ height: 300, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} />
          <defs>
            <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ec4899" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#ec4899" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="expense" stroke="#ec4899" fill="url(#salaryGrad)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);
export default SalaryExpenseChart;`
};

dirs.forEach(dir => {
  if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
  }
});

Object.keys(files).forEach(file => {
  fs.writeFileSync(file, files[file]);
});

console.log("Component generation completed successfully.");
