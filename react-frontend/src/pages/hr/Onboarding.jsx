import { useState } from 'react';
import { Box, Button, Card, CardContent, Grid, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, LinearProgress, Checkbox, FormControlLabel } from '@mui/material';
import { Add, CheckCircle, Schedule } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const Onboarding = () => {
  const [employees, setEmployees] = useState([
    { 
      id: 1, 
      name: 'John Doe', 
      position: 'Senior Software Engineer',
      joinDate: '2024-01-15',
      progress: 100,
      tasks: [
        { task: 'IT Setup', completed: true },
        { task: 'Documentation', completed: true },
        { task: 'Team Introduction', completed: true },
        { task: 'System Access', completed: true },
        { task: 'Training', completed: true }
      ]
    },
    { 
      id: 2, 
      name: 'Emily Davis', 
      position: 'HR Manager',
      joinDate: '2024-02-01',
      progress: 60,
      tasks: [
        { task: 'IT Setup', completed: true },
        { task: 'Documentation', completed: true },
        { task: 'Team Introduction', completed: false },
        { task: 'System Access', completed: false },
        { task: 'Training', completed: false }
      ]
    },
    { 
      id: 3, 
      name: 'Michael Wilson', 
      position: 'Data Analyst',
      joinDate: '2024-02-10',
      progress: 40,
      tasks: [
        { task: 'IT Setup', completed: true },
        { task: 'Documentation', completed: false },
        { task: 'Team Introduction', completed: false },
        { task: 'System Access', completed: false },
        { task: 'Training', completed: false }
      ]
    }
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const handleOpenModal = (employee) => {
    setSelectedEmployee(employee);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedEmployee(null);
  };

  const handleTaskComplete = (taskIndex) => {
    if (selectedEmployee) {
      const updatedEmployee = { ...selectedEmployee };
      updatedEmployee.tasks[taskIndex].completed = !updatedEmployee.tasks[taskIndex].completed;
      
      // Update progress
      const completedCount = updatedEmployee.tasks.filter(t => t.completed).length;
      updatedEmployee.progress = Math.round((completedCount / updatedEmployee.tasks.length) * 100);

      // Update in employees list
      setEmployees(employees.map(e => e.id === selectedEmployee.id ? updatedEmployee : e));
      setSelectedEmployee(updatedEmployee);
      
      showSnackbar('Task updated successfully');
    }
  };

  return (
    <Box>
      <PageHeader
        title="Onboarding"
        subtitle="Track employee onboarding progress"
        action={
          <Button variant="contained" startIcon={<Add />}>
            Add New Employee
          </Button>
        }
      />

      <Grid container spacing={3}>
        {employees.map(employee => (
          <Grid item xs={12} md={6} lg={4} key={employee.id}>
            <Card sx={{ 
              height: '100%',
              borderLeft: `4px solid ${employee.progress === 100 ? '#4caf50' : '#ff9800'}`
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      {employee.name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {employee.position}
                    </Typography>
                  </Box>
                  {employee.progress === 100 ? (
                    <CheckCircle sx={{ color: '#4caf50', fontSize: 28 }} />
                  ) : (
                    <Schedule sx={{ color: '#ff9800', fontSize: 28 }} />
                  )}
                </Box>

                <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                  Join Date: {new Date(employee.joinDate).toLocaleDateString()}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption">Onboarding Progress</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                      {employee.progress}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={employee.progress}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#e0e0e0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: employee.progress === 100 ? '#4caf50' : '#2196f3',
                        borderRadius: 4,
                      },
                    }}
                  />
                </Box>

                <Typography variant="caption" sx={{ fontWeight: 'bold', display: 'block', mb: 1 }}>
                  Tasks: {employee.tasks.filter(t => t.completed).length}/{employee.tasks.length}
                </Typography>

                <Button
                  size="small"
                  variant="outlined"
                  fullWidth
                  onClick={() => handleOpenModal(employee)}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedEmployee?.name} - Onboarding Tasks</DialogTitle>
        <DialogContent dividers>
          {selectedEmployee && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
              <Box>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                  Progress: {selectedEmployee.progress}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={selectedEmployee.progress}
                  sx={{
                    height: 10,
                    borderRadius: 4,
                    backgroundColor: '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: '#2196f3',
                      borderRadius: 4,
                    },
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                {selectedEmployee.tasks.map((task, index) => (
                  <FormControlLabel
                    key={index}
                    control={
                      <Checkbox
                        checked={task.completed}
                        onChange={() => handleTaskComplete(index)}
                      />
                    }
                    label={
                      <Typography
                        sx={{
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: task.completed ? '#999' : '#000',
                        }}
                      >
                        {task.task}
                      </Typography>
                    }
                  />
                ))}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Close</Button>
        </DialogActions>
      </Dialog>

      <SnackbarNotification
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </Box>
  );
};

export default Onboarding;
