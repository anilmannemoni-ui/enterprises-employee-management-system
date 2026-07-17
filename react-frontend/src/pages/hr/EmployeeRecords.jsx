import { useState, useEffect } from 'react';
import { Box, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import { Download, Print } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import SnackbarNotification from '../../components/common/SnackbarNotification';
import { getEmployees } from '../../api/employeeApi';

const EmployeeRecords = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const employees = await getEmployees();
      setEmployees(employees || []);
    } catch (err) {
      console.error('Failed to fetch employees', err);
      showSnackbar('Failed to fetch employees', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const handleExport = () => {
    const csv = [
      ['ID', 'First Name', 'Last Name', 'Email', 'Position', 'Department', 'Status'],
      ...employees.map(emp => [
        emp.id,
        emp.firstName,
        emp.lastName,
        emp.emailId,
        emp.position || 'N/A',
        emp.departmentName || 'N/A',
        emp.status || 'ACTIVE'
      ])
    ].map(row => row.join(',')).join('\n');

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `employee-records-${new Date().toISOString().split('T')[0]}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showSnackbar('Employee records exported successfully');
  };

  const handlePrint = () => {
    window.print();
  };

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'firstName', headerName: 'First Name' },
    { field: 'lastName', headerName: 'Last Name' },
    { field: 'emailId', headerName: 'Email' },
    { field: 'position', headerName: 'Position' },
    { field: 'departmentName', headerName: 'Department' },
    { field: 'status', headerName: 'Status' },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Button
          size="small"
          variant="outlined"
          onClick={() => setSelectedEmployee(row)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Employee Records"
        subtitle="View and manage employee information"
        action={
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" startIcon={<Download />} onClick={handleExport}>
              Export
            </Button>
            <Button variant="outlined" startIcon={<Print />} onClick={handlePrint}>
              Print
            </Button>
          </Box>
        }
      />

      <DataTable
        columns={columns}
        rows={employees}
        loading={loading}
      />

      <Dialog
        open={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Employee Details</DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          {selectedEmployee && (
            <>
              <TextField
                label="ID"
                value={selectedEmployee.id}
                fullWidth
                disabled
              />
              <TextField
                label="First Name"
                value={selectedEmployee.firstName}
                fullWidth
                disabled
              />
              <TextField
                label="Last Name"
                value={selectedEmployee.lastName}
                fullWidth
                disabled
              />
              <TextField
                label="Email"
                value={selectedEmployee.emailId}
                fullWidth
                disabled
              />
              <TextField
                label="Position"
                value={selectedEmployee.position || 'N/A'}
                fullWidth
                disabled
              />
              <TextField
                label="Department"
                value={selectedEmployee.departmentName || 'N/A'}
                fullWidth
                disabled
              />
              <TextField
                label="Status"
                value={selectedEmployee.status || 'ACTIVE'}
                fullWidth
                disabled
              />
              <TextField
                label="Join Date"
                value={selectedEmployee.joinDate ? new Date(selectedEmployee.joinDate).toLocaleDateString() : 'N/A'}
                fullWidth
                disabled
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedEmployee(null)}>Close</Button>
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

export default EmployeeRecords;
