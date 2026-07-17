import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  CircularProgress,
  Alert,
  Stack,
} from '@mui/material';
import { useAuth } from '../../hooks/useAuth';
import { getSalariesByEmployee } from '../../api/salaryApi';
import PageHeader from '../../components/common/PageHeader';
import SnackbarNotification from '../../components/common/SnackbarNotification';

const SalarySlips = () => {
  const { user } = useAuth();
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSalary, setSelectedSalary] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    const fetchSalaries = async () => {
      setLoading(true);
      try {
        if (!user?.employeeId) return;
        const data = await getSalariesByEmployee(user.employeeId);
        setSalaries(data || []);
      } catch (err) {
        console.error('Failed to load salary slips', err);
        showSnackbar('Failed to load salary slips', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchSalaries();
  }, [user]);

  const showSnackbar = (message, severity = 'success') =>
    setSnackbar({ open: true, message, severity });

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = (salary) => {
    // Create a simple text/html representation
    const content = generateSalarySlipHTML(salary);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `salary-slip-${salary.month}-${salary.year}.html`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const generateSalarySlipHTML = (salary) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Salary Slip</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .slip-container { max-width: 800px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; }
          .row { display: flex; justify-content: space-between; margin: 10px 0; padding: 10px 0; border-bottom: 1px solid #eee; }
          .amount { text-align: right; }
          .total-row { font-weight: bold; background-color: #f5f5f5; padding: 10px; }
        </style>
      </head>
      <body>
        <div class="slip-container">
          <div class="header">
            <h2>SALARY SLIP</h2>
            <p>Month: ${salary.month}/${salary.year}</p>
          </div>
          <div class="row">
            <span>Basic Salary</span>
            <span class="amount">₹${salary.basicSalary?.toFixed(2) || '0.00'}</span>
          </div>
          <div class="row">
            <span>Allowances</span>
            <span class="amount">₹${salary.allowances?.toFixed(2) || '0.00'}</span>
          </div>
          <div class="row">
            <span>Deductions</span>
            <span class="amount">₹${salary.deductions?.toFixed(2) || '0.00'}</span>
          </div>
          <div class="row total-row">
            <span>Net Salary</span>
            <span class="amount">₹${salary.netSalary?.toFixed(2) || '0.00'}</span>
          </div>
          <div class="row">
            <span>Status</span>
            <span>${salary.status}</span>
          </div>
          ${salary.payDate ? `<div class="row"><span>Pay Date</span><span>${new Date(salary.payDate).toLocaleDateString()}</span></div>` : ''}
        </div>
      </body>
      </html>
    `;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (salaries.length === 0) {
    return (
      <Box>
        <PageHeader title="Salary Slips" subtitle="View and download your salary slips" />
        <Box sx={{ p: 3 }}>
          <Alert severity="info">No salary slips available yet</Alert>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <PageHeader title="Salary Slips" subtitle="View and download your salary slips" />

      {!selectedSalary ? (
        <Box>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {salaries.map(salary => (
              <Grid item xs={12} sm={6} md={4} key={salary.id}>
                <Card
                  sx={{
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': { boxShadow: 4, transform: 'translateY(-2px)' },
                  }}
                  onClick={() => setSelectedSalary(salary)}
                >
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      {new Date(2024, salary.month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      ₹{salary.netSalary?.toFixed(2) || '0.00'}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Chip
                        label={salary.status}
                        color={salary.status === 'PAID' ? 'success' : 'warning'}
                        size="small"
                      />
                      <Typography variant="caption" color="textSecondary">
                        Click to view
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : (
        <Card>
          <CardContent>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                Salary Slip - {new Date(2024, selectedSalary.month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
              </Typography>
              <Button variant="outlined" onClick={() => setSelectedSalary(null)}>
                Back to List
              </Button>
            </Box>

            <Box
              sx={{
                border: '3px solid #1976d2',
                p: 4,
                borderRadius: 3,
                mb: 4,
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 20px rgba(25, 118, 210, 0.15)',
              }}
            >
              <Box sx={{ mb: 4, pb: 2, borderBottom: '3px solid #1976d2' }}>
                <Typography 
                  variant="h5" 
                  sx={{ 
                    textAlign: 'center', 
                    fontWeight: 'bold',
                    color: '#1976d2',
                    letterSpacing: 1,
                  }}
                >
                  📋 SALARY SLIP
                </Typography>
              </Box>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ 
                    p: 2, 
                    backgroundColor: '#f0f7ff',
                    borderRadius: 2,
                    border: '1px solid #90caf9'
                  }}>
                    <Typography variant="caption" sx={{ color: '#0d47a1', fontWeight: 'bold' }}>
                      MONTH/YEAR
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1565c0', mt: 0.5 }}>
                      {new Date(2024, selectedSalary.month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ 
                    p: 2, 
                    backgroundColor: selectedSalary.status === 'PAID' ? '#f1f8e9' : '#fff3e0',
                    borderRadius: 2,
                    border: `1px solid ${selectedSalary.status === 'PAID' ? '#c5e1a5' : '#ffe0b2'}`
                  }}>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: selectedSalary.status === 'PAID' ? '#558b2f' : '#e65100',
                        fontWeight: 'bold' 
                      }}
                    >
                      STATUS
                    </Typography>
                    <Box sx={{ mt: 0.5 }}>
                      <Chip
                        label={selectedSalary.status}
                        color={selectedSalary.status === 'PAID' ? 'success' : 'warning'}
                        sx={{ fontWeight: 'bold' }}
                      />
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              <TableContainer sx={{ mb: 3, border: '2px solid #e0e0e0', borderRadius: 2 }}>
                <Table>
                  <TableHead sx={{ backgroundColor: '#1565c0' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 'bold', color: 'white', fontSize: '1rem' }}>
                        Description
                      </TableCell>
                      <TableCell 
                        align="right" 
                        sx={{ fontWeight: 'bold', color: 'white', fontSize: '1rem' }}
                      >
                        Amount
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow sx={{ 
                      backgroundColor: '#f5f5f5',
                      '&:hover': { backgroundColor: '#eeeeee' }
                    }}>
                      <TableCell sx={{ fontWeight: '600', color: '#424242' }}>Basic Salary</TableCell>
                      <TableCell 
                        align="right"
                        sx={{ fontWeight: '600', color: '#424242' }}
                      >
                        ₹{selectedSalary.basicSalary?.toFixed(2) || '0.00'}
                      </TableCell>
                    </TableRow>
                    <TableRow sx={{ 
                      backgroundColor: '#c8e6c9',
                      border: '2px solid #4caf50'
                    }}>
                      <TableCell sx={{ fontWeight: 'bold', color: '#1b5e20', fontSize: '1.05rem' }}>
                        ✓ Allowances
                      </TableCell>
                      <TableCell 
                        align="right" 
                        sx={{ fontWeight: 'bold', color: '#1b5e20', fontSize: '1.05rem' }}
                      >
                        ₹{selectedSalary.allowances?.toFixed(2) || '0.00'}
                      </TableCell>
                    </TableRow>
                    <TableRow sx={{ 
                      backgroundColor: '#ffcdd2',
                      border: '2px solid #f44336'
                    }}>
                      <TableCell sx={{ fontWeight: 'bold', color: '#b71c1c', fontSize: '1.05rem' }}>
                        ✕ Deductions
                      </TableCell>
                      <TableCell 
                        align="right" 
                        sx={{ fontWeight: 'bold', color: '#b71c1c', fontSize: '1.05rem' }}
                      >
                        ₹{selectedSalary.deductions?.toFixed(2) || '0.00'}
                      </TableCell>
                    </TableRow>
                    <TableRow sx={{ 
                      backgroundColor: '#bbdefb',
                      border: '3px solid #2196f3',
                    }}>
                      <TableCell sx={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#0d47a1' }}>
                        💰 Net Salary
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{
                          fontWeight: 'bold',
                          fontSize: '1.2rem',
                          color: '#0d47a1',
                        }}
                      >
                        ₹{selectedSalary.netSalary?.toFixed(2) || '0.00'}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>

              {selectedSalary.payDate && (
                <Box sx={{ 
                  textAlign: 'center',
                  p: 2,
                  backgroundColor: '#eceff1',
                  borderRadius: 2,
                  border: '1px solid #b0bec5'
                }}>
                  <Typography variant="body2" sx={{ color: '#37474f', fontWeight: 'bold' }}>
                    📅 Pay Date: {new Date(selectedSalary.payDate).toLocaleDateString()}
                  </Typography>
                </Box>
              )}
            </Box>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', pt: 2 }}>
              <Button 
                variant="contained" 
                onClick={handlePrint}
                sx={{
                  backgroundColor: '#1976d2',
                  padding: '10px 30px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  '&:hover': {
                    backgroundColor: '#1565c0',
                    boxShadow: '0 4px 12px rgba(25, 118, 210, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                🖨️ Print
              </Button>
              <Button 
                variant="contained"
                onClick={() => handleDownload(selectedSalary)}
                sx={{
                  backgroundColor: '#388e3c',
                  padding: '10px 30px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  '&:hover': {
                    backgroundColor: '#2e7d32',
                    boxShadow: '0 4px 12px rgba(56, 142, 60, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                ⬇️ Download
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      <SnackbarNotification
        open={snackbar.open}
        message={snackbar.message}
        severity={snackbar.severity}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      />
    </Box>
  );
};

export default SalarySlips;
