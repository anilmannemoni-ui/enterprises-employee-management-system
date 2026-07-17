import { useState } from 'react';
import { Box, Button, Card, CardContent, Grid, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Chip, MenuItem } from '@mui/material';
import { Add, Edit, Delete, TrendingUp } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const Promotions = () => {
  const [promotions, setPromotions] = useState([
    { id: 1, employeeName: 'John Doe', currentPosition: 'Software Engineer', newPosition: 'Senior Software Engineer', promotionDate: '2024-01-15', status: 'Approved' },
    { id: 2, employeeName: 'Jane Smith', currentPosition: 'Analyst', newPosition: 'Senior Analyst', promotionDate: '2024-02-01', status: 'Approved' },
    { id: 3, employeeName: 'Robert Johnson', currentPosition: 'Developer', newPosition: 'Tech Lead', promotionDate: null, status: 'Pending' },
    { id: 4, employeeName: 'Emily Davis', currentPosition: 'Executive', newPosition: 'Senior Executive', promotionDate: null, status: 'Pending' },
    { id: 5, employeeName: 'Michael Wilson', currentPosition: 'Manager', newPosition: 'Senior Manager', promotionDate: '2024-01-30', status: 'Approved' },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState(null);
  const [openModal2, setOpenModal2] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const handleOpenModal = (promotion = null) => {
    setSelectedPromotion(promotion);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedPromotion(null);
  };

  const handleApprove = (id) => {
    setPromotions(promotions.map(p => 
      p.id === id 
        ? { ...p, status: 'Approved', promotionDate: new Date().toISOString().split('T')[0] }
        : p
    ));
    showSnackbar('Promotion approved');
  };

  const handleReject = (id) => {
    setPromotions(promotions.map(p => 
      p.id === id 
        ? { ...p, status: 'Rejected' }
        : p
    ));
    showSnackbar('Promotion rejected');
  };

  const handleDelete = (id) => {
    setPromotions(promotions.filter(p => p.id !== id));
    showSnackbar('Promotion record deleted');
  };

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'employeeName', headerName: 'Employee Name' },
    { field: 'currentPosition', headerName: 'Current Position' },
    { field: 'newPosition', headerName: 'New Position' },
    {
      field: 'status',
      headerName: 'Status',
      renderCell: (row) => (
        <Chip
          label={row.status}
          color={row.status === 'Approved' ? 'success' : row.status === 'Rejected' ? 'error' : 'warning'}
          size="small"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        row.status === 'Pending' ? (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button size="small" variant="contained" color="success" onClick={() => handleApprove(row.id)}>
              Approve
            </Button>
            <Button size="small" variant="outlined" color="error" onClick={() => handleReject(row.id)}>
              Reject
            </Button>
          </Box>
        ) : (
          <Button
            size="small"
            variant="outlined"
            startIcon={<Edit />}
            onClick={() => handleOpenModal(row)}
          >
            View
          </Button>
        )
      ),
    },
  ];

  const approvedCount = promotions.filter(p => p.status === 'Approved').length;
  const pendingCount = promotions.filter(p => p.status === 'Pending').length;

  return (
    <Box>
      <PageHeader
        title="Promotions"
        subtitle="Manage employee promotions"
        action={
          <Button variant="contained" startIcon={<Add />} onClick={() => setOpenModal2(true)}>
            New Promotion
          </Button>
        }
      />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Total Promotions
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {promotions.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Approved
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {approvedCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Pending
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {pendingCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Success Rate
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {promotions.length > 0 ? Math.round((approvedCount / promotions.length) * 100) : 0}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <DataTable
        columns={columns}
        rows={promotions}
        loading={false}
      />

      <Dialog open={openModal} onClose={handleCloseModal} maxWidth="sm" fullWidth>
        <DialogTitle>Promotion Details</DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          {selectedPromotion && (
            <>
              <TextField
                label="Employee Name"
                value={selectedPromotion.employeeName}
                fullWidth
                disabled
              />
              <TextField
                label="Current Position"
                value={selectedPromotion.currentPosition}
                fullWidth
                disabled
              />
              <TextField
                label="New Position"
                value={selectedPromotion.newPosition}
                fullWidth
                disabled
              />
              <TextField
                label="Status"
                value={selectedPromotion.status}
                fullWidth
                disabled
              />
              {selectedPromotion.promotionDate && (
                <TextField
                  label="Promotion Date"
                  value={new Date(selectedPromotion.promotionDate).toLocaleDateString()}
                  fullWidth
                  disabled
                />
              )}
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Close</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openModal2} onClose={() => setOpenModal2(false)} maxWidth="sm" fullWidth>
        <DialogTitle>New Promotion</DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField
            label="Select Employee"
            select
            fullWidth
          >
            {promotions.filter(p => p.status === 'Pending').map(p => (
              <MenuItem key={p.id} value={p.id}>{p.employeeName}</MenuItem>
            ))}
          </TextField>
          <TextField
            label="Current Position"
            fullWidth
          />
          <TextField
            label="New Position"
            fullWidth
          />
          <TextField
            label="Promotion Date"
            type="date"
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenModal2(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => {
              setOpenModal2(false);
              showSnackbar('Promotion created successfully');
            }}
          >
            Create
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

export default Promotions;
