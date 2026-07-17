import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <Box sx={{ bgcolor: '#1e293b', p: 1.5, borderRadius: 2, border: '1px solid rgba(255,255,255,0.1)' }}>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
        <Typography variant="body1" fontWeight={600} color="#6366f1">{payload[0].value} hires</Typography>
      </Box>
    );
  }
  return null;
};

const MonthlyHiringChart = ({ data = [] }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
    <Typography variant="h6" fontWeight={600} gutterBottom>Monthly Hiring</Typography>
    <Box sx={{ height: 300, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
          <defs>
            <linearGradient id="hiringGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          <Bar dataKey="count" fill="url(#hiringGrad)" radius={[6,6,0,0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  </Paper>
);
export default MonthlyHiringChart;