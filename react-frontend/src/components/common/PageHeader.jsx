import { Box, Typography, Divider } from '@mui/material';

const PageHeader = ({ title, subtitle, action }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
      <Box>
        <Typography variant="h4" fontWeight={700}>{title}</Typography>
        {subtitle && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{subtitle}</Typography>}
      </Box>
      {action}
    </Box>
    <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
  </Box>
);
export default PageHeader;