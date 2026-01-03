'use client';
import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Rating, TablePagination, Skeleton
} from '@mui/material';
import { GetLostAndFoundAction } from '@/app/actions/LostAndFoundDetailsAction/LostAndFoundReportAction';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { GetClaimItemAction } from '@/app/actions/LostAndFoundDetailsAction/GetClaimItemAction';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert, { AlertColor } from '@mui/material/Alert';
import { AcknowledgementAction } from '@/app/actions/LostAndFoundDetailsAction/AcknowledgementAction';


const LostAndFoundReport = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { data: session } = useSession();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>('success');

  const showSnackbar = (message: string, severity: AlertColor) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };


  useEffect(() => {
    GetLostAndFoundDetails();
  }, []);

  const GetLostAndFoundDetails = async () => {
    try {
      setLoading(true);
      const response = await GetLostAndFoundAction();
      if (response?.status === 'success' && response.ApiData) {
        const splitValue = String(session?.user?.token).split('NEXT2121ANG');
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        if (parsedData.length > 0) {
          setRows(parsedData);
        }
      }
    } catch (error) {
      console.error('Error fetching Lost & Found data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClaimClick = (item: any) => {
    debugger;
    setSelectedItem(item);
    setOpenDialog(true);
  };

  const handleSubmitClaim = async () => {
    try {
      const token = session?.user?.token;
      if (!token) throw new Error('Token missing');

      const splitValue = token.split('NEXT2121ANG');
      const payload = { ItemId: selectedItem };
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetClaimItemAction(Data);

      if (response?.status === 'success' && response.ApiData) {
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);

        if (parsedData?.length > 0) {
          showSnackbar('Claim submitted successfully.', 'success');
        } else {
          showSnackbar('Claim submission failed or no data returned.', 'warning');
        }
      } else {
        showSnackbar('Failed to submit claim.', 'error');
      }
    } catch (error) {
      console.error('Error submitting claim:', error);
      showSnackbar('Error submitting claim.', 'error');
    } finally {
      setOpenDialog(false);
      GetLostAndFoundDetails(); // Refresh the table
    }
  };


  const handleChangePage = (event: any, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: { target: { value: string } }) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };


  const handleAcknowledgementClick = async (itemId: number, rating: number) => {
    if (!rating || rating === 0) {
    showSnackbar('Please select a rating before acknowledgement.', 'warning');
    return;
  }
    
  try {
    const token = session?.user?.token;
    if (!token) throw new Error('Token missing');

    const splitValue = token.split('NEXT2121ANG');

    const payload = {
      ItemId: itemId,
      Rating: rating
    };

    const credentialsJson = JSON.stringify(payload);
    const { Data } = encryptData(credentialsJson, splitValue[1]);

    const response = await AcknowledgementAction(Data); // ⬅️ Call your API

    if (response?.status === 'success' && response.ApiData) {
      showSnackbar('Acknowledgement successful.', 'success');
      GetLostAndFoundDetails(); // Refresh the list
      
    } else {
      showSnackbar('Acknowledgement failed.', 'error');
    }
  } catch (error) {
    console.error('Acknowledgement error:', error);
    showSnackbar('Error during acknowledgement.', 'error');
  }
};


  return (
    <Box >
      <Typography variant="h5" align="center" gutterBottom>
        LOST & FOUND - CLAIM BY OWNER
      </Typography>

      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Item Name</TableCell>
              <TableCell>Found Location</TableCell>
              <TableCell>Collection Location</TableCell>
              <TableCell>AO Office Details</TableCell>
              <TableCell>Claim</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Acknowledgement</TableCell>
              <TableCell>Item Received By</TableCell>
              <TableCell>Item Received Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              // Show skeleton rows during loading
              [...Array(rowsPerPage)].map((_, idx) => (
                <TableRow key={idx}>
                  {Array.from({ length: 10 }).map((_, colIdx) => (
                    <TableCell key={colIdx}>
                      <Skeleton variant="text" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  No records available
                </TableCell>
              </TableRow>
            ) : (
              rows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.date}</TableCell>
                    <TableCell>{row.itemName}</TableCell>
                    <TableCell>{row.receivingLocation}</TableCell>
                    <TableCell>{row.collectionLocation}</TableCell>
                    <TableCell>{row.aoOfficeDetails}</TableCell>

                    <TableCell>

                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleClaimClick(row.id)}
                        disabled={!!row.alreadyRequest}
                      >
                        Claim
                      </Button>

                    </TableCell>
                    <TableCell>
                      {row.alreadyRequest && row.clamiedReceivedBy && (
                        <Rating
                          name={`rating-${row.id}`}
                          value={row.rating || 0}
                          size="small"
                          onChange={(e, value) => {
                            const updated = rows.map((r) =>
                              r.id === row.id ? { ...r, rating: value } : r
                            );
                            setRows(updated);
                          }}
                        />
                      )}
                    </TableCell>
                    <TableCell>
                      {/* <Button variant="text" size="small"
                      disabled={!!row.clamiedReceivedBy}
                      >Acknowledgement</Button> */}
                      <TableCell>
                        {row.alreadyRequest && row.clamiedReceivedBy && (
                          <Button
                            variant="outlined"
                            size="small"
                             onClick={() => handleAcknowledgementClick(row.id, row.rating || 0)}
                          >
                            Acknowledgement
                          </Button>
                        )}
                      </TableCell>

                    </TableCell>
                    <TableCell>{row.receivedBy}</TableCell>
                    <TableCell>{row.receivedDate}</TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>

        {!loading && (
          <TablePagination
            component="div"
            count={rows.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={[5, 10, 20]}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}
      </TableContainer>

      {/* Claim Confirmation Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Claim Submission Confirmation</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>1. Are you sure to claim this item?</Typography>
          <Typography gutterBottom>
            2. In case your claim is not genuine, disciplinary action may be imposed.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSubmitClaim} variant="contained" color="primary">
            Submit
          </Button>
          <Button onClick={() => setOpenDialog(false)} variant="outlined">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>


      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>

    </Box>
  );
};

export default LostAndFoundReport;
