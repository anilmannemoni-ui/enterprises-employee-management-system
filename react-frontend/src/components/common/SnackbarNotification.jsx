import { Snackbar, Alert, Slide } from '@mui/material';
const SnackbarNotification = ({ open, message, severity = 'success', onClose }) => (
  <Snackbar open={open} autoHideDuration={4000} onClose={onClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} TransitionComponent={Slide}>
    <Alert onClose={onClose} severity={severity} variant="filled" sx={{ borderRadius: 2, width: '100%' }}>{message}</Alert>
  </Snackbar>
);
export default SnackbarNotification;