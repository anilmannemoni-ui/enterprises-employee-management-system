import { useState, useEffect } from 'react';
import { Box, Button, Grid, Card, CardContent, Typography, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import { Download, Payment } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const Payroll = () => {
  const [payrollData, setPayrollData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPayroll, setSelectedPayroll] = useState(null);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalSalaries: 0,
    avgSalary: 0,
    paidCount: 0,
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetchPayrollData = async () => {
    setLoading(true);
    try {
      // Mock payroll data - in real app, fetch from API
      const mockData = [
        { id: 1, employeeName: 'John Doe', basicSalary: 95000, allowances: 5000, deductions: 3000, netSalary: 97000, status: 'PAID', month: 'January', year: 2024 },
        { id: 2, employeeName: 'Jane Smith', basicSalary: 85000, allowances: 4000, deductions: 2500, netSalary: 86500, status: 'PAID', month: 'January', year: 2024 },
        { id: 3, employeeName: 'Robert Johnson', basicSalary: 75000, allowances: 3500, deductions: 2000, netSalary: 76500, status: 'PENDING', month: 'January', year: 2024 },
        { id: 4, employeeName: 'Emily Davis', basicSalary: 80000, allowances: 4000, deductions: 2500, netSalary: 81500, status: 'PAID', month: 'January', year: 2024 },
        { id: 5, employeeName: 'Michael Wilson', basicSalary: 70000, allowances: 3000, deductions: 2000, netSalary: 71000, status: 'PENDING', month: 'January', year: 2024 },
      ];
      setPayrollData(mockData);

      // Calculate stats
      const totalEmployees = mockData.length;
      const totalSalaries = mockData.reduce((sum, item) => sum + item.netSalary, 0);
      const avgSalary = Math.round(totalSalaries / totalEmployees);
      const paidCount = mockData.filter(item => item.status === 'PAID').length;

      setStats({ totalEmployees, totalSalaries, avgSalary, paidCount });
    } catch (err) {
      console.error('Failed to load payroll data', err);
      showSnackbar('Failed to load payroll data', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayrollData();
  }, []);

  const showSnackbar = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const handleProcessPayroll = async () => {
    try {
      // In real app, call API to process payroll
      showSnackbar('Payroll processed successfully');
      fetchPayrollData();
    } catch (err) {
      showSnackbar('Failed to process payroll', 'error');
    }
  };

  const handleExport = () => {
    const csv = [
      ['ID', 'Employee Name', 'Basic Salary', 'Allowances', 'Deductions', 'Net Salary', 'Status', 'Month', 'Year'],
      ...payrollData.map(item => [
        item.id,
        item.employeeName,
        item.basicSalary,
        item.allowances,
        item.deductions,
        item.netSalary,
        item.status,
        item.month,
        item.year
      ])
    ].map(row => row.join(',')).join('\n');

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `payroll-${new Date().toISOString().split('T')[0]}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showSnackbar('Payroll data exported successfully');
  };

  const columns = [
    { field: 'id', headerName: 'ID' },
    { field: 'employeeName', headerName: 'Employee Name' },
    { field: 'basicSalary', headerName: 'Basic Salary', renderCell: (row) => `₹${row.basicSalary.toFixed(2)}` },
    { field: 'allowances', headerName: 'Allowances', renderCell: (row) => `₹${row.allowances.toFixed(2)}` },
    { field: 'deductions', headerName: 'Deductions', renderCell: (row) => `₹${row.deductions.toFixed(2)}` },
    { field: 'netSalary', headerName: 'Net Salary', renderCell: (row) => `₹${row.netSalary.toFixed(2)}` },
    { field: 'status', headerName: 'Status' },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Button
          size="small"
          variant="outlined"
          onClick={() => setSelectedPayroll(row)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Payroll Management"
        subtitle="Manage and process employee payroll"
        action={
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" startIcon={<Download />} onClick={handleExport}>
              Export
            </Button>
            <Button variant="contained" startIcon={<Payment />} onClick={handleProcessPayroll}>
              Process Payroll
            </Button>
          </Box>
        }
      />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Total Employees
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                {stats.totalEmployees}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Total Salaries
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                ₹{stats.totalSalaries.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Avg Salary
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                ₹{stats.avgSalary.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white' }}>
            <CardContent>
              <Typography color="inherit" gutterBottom>
                Paid
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {stats.paidCount}/{stats.totalEmployees}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <DataTable
        columns={columns}
        rows={payrollData}
        loading={loading}
      />

      <Dialog
        open={!!selectedPayroll}
        onClose={() => setSelectedPayroll(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Payroll Details</DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          {selectedPayroll && (
            <>
              <TextField
                label="Employee Name"
                value={selectedPayroll.employeeName}
                fullWidth
                disabled
              />
              <TextField
                label="Month/Year"
                value={`${selectedPayroll.month}/${selectedPayroll.year}`}
                fullWidth
                disabled
              />
              <TextField
                label="Basic Salary"
                value={`₹${selectedPayroll.basicSalary.toFixed(2)}`}
                fullWidth
                disabled
              />
              <TextField
                label="Allowances"
                value={`₹${selectedPayroll.allowances.toFixed(2)}`}
                fullWidth
                disabled
              />
              <TextField
                label="Deductions"
                value={`₹${selectedPayroll.deductions.toFixed(2)}`}
                fullWidth
                disabled
              />
              <TextField
                label="Net Salary"
                value={`₹${selectedPayroll.netSalary.toFixed(2)}`}
                fullWidth
                disabled
                sx={{ fontWeight: 'bold' }}
              />
              <TextField
                label="Status"
                value={selectedPayroll.status}
                fullWidth
                disabled
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedPayroll(null)}>Close</Button>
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

export default Payroll;
