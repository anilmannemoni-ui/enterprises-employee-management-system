import { useState, useEffect } from 'react';
import { Box, Grid } from '@mui/material';
import { People, Business, AccountCircle, AttachMoney, EventNote, HowToReg } from '@mui/icons-material';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import MonthlyHiringChart from '../../components/charts/MonthlyHiringChart';
import AttendancePieChart from '../../components/charts/AttendancePieChart';
import DepartmentChart from '../../components/charts/DepartmentChart';
import SalaryExpenseChart from '../../components/charts/SalaryExpenseChart';
import LoadingOverlay from '../../components/common/LoadingOverlay';
import { getDashboardStats } from '../../api/dashboardApi';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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
      <PageHeader title="Dashboard" subtitle="Overview of company statistics and trends" />
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Employees" value={stats?.totalEmployees || 0} icon={<People />} color="#6366f1" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Active Employees" value={stats?.activeEmployees || 0} icon={<HowToReg />} color="#22c55e" subtitle={`${stats?.onLeave || 0} currently on leave`} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Departments" value={stats?.totalDepartments || 0} icon={<Business />} color="#f59e0b" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Attendance Rate" value={`${stats?.attendancePercent || 0}%`} icon={<AccountCircle />} color="#3b82f6" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Monthly Salary Expense" value={`$${(stats?.salaryExpense || 0).toLocaleString()}`} icon={<AttachMoney />} color="#ec4899" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Pending Leave Requests" value={stats?.pendingLeaves?.length || 0} icon={<EventNote />} color="#ef4444" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <MonthlyHiringChart data={stats?.monthlyHiring || []} />
        </Grid>
        <Grid item xs={12} lg={4}>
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
export default AdminDashboard;