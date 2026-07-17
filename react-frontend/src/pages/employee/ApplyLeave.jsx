import { useState } from 'react';
import { Box, Button, TextField, MenuItem, Paper, Typography, Alert } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { applyLeave } from '../../api/leaveApi';
import { useAuth } from '../../hooks/useAuth';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const leaveTypes = [
  { value: 'ANNUAL', label: 'Annual Leave' },
  { value: 'SICK', label: 'Sick Leave' },
  { value: 'UNPAID', label: 'Unpaid Leave' },
  { value: 'OTHER', label: 'Other' },
];

const ApplyLeave = () => {
  const { user } = useAuth();
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const { control, handleSubmit, reset } = useForm({ defaultValues: { leaveType: 'ANNUAL', fromDate: '', toDate: '', reason: '' } });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        employeeId: user?.employeeId,
        leaveType: data.leaveType,
        fromDate: data.fromDate,
        toDate: data.toDate,
        reason: data.reason,
      };
      await applyLeave(payload);
      setSuccessMessage('Leave request submitted successfully.');
      setSnackbar({ open: true, message: 'Leave request submitted', severity: 'success' });
      reset({ leaveType: 'ANNUAL', fromDate: '', toDate: '', reason: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit leave request');
      setSnackbar({ open: true, message: err.response?.data?.message || 'Unable to submit leave request', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto', p: 3 }}>
      <Paper sx={{ p: 4, borderRadius: 3, bgcolor: 'background.paper', backdropFilter: 'blur(10px)' }} elevation={4}>
        <Typography variant="h4" sx={{ mb: 3 }}>Apply for Leave</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller name="leaveType" control={control} rules={{ required: true }} render={({ field }) => (
            <TextField select label="Leave Type" fullWidth margin="normal" {...field}>
              {leaveTypes.map((option) => (
                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
              ))}
            </TextField>
          )} />
          <Controller name="fromDate" control={control} rules={{ required: 'Start date required' }} render={({ field, fieldState }) => (
            <TextField label="From" type="date" fullWidth margin="normal" InputLabelProps={{ shrink: true }} error={!!fieldState.error} helperText={fieldState.error?.message} {...field} />
          )} />
          <Controller name="toDate" control={control} rules={{ required: 'End date required' }} render={({ field, fieldState }) => (
            <TextField label="To" type="date" fullWidth margin="normal" InputLabelProps={{ shrink: true }} error={!!fieldState.error} helperText={fieldState.error?.message} {...field} />
          )} />
          <Controller name="reason" control={control} rules={{ required: 'Reason is required' }} render={({ field, fieldState }) => (
            <TextField label="Reason" fullWidth margin="normal" multiline rows={4} error={!!fieldState.error} helperText={fieldState.error?.message} {...field} />
          )} />
          <Button type="submit" variant="contained" disabled={loading} sx={{ mt: 2 }}>
            {loading ? 'Submitting...' : 'Submit Leave Request'}
          </Button>
        </form>
      </Paper>
      <SnackbarNotification open={snackbar.open} message={snackbar.message} severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })} />
    </Box>
  );
};

export default ApplyLeave;
