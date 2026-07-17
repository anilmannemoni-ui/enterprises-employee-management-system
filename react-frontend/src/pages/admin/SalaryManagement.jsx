import { useState, useEffect } from 'react';
import { Box, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem } from '@mui/material';
import { Add } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import SnackbarNotification from '../../components/common/SnackbarNotification';
import { useForm, Controller } from 'react-hook-form';
import { getSalaries, createSalary, deleteSalary } from '../../api/salaryApi';
import { getEmployees } from '../../api/employeeApi';

const SalaryManagement = () => {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const { control, handleSubmit, reset } = useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [salaryResponse, employeeResponse] = await Promise.all([getSalaries(), getEmployees()]);
      setSalaries(salaryResponse || []);
      setEmployees(employeeResponse || []);
    } catch (err) {
      console.error('Failed to load salary data', err);
      showSnackbar('Failed to load salary data', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openForm = () => {
    reset({
      employeeId: '',
      basicSalary: '',
      allowances: 0,
      deductions: 0,
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear(),
      status: 'PAID',
    });
    setOpenModal(true);
  };

  const onSubmit = async (data) => {
    try {
      await createSalary(data);
      showSnackbar('Salary created successfully');
      setOpenModal(false);
      fetchData();
    } catch (err) {
      console.error('Salary create failed', err);
      showSnackbar('Failed to create salary', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteSalary(deleteDialog.id);
      showSnackbar('Salary deleted successfully');
      fetchData();
    } catch (err) {
      console.error('Salary delete failed', err);
      showSnackbar('Failed to delete salary', 'error');
    } finally {
      setDeleteDialog({ open: false, id: null });
    }
  };

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'employeeName', headerName: 'Employee' },
    { field: 'month', headerName: 'Month', renderCell: (row) => `${row.month}/${row.year}` },
    { field: 'basicSalary', headerName: 'Basic' },
    { field: 'allowances', headerName: 'Allowances' },
    { field: 'deductions', headerName: 'Deductions' },
    { field: 'netSalary', headerName: 'Net Salary' },
    { field: 'status', headerName: 'Status' },
  ];

  return (
    <Box>
      <PageHeader
        title="Salary Management"
        subtitle="Review payroll and salary history"
        action={<Button variant="contained" startIcon={<Add />} onClick={openForm}>Add Salary</Button>}
      />

      <DataTable columns={columns} rows={salaries} loading={loading} onDelete={(row) => setDeleteDialog({ open: true, id: row.id })} />

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3, bgcolor: 'background.paper' } }}>
        <DialogTitle>Add Salary Record</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Controller
              name="employeeId"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField select label="Employee" fullWidth required {...field}>
                  {employees.map((employee) => (
                    <MenuItem key={employee.id} value={employee.id}>
                      {employee.firstName} {employee.lastName}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
            <Controller name="month" control={control} rules={{ required: true }} render={({ field }) => <TextField label="Month" type="number" fullWidth required {...field} />} />
            <Controller name="year" control={control} rules={{ required: true }} render={({ field }) => <TextField label="Year" type="number" fullWidth required {...field} />} />
            <Controller name="basicSalary" control={control} rules={{ required: true }} render={({ field }) => <TextField label="Basic Salary" type="number" fullWidth required {...field} />} />
            <Controller name="allowances" control={control} render={({ field }) => <TextField label="Allowances" type="number" fullWidth {...field} />} />
            <Controller name="deductions" control={control} render={({ field }) => <TextField label="Deductions" type="number" fullWidth {...field} />} />
            <Controller name="status" control={control} render={({ field }) => (
              <TextField select label="Status" fullWidth {...field}>
                <MenuItem value="PAID">PAID</MenuItem>
                <MenuItem value="PENDING">PENDING</MenuItem>
              </TextField>
            )} />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpenModal(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Save</Button>
          </DialogActions>
        </form>
      </Dialog>

      <ConfirmDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, id: null })}
        onConfirm={handleDelete}
        title="Delete Salary"
        message="Are you sure you want to delete this salary record?"
        severity="error"
      />

      <SnackbarNotification
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </Box>
  );
};

export default SalaryManagement;
