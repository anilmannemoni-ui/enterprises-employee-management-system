import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, InputAdornment, IconButton, Alert, CircularProgress, Paper } from '@mui/material';
import { AccountCircle, Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { login as loginApi } from '../api/authApi';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      const authData = await loginApi(data.username, data.password);
      login(authData.token);

      const role = authData.role || 'EMPLOYEE';
      if (role === 'ADMIN') navigate('/admin');
      else if (role === 'HR') navigate('/hr');
      else navigate('/employee');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(45deg, #0f172a 30%, #1e1b4b 90%)', p: 2 }}>
      <Paper elevation={24} sx={{ p: 4, width: '100%', maxWidth: 420, borderRadius: 3, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
          <Box sx={{ width: 48, height: 48, borderRadius: 2, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 24 }}>E</Typography>
          </Box>
          <Typography variant="h5" fontWeight={700} gutterBottom>Enterprise EMS</Typography>
          <Typography variant="body2" color="text.secondary">Sign in to your account</Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField fullWidth margin="normal" label="Username" {...register('username', { required: 'Username is required' })} error={!!errors.username} helperText={errors.username?.message} InputProps={{ startAdornment: <InputAdornment position="start"><AccountCircle /></InputAdornment> }} />
          <TextField fullWidth margin="normal" label="Password" type={showPassword ? 'text' : 'password'} {...register('password', { required: 'Password is required' })} error={!!errors.password} helperText={errors.password?.message} InputProps={{ startAdornment: <InputAdornment position="start"><Lock /></InputAdornment>, endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)} edge="end">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> }} sx={{ mb: 3 }} />
          
          <Button fullWidth type="submit" variant="contained" disabled={loading} sx={{ py: 1.5, fontSize: 16, fontWeight: 600, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};
export default LoginPage;