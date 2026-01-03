'use client';

import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Button, Grid, Paper, Link, Divider, CircularProgress,
  TableContainer, Table, TableHead, TableRow, TableCell, TableBody, TablePagination,
  Skeleton, Stack
} from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useSession } from 'next-auth/react';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import {
  GetAttendanceCountAction,
  GetAttendanceInteractioSlotAction
} from '@/app/actions/PhdStudentBiometricAttendanceAction/GetAttendanceInteractioSlotAction';
import { GetAttendancePhdStudentAction } from '@/app/actions/PhdStudentBiometricAttendanceAction/GetAttendancePhdStudentAction';
import { subMonths } from 'date-fns';
import { GetDownloadRdlReportAction } from '@/app/actions/PhdStudentBiometricAttendanceAction/GetDownloadRdlReportAction';
import Printphdattendancedata from './Printphdattendancedata';

export default function PhdStudentBiometricAttendanceView() {
  const { data: session } = useSession();

  const [fromDate, setFromDate] = useState<Date | null>(subMonths(new Date(), 1));
  const [toDate, setToDate] = useState<Date | null>(new Date());
  const [errors, setErrors] = useState({ fromDate: false, toDate: false });
  const [loading, setLoading] = useState(false);
  const [showData, setShowData] = useState(false);
  const [columns, setColumns] = useState<GridColDef[]>([]);
  const [rows, setRows] = useState<any[]>([]);
  const [data, setData] = useState<any>(null);
  const [acount, setAcount] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {

    GetAttendanceCount();
    GetAttendanceInteractionSlot();
    //GetDownloadRdlReport();
 

  }, []);

  useEffect(() => {
    handleShowClick();

  }, []);


  const coloredColumns = columns.map((col) => {
  if (col.field === 'Attendance_Status') {
    return {
      ...col,
      renderCell: (params: any) => (
        <Box
          sx={{
            color: params.value === 'Present' ? 'green' : 'red',
            fontWeight: 'bold',
          }}
        >
          {params.value}
        </Box>
      ),
    };
  }
  return col;
});


  const handleShowClick = async () => {
    const validationErrors = {
      fromDate: !fromDate,
      toDate: !toDate,
    };
    setErrors(validationErrors);
    if (validationErrors.fromDate || validationErrors.toDate) return;

    setShowData(false);
    setLoading(true);

    try {
      const token = session?.user?.token;
      if (!token) throw new Error('Token missing');

      const splitValue = token.split('NEXT2121ANG');
      const payload = { StartDate: fromDate, EndDate: toDate };
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetAttendancePhdStudentAction(Data);

      if (response?.status === 'success' && response.ApiData) {
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);

        if (parsedData.length > 0) {
          const dynamicColumns: GridColDef[] = Object.keys(parsedData[0]).map((key) => ({
            field: key,
            headerName: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
            width: 180,
            flex: 1,
          }));

          const dataWithId = parsedData.map((item: any, index: number) => ({
            id: index + 1,
            ...item,
          }));

          setColumns(dynamicColumns);
          setRows(dataWithId);
        } else {
          setColumns([]);
          setRows([]);
        }
      } else {
        setColumns([]);
        setRows([]);
      }

      setShowData(true);
    } catch (error) {
      console.error('Error fetching biometric attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const GetAttendanceCount = async () => {
    try {
      const response = await GetAttendanceCountAction();
      if (response?.status === 'success' && response.ApiData) {
        const splitValue = String(session?.user?.token).split('NEXT2121ANG');
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        if (parsedData.length > 0) {
          setAcount(parsedData);
        }
      }
    } catch (error) {
      console.error('Error fetching attendance summary:', error);
    }
  };


  const GetDownloadRdlReport = async () => {

    try {

      const Vid = '';
      // 1. Prepare report request
      const reportRequest = {
        format: "PDF",
        reportName: "ums/rptCourseWiseStudentAttendance",
        parameters: [
          { name: "VId", value: Vid.toString(), }
        ]
      };

      // 2. Validate session and token
      if (!session?.user?.token) {
        throw new Error("Authentication required: No active session found");
      }

      const [_, encryptionKey] = session.user.token.split("NEXT2121ANG");
      if (!encryptionKey) {
        throw new Error("Invalid token format - missing encryption key");
      }

      // 3. Encrypt and send request
      const { Data } = encryptData(JSON.stringify(reportRequest), encryptionKey);
      const response = await GetDownloadRdlReportAction(Data);
      debugger;
      // console.log("report", response)
      // 4. Validate response
      if (!response) {
        throw new Error("No response received from the server");
      }

      if (response.status !== "success" || !response.ApiData) {
        throw new Error(response.message || "Failed to generate PDF document");
      }

      // 5. Debug received data
      // console.log("Received base64 data length:", response.ApiData.length);
      // console.log("First 10 chars:", response.ApiData.substring(0, 10));

      // 6. Convert and validate PDF
      const binaryString = atob(response.ApiData);
      const bytes = new Uint8Array(binaryString.length);

      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // Check PDF magic number (%PDF)
      if (bytes.length < 4 ||
        bytes[0] !== 0x25 || // %
        bytes[1] !== 0x50 || // P
        bytes[2] !== 0x44 || // D
        bytes[3] !== 0x46) { // F
        console.error("Invalid PDF header bytes:", bytes.slice(0, 4));
        throw new Error("Downloaded file is not a valid PDF document");
      }

      // 7. Create and trigger download
      const blob = new Blob([bytes], { type: "application/pdf" });
      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `bonafide_${new Date().toISOString().slice(0, 10)}.pdf`;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();

      // 8. Cleanup resources
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      }, 100);

      // alert("PDF download initiated successfully");
      setDownloadSuccess(true);

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to download certificate";
      // setError(errorMessage);
      // setErrorSnackbar({
      //   open: true,
      //   message: errorMessage
      // });


    }
  };


  const GetAttendanceInteractionSlot = async () => {
    try {
      const response = await GetAttendanceInteractioSlotAction();
      if (response?.status === 'success' && response.ApiData) {
        const splitValue = String(session?.user?.token).split('NEXT2121ANG');
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        if (parsedData.length > 0) {
          setData(parsedData[0]);
        }
      }
    } catch (error) {
      console.error('Error fetching interaction slot data:', error);
    }
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const generatePrintableTable = () => {
    if (acount.length === 0) return '<p>No attendance data available.</p>';

    const rowsHtml = acount
      .map(
        (item) =>
          `<tr><td>${item.year}</td><td>${item.month}</td><td>${item.attendance_Present_Count}</td></tr>`
      )
      .join('');

    return `
    <h2 style="text-align:center;">Attendance Summary</h2>
    <table>
      <thead>
        <tr><th>Year</th><th>Month</th><th>Attendance Present Count</th></tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
  `;
  };

const generateDataGridPrintableTable = () => {
  if (!rows || rows.length === 0 || !columns || columns.length === 0) {
    return '<p>No attendance data available.</p>';
  }

  const headers = columns.map(col => `<th>${col.headerName}</th>`).join('');

  const body = rows.map(row => {
    const cells = columns.map(col => `<td>${row[col.field] ?? ''}</td>`).join('');
    return `<tr>${cells}</tr>`;
  }).join('');

  return `
    <h2 style="text-align:center;">Biometric Attendance Details</h2>
    <table>
      <thead><tr>${headers}</tr></thead>
      <tbody>${body}</tbody>
    </table>
  `;
};

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box p={3}>
        {/* Slot Summary */}
        {loading ? (
          <Stack spacing={2}>
            <Skeleton variant="text" width={300} height={40} />
            <Skeleton variant="rectangular" height={120} />
          </Stack>
        ) : data ? (
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" align="center" gutterBottom>
              Attendance of Interaction Slot from the last Ph.D Evaluation
            </Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="body1">Total Lectures: <strong>{data.totalLecture}</strong></Typography>
            <Typography variant="body1">Total P: <strong>{data.totalP}</strong></Typography>
            <Typography variant="body1">Attendance Percentage: <strong>{data.atT_Percentage}%</strong></Typography>
            <Typography variant="body1">Last Exam Type: <strong>{data.last_Exam_Type}</strong></Typography>
            <Typography variant="body1">Last Exam Held Date: <strong>{new Date(data.last_Exam_Held_Date).toLocaleDateString()}</strong></Typography>
          </Paper>
        ) : (
          <Typography variant="body1" align="center" color="textSecondary">
            No data available
          </Typography>
        )}

        {/* Current Term Attendance Link */}
        <Box mt={4}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" align="center" gutterBottom>
              Attendance Of Interaction Slot for the Current Term
            </Typography>
            <Box textAlign="center" mt={2}>
              <Link href="/Reports/rptCourseWiseStudentAttendance.aspx" target="_blank" fontSize={16}>
                Click Here To View Current Term Attendance
              </Link>
            </Box>
          </Paper>
        </Box>

        {/* Attendance Summary Table with Skeleton */}
        <Box p={3}>
          <Typography variant="h6" gutterBottom>
            Attendance Summary
          </Typography>
         
          <TableContainer component={Paper}>
             <Box display="flex" justifyContent="flex-end" mb={1}>
            <Printphdattendancedata designedTable={generatePrintableTable()} />
          </Box>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Year</strong></TableCell>
                  <TableCell><strong>Month</strong></TableCell>
                  <TableCell><strong>Attendance Present Count</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  [...Array(5)].map((_, index) => (
                    <TableRow key={index}>
                      <TableCell><Skeleton /></TableCell>
                      <TableCell><Skeleton /></TableCell>
                      <TableCell><Skeleton /></TableCell>
                    </TableRow>
                  ))
                ) : acount.length > 0 ? (
                  acount.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.year}</TableCell>
                      <TableCell>{item.month}</TableCell>
                      <TableCell>{item.attendance_Present_Count}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center">No records available.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[5, 10, 20]}
              component="div"
              count={acount.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </TableContainer>
        </Box>

        {/* Date Filters and Show Button */}
        <Box mt={4}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" align="center" gutterBottom>
              Biometric Attendance
            </Typography>
            <Grid container spacing={2} justifyContent="center" mt={1}>
              <Grid size={{ xs: 12, md: 4 }}>
                <DatePicker
                  label="From Date (dd/MMM/yyyy)"
                  value={fromDate}
                  onChange={(newValue) => {
                    setFromDate(newValue);
                    setErrors((prev) => ({ ...prev, fromDate: false }));
                  }}
                  format="dd/MMM/yyyy"
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      error: errors.fromDate,
                      helperText: errors.fromDate ? 'From Date is required' : '',
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <DatePicker
                  label="To Date (dd/MMM/yyyy)"
                  value={toDate}
                  onChange={(newValue) => {
                    setToDate(newValue);
                    setErrors((prev) => ({ ...prev, toDate: false }));
                  }}
                  format="dd/MMM/yyyy"
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      error: errors.toDate,
                      helperText: errors.toDate ? 'To Date is required' : '',
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }} textAlign="center">
                <Button variant="contained" size="large" onClick={handleShowClick}>
                  Show
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Box>

        {/* DataGrid with Skeleton */}
        <Box mt={4}>
          {loading && !showData ? (
            <Skeleton variant="rectangular" height={400} />
          ) : showData && (
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" align="center" gutterBottom>
                Attendance Details
              </Typography>
             <Box display="flex" justifyContent="flex-end" mb={1}>
                 <Printphdattendancedata designedTable={generateDataGridPrintableTable()} />
              
              </Box>
              <DataGrid
                autoHeight
                rows={rows}
                columns={columns}
                pageSizeOptions={[5, 10, 20]}
                initialState={{
                  pagination: { paginationModel: { pageSize: 5, page: 0 } },
                }}
                getRowId={(row) => row.id}
                localeText={{ noRowsLabel: 'No records available' }}
              />
            </Paper>
          )}
        </Box>
      </Box>
    </LocalizationProvider>
  );
}
