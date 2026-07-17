import { Box, Typography, Paper } from '@mui/material';

const StatCard = ({ title, value, icon, color = '#6366f1', subtitle }) => (
  <Paper sx={{ p: 3, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: `0 8px 25px ${color}30` }, position: 'relative', overflow: 'hidden' }}>
    <Box sx={{ position: 'absolute', top: -10, right: -10, opacity: 0.1, fontSize: 80, color }}>{icon}</Box>
    <Typography variant="body2" color="text.secondary" gutterBottom>{title}</Typography>
    <Typography variant="h4" fontWeight={700} sx={{ color }}>{value}</Typography>
    {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
  </Paper>
);
export default StatCard;