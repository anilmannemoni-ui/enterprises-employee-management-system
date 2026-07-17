import { useState, useEffect } from 'react';
import { Box, Card, CardContent, Typography, Chip, Stack, CircularProgress, Alert, Paper, Grid, Tooltip } from '@mui/material';
import { useAuth } from '../../hooks/useAuth';
import { getMyLeaves } from '../../api/leaveApi';
import { getAllHolidays } from '../../api/holidayApi';
import PageHeader from '../../components/common/PageHeader';

const HolidayCalendar = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [leaveData, holidayData] = await Promise.all([
          getMyLeaves(),
          getAllHolidays(),
        ]);
        setLeaves(leaveData || []);
        setHolidays(holidayData || []);
      } catch (err) {
        console.error('Failed to load calendar data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const approvedLeaves = leaves.filter(l => l.status === 'APPROVED');
  const pendingLeaves = leaves.filter(l => l.status === 'PENDING');
  const rejectedLeaves = leaves.filter(l => l.status === 'REJECTED');

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isDateInRange = (date, fromDate, toDate) => {
    const checkDate = new Date(date);
    const from = new Date(fromDate);
    const to = new Date(toDate);
    return checkDate >= from && checkDate <= to;
  };

  const getEventColor = (type) => {
    switch (type) {
      case 'leave':
        return '#2196f3';
      case 'holiday':
        return '#d32f2f';
      default:
        return '#4caf50';
    }
  };

  const getEventsForDate = (date) => {
    const events = [];

    // Check for leaves
    approvedLeaves.forEach(leave => {
      if (isDateInRange(date, leave.fromDate, leave.toDate)) {
        events.push({ 
          type: 'leave', 
          label: leave.leaveType.substring(0, 3).toUpperCase(),
          fullName: leave.leaveType 
        });
      }
    });

    // Check for holidays - show holiday name instead of "HOL"
    holidays.forEach(holiday => {
      if (new Date(holiday.holidayDate).toDateString() === new Date(date).toDateString()) {
        events.push({ 
          type: 'holiday', 
          label: holiday.name.substring(0, 3).toUpperCase(),
          fullName: holiday.name 
        });
      }
    });

    return events;
  };

  const CalendarGrid = ({ date }) => {
    const daysInMonth = getDaysInMonth(date);
    const firstDay = getFirstDayOfMonth(date);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<Box key={`empty-${i}`} sx={{ p: 1, bgcolor: '#fafafa', borderRadius: 1 }} />);
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(date.getFullYear(), date.getMonth(), day);
      const events = getEventsForDate(cellDate);
      const isToday = new Date().toDateString() === cellDate.toDateString();

      days.push(
        <Paper
          key={day}
          sx={{
            p: 1.5,
            minHeight: 100,
            bgcolor: isToday ? '#e3f2fd' : 'white',
            border: isToday ? '3px solid #1976d2' : '1px solid #e0e0e0',
            borderRadius: 1.5,
            position: 'relative',
            transition: 'all 0.2s',
            '&:hover': {
              boxShadow: 2,
              transform: 'translateY(-2px)',
            },
          }}
        >
          <Typography 
            variant="body2" 
            sx={{ 
              fontWeight: isToday ? 'bold' : 'bold',
              color: isToday ? '#1976d2' : '#333',
              fontSize: '0.95rem',
            }}
          >
            {day}
          </Typography>
          <Stack spacing={0.3} sx={{ mt: 0.7 }}>
            {events.map((event, idx) => (
              <Tooltip key={idx} title={event.fullName} placement="top">
                <Chip
                  label={event.label}
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: '0.65rem',
                    fontWeight: 'bold',
                    bgcolor: getEventColor(event.type),
                    color: 'white',
                    cursor: 'pointer',
                    '&:hover': {
                      boxShadow: 1,
                    },
                  }}
                />
              </Tooltip>
            ))}
          </Stack>
        </Paper>
      );
    }

    return days;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const currentDate = new Date();

  return (
    <Box sx={{ pb: 3 }}>
      <PageHeader
        title="Leave & Holiday Calendar"
        subtitle="View your approved leaves and company holidays"
      />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#e3f2fd', boxShadow: 2 }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom sx={{ fontSize: '0.9rem' }}>
                Approved Leaves
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                {approvedLeaves.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fff3e0', boxShadow: 2 }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom sx={{ fontSize: '0.9rem' }}>
                Pending Leaves
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#f57c00' }}>
                {pendingLeaves.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#ffebee', boxShadow: 2 }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom sx={{ fontSize: '0.9rem' }}>
                Rejected Leaves
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#d32f2f' }}>
                {rejectedLeaves.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fce4ec', boxShadow: 2 }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom sx={{ fontSize: '0.9rem' }}>
                Holidays
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#c2185b' }}>
                {holidays.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card sx={{ mb: 4, boxShadow: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold', color: '#1976d2' }}>
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 1,
            }}
          >
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <Typography
                key={day}
                sx={{
                  fontWeight: 'bold',
                  textAlign: 'center',
                  p: 1.5,
                  bgcolor: '#f5f5f5',
                  borderRadius: 1,
                  color: '#666',
                }}
              >
                {day}
              </Typography>
            ))}
            <CalendarGrid date={currentDate} />
          </Box>
        </CardContent>
      </Card>

      {approvedLeaves.length > 0 && (
        <Card sx={{ mb: 4, bgcolor: '#e3f2fd', boxShadow: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#1565c0' }}>
              ✓ Your Approved Leaves
            </Typography>
            <Stack spacing={2}>
              {approvedLeaves.map(leave => (
                <Paper key={leave.id} sx={{ p: 2.5, bgcolor: 'white', boxShadow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#1565c0' }}>
                        {leave.leaveType} Leave
                      </Typography>
                      <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>
                        {new Date(leave.fromDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })} to {new Date(leave.toDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </Typography>
                      <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
                        Reason: {leave.reason || 'Not specified'}
                      </Typography>
                    </Box>
                    <Chip label="APPROVED" color="success" variant="filled" />
                  </Box>
                </Paper>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {holidays.length > 0 && (
        <Card sx={{ bgcolor: '#fff5e6', boxShadow: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold', color: '#d32f2f' }}>
              🎉 Company Holidays
            </Typography>
            <Stack spacing={2}>
              {holidays.map(holiday => (
                <Paper key={holiday.id} sx={{ p: 2.5, bgcolor: 'white', boxShadow: 1, borderLeft: '4px solid #d32f2f' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#d32f2f', fontSize: '1rem' }}>
                        {holiday.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>
                        {new Date(holiday.holidayDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </Typography>
                    </Box>
                    <Chip 
                      label="HOLIDAY" 
                      sx={{
                        bgcolor: '#d32f2f',
                        color: 'white',
                        fontWeight: 'bold',
                      }}
                    />
                  </Box>
                </Paper>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default HolidayCalendar;
