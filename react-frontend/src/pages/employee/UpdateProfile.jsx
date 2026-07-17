import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Grid,
  Stack,
  CircularProgress,
  Alert,
  Chip,
  Paper,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { useAuth } from '../../hooks/useAuth';
import { getEmployee, updateEmployee } from '../../api/employeeApi';
import PageHeader from '../../components/common/PageHeader';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const UpdateProfile = () => {
  const { user } = useAuth();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchEmployeeProfile();
  }, [user?.employeeId]);

  const fetchEmployeeProfile = async () => {
    if (!user?.employeeId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await getEmployee(user.employeeId);
      let employeeData = null;

      // Support both wrapped and unwrapped API responses
      if (response?.data?.data) {
        employeeData = response.data.data;
      } else if (response?.data) {
        employeeData = response.data;
      } else if (response && typeof response === 'object' && !Array.isArray(response)) {
        employeeData = response;
      }

      if (!employeeData || !employeeData.id) {
        throw new Error('No employee data found');
      }

      // Ensure we have all required fields with defaults
      const profileData = {
        id: employeeData.id || '',
        firstName: employeeData.firstName || '',
        lastName: employeeData.lastName || '',
        emailId: employeeData.emailId || '',
        phone: employeeData.phone || '',
        position: employeeData.position || '',
        departmentName: employeeData.departmentName || employeeData.department?.name || '',
        departmentId: employeeData.departmentId || '',
        joinDate: employeeData.joinDate || '',
        status: employeeData.status || 'ACTIVE',
        baseSalary: employeeData.baseSalary || 0,
      };

      setEmployee(profileData);
      setFormData(profileData);
    } catch (err) {
      console.error('Profile fetch error:', err);
      setNotification({
        type: 'error',
        message: 'Unable to load profile. Please try refreshing the page.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    try {
      // Only send editable fields
      const updateData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        emailId: formData.emailId,
        phone: formData.phone,
      };
      await updateEmployee(user.employeeId, updateData);
      setEmployee(formData);
      setEditing(false);
      setNotification({
        type: 'success',
        message: 'Profile updated successfully',
      });
    } catch (err) {
      setNotification({
        type: 'error',
        message: 'Failed to update profile: ' + (err.response?.data?.message || err.message),
      });
      console.error('Failed to update profile:', err);
    }
  };

  const handleCancel = () => {
    if (employee) {
      setFormData(employee);
    }
    setEditing(false);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!employee) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">Employee profile not found</Alert>
      </Box>
    );
  }

  return (
    <Box>
      <PageHeader
        title="My Profile"
        subtitle={`${employee.firstName} ${employee.lastName}`}
      />

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ boxShadow: 2 }}>
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 3,
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {editing ? 'Edit Profile' : 'Profile Information'}
                </Typography>
                {!editing && (
                  <Button
                    startIcon={<EditIcon />}
                    variant="contained"
                    color="primary"
                    onClick={() => setEditing(true)}
                  >
                    Edit
                  </Button>
                )}
              </Box>

              <Stack spacing={3}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    {editing ? (
                      <TextField
                        fullWidth
                        label="First Name"
                        name="firstName"
                        value={formData.firstName || ''}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                        <Typography variant="caption" color="textSecondary">
                          First Name
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                          {employee.firstName}
                        </Typography>
                      </Paper>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    {editing ? (
                      <TextField
                        fullWidth
                        label="Last Name"
                        name="lastName"
                        value={formData.lastName || ''}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                        <Typography variant="caption" color="textSecondary">
                          Last Name
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                          {employee.lastName}
                        </Typography>
                      </Paper>
                    )}
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    {editing ? (
                      <TextField
                        fullWidth
                        label="Email"
                        name="emailId"
                        type="email"
                        value={formData.emailId || ''}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                        <Typography variant="caption" color="textSecondary">
                          Email Address
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                          {employee.emailId}
                        </Typography>
                      </Paper>
                    )}
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    {editing ? (
                      <TextField
                        fullWidth
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={formData.phone || ''}
                        onChange={handleInputChange}
                      />
                    ) : (
                      <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
                        <Typography variant="caption" color="textSecondary">
                          Phone Number
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                          {employee.phone || 'Not provided'}
                        </Typography>
                      </Paper>
                    )}
                  </Grid>
                </Grid>

                {editing && (
                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<CancelIcon />}
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={<SaveIcon />}
                      onClick={handleSave}
                    >
                      Save Changes
                    </Button>
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ boxShadow: 2, bgcolor: '#e3f2fd' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Employee Details
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Employee ID
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {employee.id || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Position
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {employee.position || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Department
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {employee.departmentName || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Joining Date
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {employee.joinDate
                      ? new Date(employee.joinDate).toLocaleDateString()
                      : 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Status
                  </Typography>
                  <Box sx={{ mt: 0.5 }}>
                    <Chip
                      label={employee.status || 'ACTIVE'}
                      color={employee.status === 'ACTIVE' ? 'success' : 'error'}
                      size="small"
                    />
                  </Box>
                </Box>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Phone
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {employee.phone || 'Not provided'}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {notification && (
        <SnackbarNotification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </Box>
  );
};

export default UpdateProfile;
