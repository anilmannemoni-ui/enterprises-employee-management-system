import { useState, useEffect } from 'react';
import { Box, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem } from '@mui/material';
import { Add } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import SnackbarNotification from '../../components/common/SnackbarNotification';
import { useForm, Controller } from 'react-hook-form';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from '../../api/employeeApi';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const { control, handleSubmit, reset, setValue } = useForm();

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const employees = await getEmployees().catch(() => ([
        { id: 1, firstName: 'John', lastName: 'Doe', emailId: 'john@example.com', position: 'Software Engineer', department: { name: 'Engineering' } },
        { id: 2, firstName: 'Jane', lastName: 'Smith', emailId: 'jane@example.com', position: 'HR Manager', department: { name: 'HR' } }
      ]));
      setEmployees(employees || []);
    } catch (err) {
      showSnackbar('Failed to fetch employees', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleOpenModal = (employee = null) => {
    if (employee) {
      setEditingId(employee.id);
      setValue('firstName', employee.firstName);
      setValue('lastName', employee.lastName);
      setValue('emailId', employee.emailId);
      setValue('position', employee.position || '');
    } else {
      setEditingId(null);
      reset({ firstName: '', lastName: '', emailId: '', position: '' });
    }
    setOpenModal(true);
  };

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await updateEmployee(editingId, data);
        showSnackbar('Employee updated successfully');
      } else {
        await createEmployee(data);
        showSnackbar('Employee added successfully');
      }
      setOpenModal(false);
      fetchEmployees();
    } catch (err) {
      showSnackbar(err.response?.data?.message || 'Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteEmployee(deleteDialog.id);
      showSnackbar('Employee deleted successfully');
      fetchEmployees();
    } catch (err) {
      showSnackbar('Failed to delete employee', 'error');
    } finally {
      setDeleteDialog({ open: false, id: null });
    }
  };

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'firstName', headerName: 'First Name' },
    { field: 'lastName', headerName: 'Last Name' },
    { field: 'emailId', headerName: 'Email' },
    { field: 'position', headerName: 'Position' },
    { field: 'departmentName', headerName: 'Department', renderCell: (row) => row.department?.name || 'N/A' }
  ];

  return (
    <Box>
      <PageHeader 
        title="Employee Management" 
        subtitle="Manage all company employees" 
        action={<Button variant="contained" startIcon={<Add />} onClick={() => handleOpenModal()}>Add Employee</Button>}
      />
      
      <DataTable 
        columns={columns} 
        rows={employees} 
        loading={loading}
        onEdit={handleOpenModal}
        onDelete={(row) => setDeleteDialog({ open: true, id: row.id })}
      />

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3, bgcolor: 'background.paper' } }}>
        <DialogTitle>{editingId ? 'Edit Employee' : 'Add Employee'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Controller name="firstName" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="First Name" fullWidth required />} />
            <Controller name="lastName" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Last Name" fullWidth required />} />
            <Controller name="emailId" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Email" type="email" fullWidth required />} />
            <Controller name="position" control={control} render={({ field }) => <TextField {...field} label="Position" fullWidth />} />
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
        title="Delete Employee" 
        message="Are you sure you want to delete this employee? This action cannot be undone." 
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
export default EmployeeManagement;