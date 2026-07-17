import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const COLORS = ['#22c55e', '#ef4444', '#f59e0b', '#6366f1'];

const AttendancePieChart = ({ data = [] }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
    <Typography variant="h6" fontWeight={600} gutterBottom>Attendance Overview</Typography>
    <Box sx={{ height: 300, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none">
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} itemStyle={{ color: '#fff' }} />
          <Legend iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);
export default AttendancePieChart;