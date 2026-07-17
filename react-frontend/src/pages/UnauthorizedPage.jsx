import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Lock } from '@mui/icons-material';

const UnauthorizedPage = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
      <Lock sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
      <Typography variant="h4" fontWeight={700} gutterBottom>403 - Access Denied</Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>You don't have permission to access this resource.</Typography>
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mt: 4 }}>Go Back</Button>
    </Box>
  );
};
export default UnauthorizedPage;