import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
      <Typography variant="h1" fontWeight={800} sx={{ background: 'linear-gradient(135deg, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 2 }}>404</Typography>
      <Typography variant="h5" color="text.secondary" gutterBottom>Page Not Found</Typography>
      <Button variant="contained" onClick={() => navigate('/login')} sx={{ mt: 4 }}>Go to Login</Button>
    </Box>
  );
};
export default NotFoundPage;