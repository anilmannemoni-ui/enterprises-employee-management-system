import { useState, useEffect } from 'react';
import { Box, Button, Card, CardContent, Grid, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Chip } from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const Recruitment = () => {
  const [jobPostings, setJobPostings] = useState([
    { id: 1, title: 'Senior Software Engineer', department: 'Engineering', status: 'Open', applications: 12, postedDate: '2024-01-15' },
    { id: 2, title: 'HR Manager', department: 'HR', status: 'Open', applications: 8, postedDate: '2024-01-20' },
    { id: 3, title: 'Sales Executive', department: 'Sales', status: 'Closed', applications: 25, postedDate: '2024-01-10' },
    { id: 4, title: 'Data Analyst', department: 'Engineering', status: 'Open', applications: 5, postedDate: '2024-02-01' },
    { id: 5, title: 'Marketing Specialist', department: 'Marketing', status: 'Open', applications: 3, postedDate: '2024-02-05' },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const handleOpenModal = (job = null) => {
    setSelectedJob(job);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedJob(null);
  };

  const handleDelete = (id) => {
    setJobPostings(jobPostings.filter(job => job.id !== id));
    showSnackbar('Job posting deleted');
  };

  return (
    <Box>
      <PageHeader
        title="Recruitment"
        subtitle="Manage job postings and applications"
        action={
          <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenModal()}>
            New Job Posting
          </Button>
        }
      />

      <Grid container spacing={3}>
        {jobPostings.map(job => (
          <Grid item xs={12} md={6} lg={4} key={job.id}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              borderLeft: `4px solid ${job.status === 'Open' ? '#4caf50' : '#f44336'}`
            }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {job.title}
                  </Typography>
                  <Chip
                    label={job.status}
                    color={job.status === 'Open' ? 'success' : 'error'}
                    size="small"
                  />
                </Box>
                <Typography color="textSecondary" gutterBottom>
                  {job.department}
                </Typography>
                <Box sx={{ my: 2 }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Applications:</strong> {job.applications}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Posted: {new Date(job.postedDate).toLocaleDateString()}
                  </Typography>
                </Box>
              </CardContent>
              <Box sx={{ display: 'flex', gap: 1, p: 2, borderTop: '1px solid #eee' }}>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Edit />}
                  fullWidth
                  onClick={() => handleOpenModal(job)}
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  startIcon={<Delete />}
                  fullWidth
                  onClick={() => handleDelete(job.id)}
                >
                  Delete
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedJob ? 'Edit Job Posting' : 'New Job Posting'}</DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField
            label="Job Title"
            defaultValue={selectedJob?.title || ''}
            fullWidth
          />
          <TextField
            label="Department"
            defaultValue={selectedJob?.department || ''}
            fullWidth
          />
          <TextField
            label="Description"
            multiline
            rows={4}
            fullWidth
          />
          <TextField
            label="Status"
            select
            defaultValue={selectedJob?.status || 'Open'}
            SelectProps={{ native: true }}
            fullWidth
          >
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => {
              setOpenModal(false);
              showSnackbar(selectedJob ? 'Job posting updated' : 'Job posting created');
            }}
          >
            Save
          </Button>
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

export default Recruitment;
