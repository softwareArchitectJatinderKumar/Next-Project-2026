"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Tab,
  TextField,
  Typography,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  SelectChangeEvent,
  AlertColor,
  Alert,
  Theme,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { GetAppointmentReasonsAction } from "@/app/actions/AppointmentSystemAction/GetAppointmentReasonsAction";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { GetDeleteTurnStileAppointmentRecordAction, GetInsertTurnStileAppointmentAction } from "@/app/actions/AppointmentSystemAction/GetInsertTurnStileAppointmentAction";
import { CheckSlotAvailabilityAction, getGetAlreadyBookedAction } from "@/app/actions/AppointmentSystemAction/getGetAlreadyBookedAction";
import { GetHolidayDatesAction, GetUserPendingRequestAction, GetUserSolvedRequestAction } from "@/app/actions/AppointmentSystemAction/GetUserSolvedRequestAction";
import { TabContext, TabList, TabPanel } from '@mui/lab';
import theme from "@/utils/theme";
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import {
  Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Tooltip
} from '@mui/material';
import { el } from "date-fns/locale";




const AppointmentSystemView = () => {
  const { data: session } = useSession();
  const [reasonOptions, setReasonOptions] = useState([]);
  const [tabIndex, setTabIndex] = useState(0);
  const [endSlot, setEndSlot] = useState("");
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [approvereqs, setApprovereqs] = useState<any[]>([]);
  const [pendingreqs, setPendingreqs] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [unavailableSlots, setUnavailableSlots] = useState<string[]>([]);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertSeverity, setAlertSeverity] = useState<AlertColor | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);
  const [holidayDates, setHolidayDates] = useState<Date[]>([]);

  const fetchSlotAvailability = async (selectedSlot: string) => {

    const formattedDate = formik.values.selectedDate;
    const reason = formik.values.reason;

    if (!formattedDate || !reason) {
      setAlertMessage("Please select appointment date and reason before choosing a time slot.");
      setAlertSeverity("warning");
      formik.setFieldValue("timeSlot", "");
      return;
    }

    // Extract hour and minute from selectedSlot
    const [hour, minute] = selectedSlot.split(":").map(Number);

    // Construct full DateTime from selected date and time
    const appointmentDateTime = new Date(formattedDate);
    appointmentDateTime.setHours(hour);
    appointmentDateTime.setMinutes(minute);
    appointmentDateTime.setSeconds(0);
    appointmentDateTime.setMilliseconds(0);

    // Calculate end time (5 minutes later)
    const endDate = new Date(appointmentDateTime);
    endDate.setMinutes(endDate.getMinutes() + 5);
    const endTime = endDate.toTimeString().slice(0, 5);

    // Format time range as a string
    const timeRange = `${selectedSlot}-${endTime}`;

    // Prepare form data
    const formfields = {
      ApDate: appointmentDateTime.toISOString(), // send as DateTime in ISO 8601 format
      timeSlot: timeRange,
      Reason: reason,
    };


    try {
      const response = await CheckSlotAvailabilityAction(formfields);
      if (response?.status === "success" && response.ApiData) {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);

        const hasUnavailable = parsedData.some((s: any) => s.result === "1");

        if (hasUnavailable) {
          setAlertMessage("This time slot is not available. Please select another.");
          setAlertSeverity("error");
          formik.setFieldValue("timeSlot", "");
        } else {
          setAlertMessage("Time slot is available.");
          setAlertSeverity("success");

        }
      }
    } catch (error) {
      console.error("Error checking time slot availability", error);
      setAlertMessage("Failed to check time slot availability.");
      setAlertSeverity("error");
    }
  };



  useEffect(() => { 

    if (session?.user.token) {
      GetAppointmentReasons();
      setTimeSlots(generateTimeSlots());
      GetUserPendingRequest();
      GetUserSolvedRequest();
      GetHolidayDates();
    }

  }, [session]);
  const GetUserSolvedRequest = async () => {
    try {

      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      else {
        const response = await GetUserSolvedRequestAction();
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
          setApprovereqs(parsedData);
        } else {
          setApprovereqs([]);
        }
      }
    } catch (error) {
      console.error("Error fetching appointment reasons:", error);
      setApprovereqs([]);
    }
  };




  const GetHolidayDates = async () => {
    try {
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      else {


        const response = await GetHolidayDatesAction();
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);

          // Convert API dates to JS Date objects (assuming 'holiday_date' is a string)
          const dates = parsedData.map((item: any) => new Date(item.holiday_date));
          setHolidayDates(dates);
        }
      }
    } catch (error) {
      console.error("Error fetching holiday dates:", error);
      setHolidayDates([]);
    }
  };



  const GetUserPendingRequest = async () => {
    try {

      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      else {
        const response = await GetUserPendingRequestAction();
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
          setPendingreqs(parsedData);
        } else {
          setPendingreqs([]);
        }
      }
    } catch (error) {
      console.error("Error fetching appointment reasons:", error);
      setPendingreqs([]);
    }
  };

  const GetAppointmentReasons = async () => {

    try {

      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      else {


        const response = await GetAppointmentReasonsAction();
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);
          setReasonOptions(parsedData);
        } else {
          setReasonOptions([]);
        }
      }
    } catch (error) {
      console.error("Error fetching appointment reasons:", error);
      setReasonOptions([]);
    }
  };

  // const generateTimeSlots = () => {
  //   const slots = [];
  //   const start = new Date();
  //   start.setHours(10, 0, 0, 0); // 10:00 AM
  //   const end = new Date();
  //   end.setHours(16, 30, 0, 0); // 4:30 PM

  //   while (start < end) {
  //     const time = start.toTimeString().slice(0, 5); // "HH:MM"
  //     slots.push(time);
  //     start.setMinutes(start.getMinutes() + 5); // 5-minute increment
  //   }

  //   return slots;
  // };

  const generateTimeSlots = () => {
    const slots = [];
    const start = new Date();
    start.setHours(10, 0, 0, 0); // 10:00 AM
    const end = new Date();
    end.setHours(16, 30, 0, 0); // 4:30 PM

    while (start < end) {
      const hours = start.getHours();
      const minutes = start.getMinutes();

      // Skip 2:00 PM to 3:00 PM (14:00–15:00)
      if (hours >= 14 && hours < 15) {
        start.setMinutes(start.getMinutes() + 5);
        continue;
      }

      const time = start.toTimeString().slice(0, 5); // "HH:MM"
      slots.push(time);

      start.setMinutes(start.getMinutes() + 5); // 5-minute increment
    }

    return slots;
  };

  const formik = useFormik({
    initialValues: {
      selectedDate: null,
      reason: "",
      timeSlot: "",
    },
    validationSchema: Yup.object({
      selectedDate: Yup.date().required("Date is required"),
      reason: Yup.string().required("Reason is required"),
      timeSlot: Yup.string().required("Time Slot is required"),
    }),
    onSubmit: async (values) => {
      debugger;
      const [hour, minute] = values.timeSlot.split(":").map(Number);
      const endDate = new Date();
      endDate.setHours(hour);
      endDate.setMinutes(minute + 5);
      const endTime = endDate.toTimeString().slice(0, 5); // e.g., "15:20"
      const timeRange = `${values.timeSlot}-${endTime}`; // e.g., "15:15-15:20"

      const formfields = {
        ApDate: values.selectedDate,
        Reason: values.reason,
        timeSlot: timeRange, // single string
      };

      try {
        //setLoading(true);
        setError(null);

        const response = await GetInsertTurnStileAppointmentAction(formfields);

        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          GetUserPendingRequest();
          setAlertMessage("Appointment has been added. Please wait for approval.");
          setAlertSeverity("success");
        } else {
          setError(response?.message || "Failed to fetch data.");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        //setLoading(false);
        //isDataFetched.current = true;
      }

    },
  });

  const handleReset = () => {
    formik.resetForm();
    setEndSlot("");
  };


  const handleStartTimeChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    formik.setFieldValue("timeSlot", value);

    const [hour, minute] = value.split(":").map(Number);
    const startDate = new Date();
    startDate.setHours(hour, minute + 5, 0, 0);
    const end = startDate.toTimeString().slice(0, 5);
    setEndSlot(end);
    const selectedSlot = event.target.value;
    fetchSlotAvailability(selectedSlot); // Triggers availability check
  };



  const fetchBookedSlots = async (date: Date) => {


    try {

      const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

      const formfields = {
        ApDate: formattedDate
      }

      const response = await getGetAlreadyBookedAction(formfields);
      if (response?.status === "success" && response.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setResults(parsedData);

      } else {
        setError(response?.message || "Failed to fetch data.");
      }

      // Handle the data (e.g., update state)
    } catch (error) {
      console.error("Failed to fetch booked slots:", error);
      setResults([]); // Clear on error
    }
  };


  const handleOpenConfirm = (id: number) => {
    setSelectedDeleteId(id);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedDeleteId !== null) {
      await handleDelete(selectedDeleteId);
      setConfirmOpen(false);
      setSelectedDeleteId(null);
    }
  };

  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedDeleteId(null);
  };



  const handleDelete = async (id?: number) => {
    if (!id) return;

    const formfields = {
      ID: id,
    };

    try {
      const response = await GetDeleteTurnStileAppointmentRecordAction(formfields);
      if (response?.status === "success" && response.ApiData) {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setResults(parsedData);
        GetUserPendingRequest();
        setAlertMessage("Appointment deleted successfully.");
        setAlertSeverity("success");
      }
    } catch (error) {
      console.error("Error deleting appointment:", error);
    }
  };


  const isPastTimeSlot = (slot: string) => {

    const selectedDate = formik.values.selectedDate;
    if (!selectedDate) return false;

    const slotDateTime = new Date(selectedDate);
    const [hour, minute] = slot.split(":");
    slotDateTime.setHours(Number(hour), Number(minute), 0, 0);

    const now = new Date();
    return slotDateTime < now;
  };


  return (
    <Box>
      <Box sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme: Theme) => Number(theme.shape.borderRadius) / 18,

        p: "30px 25px 20px",
        marginBottom: "30px",
        position: "relative",
        overflow: "hidden",
      }}>
        {alertMessage && (
          <Alert
            severity={alertSeverity ?? "info"}
            onClose={() => setAlertMessage(null)}
            sx={{ mb: 2 }}
          >
            {alertMessage}
          </Alert>
        )}

        <Typography variant="h5" gutterBottom>
          Doc Verification / Accommodation / ID Card / Turnstiles / RFID
        </Typography>

        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} sx={{ mt: 5 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              {/* <LocalizationProvider dateAdapter={AdapterDateFns}>
  <DatePicker
    label="Select Appointment Date"
    value={formik.values.selectedDate}
    onChange={(value) => {
      formik.setFieldValue("selectedDate", value);

      if (value) {
        const jsDate = value instanceof Date ? value : value?.toDate?.();
        if (jsDate) {
          fetchBookedSlots(jsDate);
        }
      }
    }}
    minDate={new Date()}
    shouldDisableDate={(date) => {
      const jsDate = date instanceof Date ? date : date.toDate();

      // Disable Sundays
      if (jsDate.getDay() === 0) return true;

      // Disable holidays (compare date strings to avoid time issues)
      return holidayDates.some(
        (holiday) => holiday.toDateString() === jsDate.toDateString()
      );
    }}
    slotProps={{
      textField: {
        fullWidth: true,
        error: Boolean(
          formik.touched.selectedDate && formik.errors.selectedDate
        ),
        helperText:
          formik.touched.selectedDate && formik.errors.selectedDate,
      },
    }}
  />
</LocalizationProvider> */}
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Select Appointment Date"
                  value={formik.values.selectedDate}
                  onChange={(value: Date | null) => {
                    formik.setFieldValue("selectedDate", value);

                    if (value) {
                      fetchBookedSlots(value); // value is already a Date object
                    }
                  }}
                  minDate={new Date()}
                  shouldDisableDate={(date: Date) => {
                    // Disable Sundays
                    if (date.getDay() === 0) return true;

                    // Disable holidays (compare date strings to avoid time issues)
                    return holidayDates.some(
                      (holiday) => holiday.toDateString() === date.toDateString()
                    );
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      error: Boolean(
                        formik.touched.selectedDate && formik.errors.selectedDate
                      ),
                      helperText:
                        formik.touched.selectedDate && formik.errors.selectedDate,
                    },
                  }}
                />
              </LocalizationProvider>



            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormControl
                fullWidth
                error={Boolean(formik.touched.reason && formik.errors.reason)}
              >
                <InputLabel id="reason-label">Reason</InputLabel>
                <Select
                  labelId="reason-label"
                  id="reason"
                  name="reason"
                  label="reason"
                  value={formik.values.reason || ""}
                  onChange={(e) => formik.setFieldValue("reason", e.target.value)}
                  onBlur={formik.handleBlur}
                >
                  <MenuItem value="">-- Select Reason --</MenuItem>
                  {reasonOptions.map((item: any) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.reasonCategory}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>


            </Grid>


            <Grid size={{ xs: 12, md: 2 }}>
              <FormControl fullWidth error={Boolean(formik.touched.timeSlot && formik.errors.timeSlot)}>
                <InputLabel id="start-time-label">Start Time</InputLabel>
                <Select
                  labelId="start-time-label"
                  id="timeSlot"
                  name="timeSlot"
                  label="Start Time"
                  value={formik.values.timeSlot}
                  onChange={handleStartTimeChange}
                  onBlur={formik.handleBlur}
                >
                  <MenuItem value="">-- Select Time Slot --</MenuItem>
                  {timeSlots.map((slot) => {
                    const isUnavailable = unavailableSlots.includes(slot);
                    const isPast = isPastTimeSlot(slot);
                    return (
                      <MenuItem key={slot} value={slot} disabled={isUnavailable || isPast}>
                        {slot}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>


            </Grid>

            <Grid size={{ xs: 12, md: 2 }}>
              <TextField
                fullWidth
                label="End Time"
                value={endSlot}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 8 }} display="flex" alignItems="center" gap={2}>
              <Button variant="contained" type="submit">
                Submit
              </Button>
              <Button variant="outlined" onClick={handleReset}>
                Reset
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
      {/* Booked Slots Section */}
      {results.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1">Already Booked Slot</Typography>
          <TableContainer component={Paper} sx={{ mt: 1 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Time</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Reason</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {results.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.timing}</TableCell>
                    <TableCell>{item.status}</TableCell>
                    <TableCell>{item.reasonCategory}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Button onClick={() => setResults([])} sx={{ mt: 2 }} variant="outlined" color="secondary">
            Clear Results
          </Button>
        </Box>
      )}

      <TabContext value={String(tabIndex)}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mt: 4 }}>
          <TabList onChange={(e, newValue) => setTabIndex(Number(newValue))}
            aria-label="Upcoming schedules tabs"
            variant="fullWidth" sx={{
              "& .MuiTab-root.Mui-selected": {
                background: theme.palette.primary.main,
                color: "white",
                borderRadius: "8px",
              },
              "& .MuiTabs-indicator": {
                display: "none",
              },
            }}>
            <Tab label="Pending" value="0" />
            <Tab label="Approved" value="1" />
          </TabList>
        </Box>

        {/* Pending Tab */}
        <TabPanel value="0">
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Appointment Date</TableCell>
                  <TableCell>Period</TableCell>
                  <TableCell>Reason</TableCell>
                  <TableCell>Remarks Date</TableCell>
                  <TableCell>Authority Remarks</TableCell>
                  <TableCell>Approved</TableCell>
                  <TableCell>IsSolved</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pendingreqs.length > 0 ? (
                  pendingreqs.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.appointmentDate}</TableCell>
                      <TableCell>{item.period}</TableCell>
                      <TableCell>{item.reason}</TableCell>
                      <TableCell>{item.authorityRemarksDate}</TableCell>
                      <TableCell>{item.auhtorityRemarks || "—"}</TableCell>
                      <TableCell>
                        <Checkbox checked={item.IsMeetingApproved ?? false} disabled />
                      </TableCell>
                      <TableCell>
                        <Checkbox checked={item.IsSolved ?? false} disabled />
                      </TableCell>
                      <TableCell>
                        <Tooltip title="Delete Appointment">
                          <IconButton color="error" onClick={() => handleOpenConfirm(item.id)}>
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>


                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} align="center">No pending requests</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>

        {/* Approved Tab */}
        <TabPanel value="1">
          <TableContainer component={Paper} sx={{ mt: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Appointment Date</TableCell>
                  <TableCell>Period</TableCell>
                  <TableCell>Reason</TableCell>
                  <TableCell>Approved</TableCell>
                  <TableCell>Solved Remarks</TableCell>
                  <TableCell>Remarks Date</TableCell>
                  <TableCell>IsSolved</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {approvereqs.length > 0 ? (
                  approvereqs.map((row: any) => (
                    <TableRow key={row.id}>
                      <TableCell>{row.appointmentDate}</TableCell>
                      <TableCell>{row.period}</TableCell>
                      <TableCell>{row.reason}</TableCell>
                      <TableCell><Checkbox checked={row.isMeetingApproved} /></TableCell>
                      <TableCell>{row.solvedRemarks}</TableCell>
                      <TableCell>{row.authorityRemarksDate}</TableCell>
                      <TableCell><Checkbox checked={row.isSolved} /></TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7}>No approved appointments found.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </TabPanel>
      </TabContext>

      <Dialog
        open={confirmOpen}
        onClose={handleCancelDelete}
      >
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this appointment? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelDelete}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default AppointmentSystemView;
