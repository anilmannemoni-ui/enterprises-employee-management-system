import { useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, TextField, InputAdornment, Box, LinearProgress, IconButton } from '@mui/material';
import { Search, SentimentDissatisfied, Edit, Delete, Visibility } from '@mui/icons-material';

const DataTable = ({ columns, rows = [], loading = false, onEdit, onDelete, onView }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const filteredRows = rows.filter(row => 
    Object.values(row).some(val => String(val).toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', borderRadius: 2, background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <Box sx={{ p: 2 }}>
        <TextField size="small" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} sx={{ width: 300 }} />
      </Box>
      {loading && <LinearProgress />}
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.field} sx={{ bgcolor: 'rgba(99,102,241,0.1)', fontWeight: 600 }}>{col.headerName}</TableCell>
              ))}
              {(onEdit || onDelete || onView) && <TableCell sx={{ bgcolor: 'rgba(99,102,241,0.1)', fontWeight: 600, align: 'right' }}>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.length === 0 && !loading ? (
              <TableRow>
                <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 5 }}>
                  <SentimentDissatisfied sx={{ fontSize: 40, color: 'text.secondary', mb: 1 }} />
                  <div>No records found</div>
                </TableCell>
              </TableRow>
            ) : (
              filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => (
                <TableRow hover role="checkbox" tabIndex={-1} key={row.id || i}>
                  {columns.map((col) => (
                    <TableCell key={col.field}>
                      {col.renderCell ? col.renderCell(row) : row[col.field]}
                    </TableCell>
                  ))}
                  {(onEdit || onDelete || onView) && (
                    <TableCell align="right">
                      {onView && <IconButton size="small" color="primary" onClick={() => onView(row)}><Visibility fontSize="small" /></IconButton>}
                      {onEdit && <IconButton size="small" color="info" onClick={() => onEdit(row)}><Edit fontSize="small" /></IconButton>}
                      {onDelete && <IconButton size="small" color="error" onClick={() => onDelete(row)}><Delete fontSize="small" /></IconButton>}
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination rowsPerPageOptions={[5, 10, 25]} component="div" count={filteredRows.length} rowsPerPage={rowsPerPage} page={page} onPageChange={handleChangePage} onRowsPerPageChange={handleChangeRowsPerPage} />
    </Paper>
  );
};
export default DataTable;