import { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { useAuth } from '../../hooks/useAuth';
import DataTable from '../../components/common/DataTable';
import LoadingOverlay from '../../components/common/LoadingOverlay';
import { getAttendanceByEmployee } from '../../api/attendanceApi';
import PageHeader from '../../components/common/PageHeader';

const MyAttendance = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      setLoading(true);
      try {
        if (!user?.employeeId) return;
        const records = await getAttendanceByEmployee(user.employeeId);
        setRecords(records || []);
      } catch (err) {
        console.error('Failed to load attendance', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, [user]);

  const columns = [
    { field: 'date', headerName: 'Date' },
    { field: 'employeeName', headerName: 'Employee' },
    { field: 'checkIn', headerName: 'Check In' },
    { field: 'checkOut', headerName: 'Check Out' },
    { field: 'status', headerName: 'Status' }
  ];

  return (
    <Box>
      <PageHeader title="My Attendance" subtitle="Your attendance history" />
      {loading ? <LoadingOverlay /> : <DataTable columns={columns} rows={records} loading={loading} />}
    </Box>
  );
};

export default MyAttendance;
