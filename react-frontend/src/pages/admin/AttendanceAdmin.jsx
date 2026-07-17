import { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import LoadingOverlay from '../../components/common/LoadingOverlay';
import { getAllAttendance } from '../../api/attendanceApi';

const AttendanceAdmin = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const response = await getAllAttendance();
      setRecords(response || []);
    } catch (err) {
      console.error('Failed to load attendance records', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const columns = [
    { field: 'date', headerName: 'Date' },
    { field: 'employeeName', headerName: 'Employee' },
    { field: 'checkIn', headerName: 'Check In' },
    { field: 'checkOut', headerName: 'Check Out' },
    { field: 'status', headerName: 'Status' },
  ];

  return (
    <Box>
      <PageHeader title="Attendance Management" subtitle="View attendance records for all employees" />
      {loading ? <LoadingOverlay /> : <DataTable columns={columns} rows={records} loading={loading} />}
    </Box>
  );
};

export default AttendanceAdmin;
