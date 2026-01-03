import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Grid,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  IconButton,
  Alert,
  CircularProgress
} from "@mui/material"; 
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import GetAppIcon from "@mui/icons-material/GetApp";
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { 
  GetHostelStudentLeaveDetailsAction,
  GetLibraryInOutLogsAction, 
  GetRFIDLogsAction, 
  GetViewHostelInOutLogsAction 
} from "@/app/actions/HostelRfidLogs/GetHostelStudentLeaveDetailsAction";
//import * as XLSX from "xlsx";

const StudentRfidLogsView = () => {
  const { data: session } = useSession();
  // Form fields and state
  const [reportType, setReportType] = useState<string>("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [validationError, setValidationError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [gridData, setGridData] = useState<any[]>([]);
  const [columns, setColumns] = useState<GridColDef[]>([]);

  // Generate columns dynamically when gridData changes
  useEffect(() => {
    if (gridData.length > 0) {
      const dynamicColumns: GridColDef[] = Object.keys(gridData[0])
        .filter((key) => key !== "id")
        .map((key) => ({
          field: key,
          headerName: key.charAt(0).toUpperCase() + key.slice(1),
          width: 150
        }));
      setColumns(dynamicColumns);
    }
  }, [gridData]);

  // Handle data fetching based on report type
  const handleShow = () => {
    setLoading(true);
    // Basic validation
    if (!reportType) {
      setValidationError("Please select report type");
      setLoading(false);
      return;
    }
    if (!startDate) {
      setValidationError("Please select start date");
      setLoading(false);
      return;
    }
    if (!endDate) {
      setValidationError("Please select end date");
      setLoading(false);
      return;
    }
    setValidationError("");

    const formfields = { 
      fromdate: startDate,
      todate: endDate
   
    };

    // Call appropriate API based on reportType
    if (reportType === "Hostel Leave") {
      GetHostelStudentLeaveDetailsAction(formfields)
        .then((response) => {
          if (response?.status === "success" && response.ApiData) {
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const mappedData = parsedData.map((item: any, index: number) => ({
              id: item.leaveId ? `${item.leaveId}-${index}` : index.toString(),
              ...item
            }));
            setGridData(mappedData);
          } else {
            setGridData([]);
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
          setGridData([]);
          setLoading(false);
        });
    } else if (reportType === "RFID Log") {
      GetRFIDLogsAction(formfields)
        .then((response) => {
          if (response?.status === "success" && response.ApiData) {
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const mappedData = parsedData.map((item: any, index: number) => ({
              id: item.cardNo ? `${item.cardNo}-${index}` : index.toString(),
              ...item
            }));
            setGridData(mappedData);
          } else {
            setGridData([]);
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
          setGridData([]);
          setLoading(false);
        });
    } else if (reportType === "Library Log") {
      GetLibraryInOutLogsAction(formfields)
        .then((response) => {
          if (response?.status === "success" && response.ApiData) {
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const mappedData = parsedData.map((item: any, index: number) => ({
              id: item.cardNo ? `${item.cardNo}-${index}` : index.toString(),
              ...item
            }));
            setGridData(mappedData);
          } else {
            setGridData([]);
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
          setGridData([]);
          setLoading(false);
        });
    } else if (reportType === "Hostel Log") {
      GetViewHostelInOutLogsAction(formfields)
        .then((response) => {
          if (response?.status === "success" && response.ApiData) {
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const mappedData = parsedData.map((item: any, index: number) => ({
              id: item.cardNo ? `${item.cardNo}-${index}` : index.toString(),
              ...item
            }));
            setGridData(mappedData);
          } else {
            setGridData([]);
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
          setGridData([]);
          setLoading(false);
        });
    }
  };

  const handleReset = () => {
    setReportType("");
    setStartDate(null);
    setEndDate(null);
    setValidationError("");
    setGridData([]);
    setColumns([]);
  };

  // Export gridData to Excel using SheetJS
  // const handleExportExcel = () => {
  //   if (gridData.length === 0) {
  //     alert("No data available to export.");
  //     return;
  //   }
  //   const worksheet = XLSX.utils.json_to_sheet(gridData);
  //   const workbook = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
  //   XLSX.writeFile(workbook, "Report.xlsx");
  // };

  return (
    <Box>
      {/* Header */}
 

      <Paper sx={{ p: 3, boxShadow: 3 }}>
        <Grid container spacing={2} alignItems="center">
          {/* <Grid item xs={12} md={6}> */}
          <Grid size={{ xs: 12, md: 6 }}>
            <FormControl component="fieldset" fullWidth>
              <FormLabel component="legend" sx={{ fontWeight: "bold" }}>
                Select Report Type
              </FormLabel>
              <RadioGroup
                row
                name="reportType"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <FormControlLabel value="RFID Log" control={<Radio />} label="RFID" />
                <FormControlLabel value="Library Log" control={<Radio />} label="Library" />
                <FormControlLabel value="Hostel Log" control={<Radio />} label="Hostel" />
                <FormControlLabel value="Hostel Leave" control={<Radio />} label="Hostel Leave" />
              </RadioGroup>
            </FormControl>
          </Grid>
          {/* <Grid item xs={12} md={3}> */}
          <Grid size={{ xs: 12, md: 3 }}>
            <DatePicker
              label="Start Date"
              value={startDate}
              onChange={(newValue) => setStartDate(newValue)}
              slotProps={{ textField: { fullWidth: true } }}
            />
          </Grid>
     
          <Grid size={{ xs: 12, md: 3 }}>
            <DatePicker
              label="End Date"
              value={endDate}
              onChange={(newValue) => setEndDate(newValue)}
              slotProps={{ textField: { fullWidth: true } }}
            />
          </Grid>
          {validationError && (
            // <Grid item xs={12}>
            <Grid size={{ xs: 12}}>
              <Alert severity="error">{validationError}</Alert>
            </Grid>
          )}
          {/* <Grid item xs={12} sx={{ textAlign: "center", mt: 1 }}> */}
      
          <Grid size={{ xs: 12}} sx={{ textAlign: "center", mt: 1 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleShow}
              sx={{
                mr: 2,
                px: 2,
                py: 1,
                fontWeight: "bold",
                ":hover": { backgroundColor: "#1565c0" }
              }}
            >
              Show
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleReset}
              sx={{ px: 2, py: 1, fontWeight: "bold" }}
            >
              Reset
            </Button>
          </Grid>
        </Grid>

        <Box sx={{ mt: 3 }}>
          <Paper sx={{ p: 2, position: "relative", boxShadow: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
              <IconButton color="primary" title="Export to Excel" >
                <GetAppIcon />
              </IconButton>
              {/* <IconButton color="primary" title="Export to Word">
                <DescriptionIcon />
              </IconButton>
              <IconButton color="primary" title="Export to PDF">
                <PictureAsPdfIcon />
              </IconButton> */}
            </Box>
            {/* Loader Overlay */}
            {loading && (
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "rgba(255,255,255,0.7)",
                  zIndex: 1,
                  borderRadius: 1
                }}
              >
                <CircularProgress size={60} />
              </Box>
            )}
            <div style={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={gridData}
                columns={columns}
                initialState={{
                  pagination: {
                    paginationModel: { pageSize: 5, page: 0 }
                  }
                }}
                pageSizeOptions={[5]}
                disableRowSelectionOnClick
                loading={loading}
              />
            </div>
          </Paper>
        </Box>
      </Paper>
    </Box>
  );
};

const WrappedStudentRfidLogsView = () => (
  <LocalizationProvider dateAdapter={AdapterDateFns}>
    <StudentRfidLogsView />
  </LocalizationProvider>
);

export default WrappedStudentRfidLogsView;
