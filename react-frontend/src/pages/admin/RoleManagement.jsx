import { useState, useEffect } from 'react';
import { Box, Button, MenuItem, Select } from '@mui/material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import SnackbarNotification from '../../components/common/SnackbarNotification';
import { getAllRoles, assignRole } from '../../api/roleApi';

const RoleManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await getAllRoles();
      setUsers(response || []);
    } catch (err) {
      console.error('Failed to load users', err);
      showSnackbar('Failed to load users', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (user, role) => {
    if (user.role === role) return;
    try {
      await assignRole(user.id, role);
      setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, role } : u)));
      showSnackbar('Role updated successfully');
    } catch (err) {
      console.error('Role update failed', err);
      showSnackbar('Failed to update role', 'error');
    }
  };

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'username', headerName: 'Username' },
    { field: 'email', headerName: 'Email' },
    {
      field: 'role',
      headerName: 'Role',
      renderCell: (row) => (
        <Select
          value={row.role}
          size="small"
          onChange={(e) => handleRoleChange(row, e.target.value)}
          sx={{ minWidth: 120 }}
        >
          <MenuItem value="ADMIN">ADMIN</MenuItem>
          <MenuItem value="HR">HR</MenuItem>
          <MenuItem value="EMPLOYEE">EMPLOYEE</MenuItem>
        </Select>
      ),
    },
    { field: 'employeeName', headerName: 'Employee' },
  ];

  return (
    <Box>
      <PageHeader title="Role Management" subtitle="Review and assign roles" />
      <DataTable columns={columns} rows={users} loading={loading} />

      <SnackbarNotification
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </Box>
  );
};

export default RoleManagement;
