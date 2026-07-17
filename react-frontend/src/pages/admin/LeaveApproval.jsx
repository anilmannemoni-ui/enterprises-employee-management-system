import { useState, useEffect } from 'react';
import { Box, Button } from '@mui/material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import SnackbarNotification from '../../components/common/SnackbarNotification';
import { getPendingLeaves, updateLeaveStatus } from '../../api/leaveApi';

const LeaveApproval = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const response = await getPendingLeaves();
      setLeaves(response || []);
    } catch (err) {
      console.error('Failed to load leave requests', err);
      showSnackbar('Failed to load leave requests', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateLeaveStatus(id, status);
      showSnackbar(`Leave request ${status.toLowerCase()} successfully`);
      fetchLeaves();
    } catch (err) {
      console.error('Failed to update leave status', err);
      showSnackbar('Failed to update leave status', 'error');
    }
  };

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'employeeName', headerName: 'Employee' },
    { field: 'leaveType', headerName: 'Type' },
    { field: 'fromDate', headerName: 'From' },
    { field: 'toDate', headerName: 'To' },
    { field: 'reason', headerName: 'Reason' },
    { field: 'status', headerName: 'Status' },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button size="small" variant="contained" onClick={() => handleStatusChange(row.id, 'APPROVED')}>Approve</Button>
          <Button size="small" variant="outlined" color="error" onClick={() => handleStatusChange(row.id, 'REJECTED')}>Reject</Button>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader title="Leave Approval" subtitle="Approve or reject pending leave requests" />
      <DataTable columns={columns} rows={leaves} loading={loading} />

      <SnackbarNotification
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </Box>
  );
};

export default LeaveApproval;
