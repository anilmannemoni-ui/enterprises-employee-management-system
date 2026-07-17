import { Box, CircularProgress, Typography } from '@mui/material';
const LoadingOverlay = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400, gap: 2 }}>
    <CircularProgress size={48} />
    <Typography color="text.secondary">Loading...</Typography>
  </Box>
);
export default LoadingOverlay;