import { useState, useEffect } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import DataTable from '../../components/common/DataTable';
import LoadingOverlay from '../../components/common/LoadingOverlay';
import { getDashboardStats } from '../../api/dashboardApi';

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats();
        setStats(response);
      } catch (err) {
        console.error('Failed to load report data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingOverlay />;

  return (
    <Box>
      <PageHeader title="Reports" subtitle="Business and HR reports" />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Employees" value={stats?.totalEmployees || 0} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Departments" value={stats?.totalDepartments || 0} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Approved Leaves" value={stats?.onLeave || 0} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Pending Leaves" value={stats?.pendingLeaves?.length || 0} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Salary Expense" value={`$${(stats?.salaryExpense || 0).toLocaleString()}`} />
        </Grid>
      </Grid>

      <Typography variant="h6" sx={{ mb: 2 }}>Recent Employees</Typography>
      <DataTable
        columns={[
          { field: 'id', headerName: 'ID' },
          { field: 'name', headerName: 'Name' },
          { field: 'department', headerName: 'Department' },
          { field: 'status', headerName: 'Status' },
        ]}
        rows={stats?.recentEmployees || []}
      />

      <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>Pending Leave Requests</Typography>
      <DataTable
        columns={[
          { field: 'id', headerName: 'ID' },
          { field: 'employee', headerName: 'Employee' },
          { field: 'type', headerName: 'Type' },
          { field: 'from', headerName: 'From' },
          { field: 'to', headerName: 'To' },
        ]}
        rows={stats?.pendingLeaves || []}
      />
    </Box>
  );
};

export default Reports;
