import { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, Button, Chip, Stack, CircularProgress, Alert } from '@mui/material';
import { getMyNotifications, markAsRead, markAllAsRead } from '../../api/notificationApi';
import PageHeader from '../../components/common/PageHeader';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const MyNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const data = await getMyNotifications();
      setNotifications(data || []);
    } catch (err) {
      console.error('Failed to load notifications', err);
      showSnackbar('Failed to load notifications', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await markAsRead(id);
      fetchNotifications();
      showSnackbar('Notification marked as read');
    } catch (err) {
      showSnackbar('Failed to update notification', 'error');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
      fetchNotifications();
      showSnackbar('All notifications marked as read');
    } catch (err) {
      showSnackbar('Failed to update notifications', 'error');
    }
  };

  const showSnackbar = (message, severity = 'success') => 
    setSnackbar({ open: true, message, severity });

  const getTypeColor = (type) => {
    switch (type) {
      case 'SUCCESS': return 'success';
      case 'WARNING': return 'warning';
      case 'ERROR': return 'error';
      default: return 'info';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'SUCCESS': return '✓ ';
      case 'WARNING': return '⚠ ';
      case 'ERROR': return '✕ ';
      default: return 'ℹ ';
    }
  };

  return (
    <Box>
      <PageHeader title="My Notifications" subtitle="Stay updated with important alerts and approvals" />
      
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Box sx={{ p: 3 }}>
          <Alert severity="info">No notifications yet</Alert>
        </Box>
      ) : (
        <>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <Button 
              variant="outlined" 
              onClick={handleMarkAllAsRead}
              disabled={notifications.every(n => n.isRead)}
            >
              Mark All as Read
            </Button>
          </Box>

          <Stack spacing={2}>
            {notifications.map((notification) => (
              <Card 
                key={notification.id}
                sx={{
                  opacity: notification.isRead ? 0.7 : 1,
                  borderLeft: `4px solid ${
                    notification.type === 'SUCCESS' ? '#4caf50' :
                    notification.type === 'WARNING' ? '#ff9800' :
                    notification.type === 'ERROR' ? '#f44336' : '#2196f3'
                  }`,
                  transition: 'all 0.2s',
                  '&:hover': { boxShadow: 3 }
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                          {getTypeIcon(notification.type)}{notification.title}
                        </Typography>
                        <Chip 
                          label={notification.type}
                          color={getTypeColor(notification.type)}
                          size="small"
                          variant={notification.isRead ? 'outlined' : 'filled'}
                        />
                        {!notification.isRead && (
                          <Chip label="NEW" size="small" color="primary" />
                        )}
                      </Box>
                      <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                        {notification.message}
                      </Typography>
                      <Typography variant="caption" color="textDisabled">
                        {new Date(notification.createdAt).toLocaleString()}
                      </Typography>
                    </Box>
                    {!notification.isRead && (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleMarkAsRead(notification.id)}
                        sx={{ ml: 2 }}
                      >
                        Mark Read
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </>
      )}

      <SnackbarNotification
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </Box>
  );
};

export default MyNotifications;
