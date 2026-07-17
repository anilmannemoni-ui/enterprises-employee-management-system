import { useState } from 'react';
import { Box, Button, Card, CardContent, Grid, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Rating } from '@mui/material';
import { Add, Edit, Star } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const PerformanceReviews = () => {
  const [reviews, setReviews] = useState([
    { id: 1, employeeName: 'John Doe', rating: 4.5, reviewDate: '2024-01-30', period: 'Q1 2024', status: 'Completed' },
    { id: 2, employeeName: 'Jane Smith', rating: 4, reviewDate: '2024-01-25', period: 'Q1 2024', status: 'Completed' },
    { id: 3, employeeName: 'Robert Johnson', rating: 0, reviewDate: null, period: 'Q1 2024', status: 'Pending' },
    { id: 4, employeeName: 'Emily Davis', rating: 0, reviewDate: null, period: 'Q1 2024', status: 'Pending' },
    { id: 5, employeeName: 'Michael Wilson', rating: 3.5, reviewDate: '2024-02-01', period: 'Q1 2024', status: 'Completed' },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [formData, setFormData] = useState({ rating: 0, comments: '' });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const handleOpenModal = (review = null) => {
    setSelectedReview(review);
    if (review) {
      setFormData({ rating: review.rating || 0, comments: '' });
    }
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedReview(null);
    setFormData({ rating: 0, comments: '' });
  };

  const handleSaveReview = () => {
    if (selectedReview) {
      setReviews(reviews.map(r => 
        r.id === selectedReview.id 
          ? { ...r, rating: formData.rating, status: 'Completed', reviewDate: new Date().toISOString().split('T')[0] }
          : r
      ));
    }
    showSnackbar('Review saved successfully');
    handleCloseModal();
  };

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'employeeName', headerName: 'Employee Name' },
    {
      field: 'rating',
      headerName: 'Rating',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {row.rating > 0 ? (
            <>
              <Star sx={{ color: '#ffc107', fontSize: 18 }} />
              <Typography>{row.rating}</Typography>
            </>
          ) : (
            <Typography color="textSecondary">Not Rated</Typography>
          )}
        </Box>
      ),
    },
    { field: 'period', headerName: 'Period' },
    { field: 'status', headerName: 'Status' },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Button
          size="small"
          variant="outlined"
          startIcon={<Edit />}
          onClick={() => handleOpenModal(row)}
        >
          {row.status === 'Completed' ? 'View' : 'Complete'}
        </Button>
      ),
    },
  ];

  const completedCount = reviews.filter(r => r.status === 'Completed').length;
  const avgRating = reviews.filter(r => r.rating > 0).length > 0
    ? (reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.filter(r => r.rating > 0).length).toFixed(1)
    : 0;

  return (
    <Box>
      <PageHeader
        title="Performance Reviews"
        subtitle="Manage employee performance evaluations"
        action={
          <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenModal()}>
            New Review
          </Button>
        }
      />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Total Reviews
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {reviews.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Completed
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {completedCount}/{reviews.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Pending
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {reviews.length - completedCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Avg Rating
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {avgRating}
                </Typography>
                <Star sx={{ fontSize: 24 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <DataTable
        columns={columns}
        rows={reviews}
        loading={false}
      />

      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedReview ? `Review for ${selectedReview.employeeName}` : 'New Performance Review'}</DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 2 }}>
          {selectedReview && (
            <>
              <TextField
                label="Employee Name"
                value={selectedReview.employeeName}
                fullWidth
                disabled
              />
              <TextField
                label="Review Period"
                value={selectedReview.period}
                fullWidth
                disabled
              />
              <Box>
                <Typography component="legend" sx={{ mb: 2 }}>Rating</Typography>
                <Rating
                  name="rating"
                  value={formData.rating}
                  onChange={(event, newValue) => setFormData({ ...formData, rating: newValue })}
                  size="large"
                  precision={0.5}
                />
              </Box>
              <TextField
                label="Comments"
                multiline
                rows={4}
                placeholder="Add performance review comments..."
                value={formData.comments}
                onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                fullWidth
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveReview}>
            Save Review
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

export default PerformanceReviews;
