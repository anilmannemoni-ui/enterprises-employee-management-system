import { useState, useEffect } from 'react';
import { Box, Grid } from '@mui/material';
import PageHeader from '../../components/common/PageHeader';
import MonthlyHiringChart from '../../components/charts/MonthlyHiringChart';
import AttendancePieChart from '../../components/charts/AttendancePieChart';
import DepartmentChart from '../../components/charts/DepartmentChart';
import SalaryExpenseChart from '../../components/charts/SalaryExpenseChart';
import LoadingOverlay from '../../components/common/LoadingOverlay';
import { getDashboardStats } from '../../api/dashboardApi';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats();
        setStats(response);
      } catch (err) {
        console.error('Failed to load analytics data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingOverlay />;

  const departmentData = stats?.departmentHeadcount?.map((item) => ({
    name: item.name,
    employees: item.count,
  })) || [];

  const salaryData = stats?.salaryTrend?.map((item) => ({
    month: item.month,
    expense: item.amount,
  })) || [];

  return (
    <Box>
      <PageHeader title="Analytics" subtitle="Data insights and workforce metrics" />
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <MonthlyHiringChart data={stats?.monthlyHiring || []} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <AttendancePieChart data={stats?.attendanceBreakdown || []} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <DepartmentChart data={departmentData} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <SalaryExpenseChart data={salaryData} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics;
