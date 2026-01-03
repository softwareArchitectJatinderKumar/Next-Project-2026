'use client';
import React, { useEffect, useState } from 'react';
import {
  Box, Button, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TextField, Select, MenuItem, FormControl, InputLabel, Checkbox,
  Snackbar, Alert, Theme,
  Typography
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Paper from '@mui/material/Paper';
import { PickerValue } from '@mui/x-date-pickers/internals';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { GetStudentAcksAction } from '@/app/actions/HostelMailAcknowledgeAction/GetStudentAcksAction';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { GetUpdateHostekmailAckAction } from '@/app/actions/HostelMailAcknowledgeAction/GetUpdateHostekmailAckAction';

const HostelMailAcknowledgeView = () => {
  const { data: session } = useSession();
  const [mailData, setMailData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorRows, setErrorRows] = useState<number[]>([]);
  const [alert, setAlert] = useState({ open: false, severity: 'success', message: '' });

  useEffect(() => {
    GetStudentAck();
  }, []);

  const GetStudentAck = async () => {
    setLoading(true);
    try {
      const response = await GetStudentAcksAction();
      if (response?.status === "success" && response.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const data = JSON.parse(decryptedData).map((item: any) => ({
          ...item,
          selected: false,
          receivedDate: null,
          ackStatus: '',
          remarks: ''
        }));
        setMailData(data);
      } else {
        setMailData([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setMailData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (index: number, field: string, value: string | PickerValue) => {
    const updated = [...mailData];
    updated[index][field] = value;
    setMailData(updated);
  };

  const handleCheckbox = (index: number) => {
    const updated = [...mailData];
    updated[index].selected = !updated[index].selected;
    setMailData(updated);
  };

  const handleReset = () => {
    const updated = mailData.map(row => row.selected
      ? { ...row, receivedDate: null, ackStatus: '', remarks: '' }
      : row
    );
    setMailData(updated);
    setErrorRows([]);
  };

  const handleSave = async () => {
    const selectedRows = mailData.filter(row => row.selected);
    if (selectedRows.length === 0) {
      setAlert({
        open: true,
        severity: 'error',
        message: 'Please select at least one record to submit.'
      });
      return;
    }

    const errors: number[] = [];
    selectedRows.forEach((row, index) => {
      if (!row.receivedDate || !row.ackStatus || row.ackStatus === 'Select') {
        const originalIndex = mailData.findIndex(r => r === row);
        errors.push(originalIndex);
      }
    });

    if (errors.length > 0) {
      setErrorRows(errors);
      setAlert({
        open: true,
        severity: 'error',
        message: 'Please fill all required fields for selected rows.'
      });
      return;
    }

    try {
      if (!session?.user?.token) throw new Error("Session or token is missing");

      const splitValue = session.user.token.split("NEXT2121ANG");
      const payload = {
        items: selectedRows.map(row => ({
          ...row,
          receivedDate: new Date(row.receivedDate.getTime() - row.receivedDate.getTimezoneOffset() * 60000).toISOString().split('T')[0]
        }))
      };
      const { Data } = encryptData(JSON.stringify(payload), splitValue[1]);

      const response = await GetUpdateHostekmailAckAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const decrypted = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsed = JSON.parse(decrypted);
        const status = parsed[0];

        if (status.message === "Success") {
          await GetStudentAck();
          setAlert({
            open: true,
            severity: 'success',
            message: 'Acknowledgements submitted successfully!'
          });
        } else {
          setAlert({
            open: true,
            severity: 'error',
            message: status.message || 'Submission failed.'
          });
        }
      } else {
        setAlert({
          open: true,
          severity: 'error',
          message: response?.message || 'Submission failed.'
        });
      }
    } catch (err) {
      console.error("Submission error:", err);
      setAlert({
        open: true,
        severity: 'error',
        message: 'Something went wrong. Please try again.'
      });
    }
  };

  const handleAlertClose = () => {
    setAlert({ ...alert, open: false });
  };

  return (
    <Box sx={{
      backgroundColor: (theme) => theme.palette.background.paper,
      borderRadius: (theme: Theme) => Number(theme.shape.borderRadius) / 18,
      p: "30px 25px 20px",
      marginBottom: "30px",
      position: "relative",
      overflow: "hidden",
    }}>
      {mailData.length > 0 ? (
        <>
          <TableContainer component={Paper}>

            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Tick</TableCell>
                  <TableCell>Date of Entry</TableCell>
                  <TableCell>Receipt No</TableCell>
                  <TableCell>Type of Item</TableCell>
                  <TableCell>Date of Receiving</TableCell>
                  <TableCell>Acknowledgement</TableCell>
                  <TableCell>Remarks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mailData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Checkbox checked={row.selected || false} onChange={() => handleCheckbox(index)} />
                    </TableCell>
                    <TableCell>
                      {row.date ? new Date(row.date).toLocaleDateString('en-GB') : ''}
                    </TableCell>
                    <TableCell>{row.receiptNo}</TableCell>
                    <TableCell>{row.itemType}</TableCell>
                    <TableCell>
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          value={row.receivedDate || null}
                          label="Date of Receiving"
                          onChange={(date) => handleChange(index, 'receivedDate', date)}
                          slotProps={{
                            textField: {
                              size: 'small',
                              error: row.selected && errorRows.includes(index) && !row.receivedDate
                            }
                          }}
                        />
                      </LocalizationProvider>
                    </TableCell>
                    <TableCell>
                      <FormControl fullWidth size="small">
                        <InputLabel>Status</InputLabel>
                        <Select
                          value={row.ackStatus || 'Select'}
                          error={row.selected && errorRows.includes(index) && (!row.ackStatus || row.ackStatus === 'Select')}
                          label="Status"
                          onChange={(e) => handleChange(index, 'ackStatus', e.target.value)}
                        >
                          <MenuItem value="Select">Select</MenuItem>
                          <MenuItem value="Received">Received</MenuItem>
                          <MenuItem value="Not Received">Not Received</MenuItem>
                          <MenuItem value="Returned">Returned</MenuItem>
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>
                      <TextField
                        label="Remarks"
                        sx={{ width: 200 }}
                        multiline
                        value={row.remarks || ''}
                        onChange={(e) => handleChange(index, 'remarks', e.target.value)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

          </TableContainer>



          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Submit
            </Button>
            <Button variant="outlined" color="secondary" onClick={handleReset}>
              Reset Selected
            </Button>
          </Box>
        </>
      ) : (
        <Typography align="center" variant="h6" sx={{ mt: 4 }}>
          No records available
        </Typography>
      )}

      <Snackbar
        open={alert.open}
        autoHideDuration={5000}
        onClose={handleAlertClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert severity={alert.severity as any} onClose={handleAlertClose} sx={{ width: '100%' }}>
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default HostelMailAcknowledgeView;
