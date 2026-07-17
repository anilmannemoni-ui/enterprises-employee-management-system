import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Stack,
  Paper,
  Chip,
  Button,
} from '@mui/material';
import {
  EventNote as LeaveIcon,
  Assignment as AttendanceIcon,
  Notifications as NotificationIcon,
  PersonOutline as ProfileIcon,
  TrendingUp as SalaryIcon,
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { getEmployee } from '../../api/employeeApi';
import { getMyLeaves } from '../../api/leaveApi';
import { getUnreadCount } from '../../api/notificationApi';
import { getMyAttendance } from '../../api/attendanceApi';
import PageHeader from '../../components/common/PageHeader';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [stats, setStats] = useState({
    approvedLeaves: 0,
    pendingLeaves: 0,
    totalLeaves: 0,
    unreadNotifications: 0,
    attendanceToday: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [user?.employeeId]);

  const fetchDashboardData = async () => {
    if (!user?.employeeId) return;
    setLoading(true);
    try {
      const [empResponse, leavesResponse, notificationResponse, attendanceResponse] = await Promise.all([
        getEmployee(user.employeeId),
        getMyLeaves(),
        getUnreadCount(),
        getMyAttendance(user.employeeId),
      ]);

      // Extract employee data (handle wrapped response)
      const empData = empResponse.data?.data || empResponse.data;
      setEmployee(empData);

      // Process leaves
      const leaves = leavesResponse.data?.data || leavesResponse.data || [];
      const approvedLeaves = leaves.filter(l => l.status === 'APPROVED').length;
      const pendingLeaves = leaves.filter(l => l.status === 'PENDING').length;

      // Process notifications
      const notificationData = notificationResponse.data?.data || notificationResponse.data || { unreadCount: 0 };
      const unreadCount = notificationData.unreadCount || 0;

      // Process today's attendance
      const attendanceData = attendanceResponse.data?.data || attendanceResponse.data || [];
      const today = new Date().toISOString().split('T')[0];
      const todayAttendance = attendanceData.find(a => a.date === today);

      setStats({
        approvedLeaves,
        pendingLeaves,
        totalLeaves: leaves.length,
        unreadNotifications: unreadCount,
        attendanceToday: todayAttendance?.status || 'Not Marked',
      });
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      // Set default stats on error
      setStats({
        approvedLeaves: 0,
        pendingLeaves: 0,
        totalLeaves: 0,
        unreadNotifications: 0,
        attendanceToday: 'Not Available',
      });
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, label, value, color = '#1976d2', bgColor = '#e3f2fd' }) => (
    <Card sx={{ bgcolor: bgColor, boxShadow: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography color="textSecondary" variant="body2" sx={{ mb: 0.5 }}>
              {label}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 'bold', color }}>
              {value}
            </Typography>
          </Box>
          <Icon sx={{ fontSize: 40, color, opacity: 0.3 }} />
        </Box>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const getAttendanceColor = () => {
    switch (stats.attendanceToday) {
      case 'PRESENT':
        return 'success';
      case 'ABSENT':
        return 'error';
      case 'HALF_DAY':
        return 'warning';
      case 'ON_LEAVE':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ pb: 3 }}>
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome, ${employee?.firstName} ${employee?.lastName}`}
      />

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            icon={LeaveIcon}
            label="Approved Leaves"
            value={stats.approvedLeaves}
            color="#4caf50"
            bgColor="#e8f5e9"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            icon={LeaveIcon}
            label="Pending Leaves"
            value={stats.pendingLeaves}
            color="#ff9800"
            bgColor="#fff3e0"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            icon={NotificationIcon}
            label="Unread Notifications"
            value={stats.unreadNotifications}
            color="#f44336"
            bgColor="#ffebee"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Today's Attendance */}
        <Grid item xs={12} md={6}>
          <Card sx={{ boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Today's Attendance
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" variant="body2" sx={{ mb: 0.5 }}>
                    Status
                  </Typography>
                  <Chip
                    label={stats.attendanceToday}
                    color={getAttendanceColor()}
                    sx={{ fontWeight: 'bold', fontSize: '1rem' }}
                  />
                </Box>
                <AttendanceIcon sx={{ fontSize: 50, color: '#1976d2', opacity: 0.2 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Employee Info */}
        <Grid item xs={12} md={6}>
          <Card sx={{ boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Employee Information
              </Typography>
              <Stack spacing={1}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="textSecondary">Employee ID</Typography>
                  <Typography sx={{ fontWeight: 'bold' }}>{employee?.id}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="textSecondary">Department</Typography>
                  <Typography sx={{ fontWeight: 'bold' }}>
                    {employee?.departmentName || 'N/A'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="textSecondary">Position</Typography>
                  <Typography sx={{ fontWeight: 'bold' }}>
                    {employee?.position || 'N/A'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="textSecondary">Join Date</Typography>
                  <Typography sx={{ fontWeight: 'bold' }}>
                    {employee?.joinDate ? new Date(employee.joinDate).toLocaleDateString() : 'N/A'}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              color="primary"
              startIcon={<ProfileIcon />}
              onClick={() => navigate('/profile')}
              sx={{ py: 2 }}
            >
              View Profile
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              color="success"
              startIcon={<LeaveIcon />}
              onClick={() => navigate('/apply-leave')}
              sx={{ py: 2 }}
            >
              Apply Leave
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              color="info"
              startIcon={<AttendanceIcon />}
              onClick={() => navigate('/attendance')}
              sx={{ py: 2 }}
            >
              View Attendance
            </Button>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              color="warning"
              startIcon={<SalaryIcon />}
              onClick={() => navigate('/salary-slips')}
              sx={{ py: 2 }}
            >
              Salary Slips
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default EmployeeDashboard;
