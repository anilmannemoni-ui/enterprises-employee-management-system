import { useState, useEffect } from 'react';
import { Box, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import { Add } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import SnackbarNotification from '../../components/common/SnackbarNotification';
import { useForm, Controller } from 'react-hook-form';
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from '../../api/departmentApi';

const DepartmentManagement = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const { control, handleSubmit, reset, setValue } = useForm();

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const departments = await getDepartments();
      setDepartments(departments || []);
    } catch (err) {
      showSnackbar('Failed to load departments', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const openForm = (department = null) => {
    if (department) {
      setEditingId(department.id);
      setValue('name', department.name);
      setValue('description', department.description || '');
    } else {
      setEditingId(null);
      reset({ name: '', description: '' });
    }
    setOpenModal(true);
  };

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await updateDepartment(editingId, data);
        showSnackbar('Department updated successfully');
      } else {
        await createDepartment(data);
        showSnackbar('Department created successfully');
      }
      setOpenModal(false);
      fetchDepartments();
    } catch (err) {
      showSnackbar(err.response?.data?.message || 'Operation failed', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteDepartment(deleteDialog.id);
      showSnackbar('Department deleted successfully');
      fetchDepartments();
    } catch (err) {
      showSnackbar('Failed to delete department', 'error');
    } finally {
      setDeleteDialog({ open: false, id: null });
    }
  };

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'name', headerName: 'Name' },
    { field: 'description', headerName: 'Description' },
    { field: 'employeeCount', headerName: 'Employees' }
  ];

  return (
    <Box>
      <PageHeader
        title="Department Management"
        subtitle="Manage company departments"
        action={<Button variant="contained" startIcon={<Add />} onClick={() => openForm()}>Add Department</Button>}
      />

      <DataTable
        columns={columns}
        rows={departments}
        loading={loading}
        onEdit={openForm}
        onDelete={(row) => setDeleteDialog({ open: true, id: row.id })}
      />

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3, bgcolor: 'background.paper' } }}>
        <DialogTitle>{editingId ? 'Edit Department' : 'Add Department'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Controller name="name" control={control} rules={{ required: true }} render={({ field }) => <TextField {...field} label="Name" fullWidth required />} />
            <Controller name="description" control={control} render={({ field }) => <TextField {...field} label="Description" fullWidth multiline rows={3} />} />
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
        title="Delete Department"
        message="Are you sure you want to delete this department?"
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

export default DepartmentManagement;
