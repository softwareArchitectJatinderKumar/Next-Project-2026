'use client';
import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Select,
  MenuItem,
  FormControl,
  FormHelperText,
  Grid,
  TablePagination,
  InputAdornment,
  Skeleton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { GetCentralMailReceivedDetailsAction } from '@/app/actions/Cms/GetCentralMailReceivedDetailsAction';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { GetMailReceiveUpdatedAction } from '@/app/actions/Cms/GetMailReceiveUpdatedAction';

const CentralMailReceived = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { data: session } = useSession();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);

  // Snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  useEffect(() => {
    GetCentralMailReceivedDetails();
  }, []);

  const GetCentralMailReceivedDetails = async () => {
    try {
      setLoading(true);
      const response = await GetCentralMailReceivedDetailsAction();
      if (response?.status === 'success' && response.ApiData) {
        const splitValue = String(session?.user?.token).split('NEXT2121ANG');
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setData(parsedData);
      }
    } catch (error) {
      console.error('Error fetching Central Mail data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (id: number, field: string, value: any) => {
    setData(prev =>
      prev.map(row => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setPage(0);
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const filteredData = data.filter(
    row =>
      row.regdNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.subject?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pagedData = filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const renderSkeletonRow = (index: number) => (
    <TableRow key={`skeleton-${index}`}>
      {[...Array(16)].map((_, idx) => (
        <TableCell key={`sk-${index}-${idx}`}>
          <Skeleton variant="text" height={30} />
        </TableCell>
      ))}
    </TableRow>
  );

  const validateRow = (row: any): boolean => {
    const errorObj: { [key: string]: string } = {};
    if (!row.MailStatus) errorObj[`${row.id}_status`] = 'Mail status is required';
    if (!row.Remarks) errorObj[`${row.id}_remarks`] = 'Remarks are required';
    setErrors(errorObj);
    return Object.keys(errorObj).length === 0;
  };

  const handleUpdateClick = (row: any) => {
    if (validateRow(row)) {
      setSelectedRow(row);
      setDialogOpen(true);
    }
  };

  const confirmUpdate = async () => {
    if (selectedRow) {
      try {
        const payload = {
          RegisterId: selectedRow.registerId,
          MailStatus: selectedRow.MailStatus,
          Remarks: selectedRow.Remarks,
          AfterStatus: selectedRow.afterStatus
        };

        const token = session?.user?.token;
        if (!token) throw new Error('Token missing');
        const splitValue = token.split('NEXT2121ANG');
        const credentialsJson = JSON.stringify(payload);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await GetMailReceiveUpdatedAction(Data);

        if (response?.status === 'success' && response.ApiData) {
          showSnackbar('Acknowledgement successful.', 'success');
          GetCentralMailReceivedDetails();
        } else {
          showSnackbar('Acknowledgement failed.', 'error');
        }
      } catch (error) {
        console.error('Acknowledgement error:', error);
        showSnackbar('Error during acknowledgement.', 'error');
      }
    }
    setDialogOpen(false);
    setSelectedRow(null);
  };

  const cancelUpdate = () => {
    setDialogOpen(false);
    setSelectedRow(null);
  };

  return (
    <Box p={2}>
      <Grid container justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight="bold">
          Central Mail Received Details
        </Typography>
        <TextField
          placeholder="Search by Diary No or Subject"
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ width: 300 }}
          size="small"
        />
      </Grid>

      <Paper sx={{ overflowX: 'auto', p: 2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Created By</TableCell>
              <TableCell>Diary No</TableCell>
              <TableCell>Date of Entry</TableCell>
              <TableCell>CMS Receipt No</TableCell>
              <TableCell>CMS Receipt Date</TableCell>
              <TableCell>No of Pages</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>By Whom Sent</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Division</TableCell>
              <TableCell>Is Govt Dak</TableCell>
              <TableCell>Reply Required Date</TableCell>
              <TableCell sx={{ minWidth: 160 }}>Mail Status</TableCell>
              <TableCell sx={{ minWidth: 200 }}>Remarks</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? [...Array(5)].map((_, i) => renderSkeletonRow(i))
              : pagedData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={16} align="center">
                      No records available
                    </TableCell>
                  </TableRow>
                ) : (
                  pagedData.map((row, index) => (
                    <TableRow key={row.id || `row-${index}`}>
                      <TableCell>{row.createdBy}</TableCell>
                      <TableCell>{row.regdNo}</TableCell>
                      <TableCell>{row.dateOfEntry}</TableCell>
                      <TableCell>{row.receiptNo}</TableCell>
                      <TableCell>{row.dateOfReceipt}</TableCell>
                      <TableCell>{row.noOfPagesReceived}</TableCell>
                      <TableCell>{row.subject}</TableCell>
                      <TableCell>{row.quantity}</TableCell>
                      <TableCell>{row.fromWhomReceived}</TableCell>
                      <TableCell>{row.department}</TableCell>
                      <TableCell>{row.divison}</TableCell>
                      <TableCell>{row.isGovtDak}</TableCell>
                      <TableCell>{row.govtDakReplyRequiredDate}</TableCell>
                      <TableCell>
                        <FormControl
                          size="small"
                          error={!!errors[`${row.id}_status`]}
                          sx={{ width: 140 }}
                        >
                          <Select
                            value={row.MailStatus || ''}
                            displayEmpty
                            onChange={e => handleChange(row.id, 'MailStatus', e.target.value)}
                          >
                            <MenuItem value="">Select</MenuItem>
                            <MenuItem value="1">Received</MenuItem>
                            <MenuItem value="0">Not Received</MenuItem>
                          </Select>
                          {errors[`${row.id}_status`] && (
                            <FormHelperText>{errors[`${row.id}_status`]}</FormHelperText>
                          )}
                        </FormControl>
                      </TableCell>
                      <TableCell>
                        <TextField
                          multiline
                          size="small"
                          value={row.Remarks || ''}
                          onChange={e => handleChange(row.id, 'Remarks', e.target.value)}
                          error={!!errors[`${row.id}_remarks`]}
                          helperText={errors[`${row.id}_remarks`] || ''}
                          sx={{ width: 180 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => handleUpdateClick(row)}
                        >
                          Update
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={filteredData.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 20]}
        />
      </Paper>

      {/* Confirmation Dialog */}
      <Dialog open={dialogOpen} onClose={cancelUpdate}>
        <DialogTitle>Confirm Update</DialogTitle>
        <DialogContent>
          Are you sure you want to update this record?
        </DialogContent>
        <DialogActions>
          <Button onClick={cancelUpdate} color="inherit">
            No
          </Button>
          <Button onClick={confirmUpdate} color="primary" autoFocus>
            Yes, Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CentralMailReceived;
