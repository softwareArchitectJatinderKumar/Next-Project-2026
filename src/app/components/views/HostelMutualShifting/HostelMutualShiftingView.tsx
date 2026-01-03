"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Tabs,
  Tab,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
  Stack,
  CircularProgress,
  AlertColor,
} from "@mui/material";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { GetHostelinfoAction } from "@/app/actions/Hostel/HostelMutualShiftingAction/GetHostelinfoAction";
import { useSession } from "next-auth/react";
import { GetGenerateOTPAction } from "@/app/actions/Hostel/HostelMutualShiftingAction/GetGenerateOTPAction";
import { GetCallapiActionAction } from "@/app/actions/Hostel/HostelMutualShiftingAction/GetCallapiAction";



export default function HostelMutualShiftingView() {
  const [tab, setTab] = useState(0);


  const [selfDetails, setSelfDetails] = useState<any>({});
  const { data: session } = useSession();
  const [shiftToVID, setShiftToVID] = useState("");
  const [otp, setOtp] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpVisible, setOtpVisible] = useState(false);
  const [otpValidated, setOtpValidated] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [remarksType, setRemarksType] = useState("");
  const [otherRemarks, setOtherRemarks] = useState("");
  const [mobile, setMobile] = useState("");
  const [agree, setAgree] = useState(false);
  const [confirmDisabled, setConfirmDisabled] = useState(true);
  const [isBlocked, setIsBlocked] = useState(true);
  const [partnersRows, setPartnersRows] = useState<any[]>([]);
  const [shiftRows, setShiftRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isVidDisabled, setIsVidDisabled] = useState(false);
  const [receivedRows, setReceivedRows] = useState<any[]>([]);


  const [snack, setSnack] = useState<{
    open: boolean;

    message: string;
    severity: AlertColor; 
  }>({
    open: false,
    message: "",
    severity: "info",
  });


  useEffect(() => {
    GetHostelInfo();
    GetReceivedDetails();
    if (isBlocked) {
      setConfirmDisabled(true);
    } else {
      const ok =
        otpValidated &&
        remarksType !== "" &&
        mobile.trim().length >= 10 &&
        agree;

      setConfirmDisabled(!ok);
    }
  }, [otpValidated, remarksType, mobile, agree, isBlocked]);


  async function handleGenerateOTP() {

    if (!shiftToVID || shiftToVID.trim().length === 0) {
      setSnack({ open: true, message: "Please enter the VID to generate OTP.", severity: "error" });
      return;
    }
    try {

      const payload = {
        routeKey: "hostel.GetGenerateOTP",
        method: "Post",
        body: {
          RegNoShift: shiftToVID,
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const response = await GetGenerateOTPAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue2[1]
        );
        const parsedData = JSON.parse(decryptedData);
        const generated = parsedData[0].msg
        setOtp(generated);
        setOtpVisible(true);
        setOtpValidated(false);
        setIsVidDisabled(true);
        // setSnack({ open: true, message: `OTP generated (for demo): ${generated}`, severity: "info" });

      }
    } catch (error) {
      console.error(error);
      setSnack({
        open: true,
        message: "Something went wrong while submitting!",
        severity: "error",
      });
    }



  }

  async function handleValidateOTP() {


    if (otpInput !== "") {


      try {

        const payload = {
          routeKey: "hostel.GetvalidateOPT",
          method: "Post",
          body: {
            OTP: otpInput,
          },
          IsFormData: false,
          IsQueryString: false,
        };

        const token = session?.user?.token;
        if (!token) throw new Error("Token missing");

        const splitValue = token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(payload);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await GetCallapiActionAction(Data);

        if (response?.status === "success" && response.ApiData) {
          const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue2[1]
          );
          const parsedData = JSON.parse(decryptedData);
          const generated = parsedData[0].msg




          if (
            generated &&
            generated.includes(
              "Invalid OTP"
            )
          ) {
            setSnack({ open: true, message: generated, severity: "error" });
            setOtpValidated(false);
          } else {
            setOtpValidated(true);
            GetPatnerDetails();
            GetshiftDetails();
            setSnack({ open: true, message: "OTP validated successfully.", severity: "success" });
          }




        }
      } catch (error) {
        console.error(error);
        setSnack({
          open: true,
          message: "Something went wrong while submitting!",
          severity: "error",
        });
      }


    } else {
      setOtpValidated(false);
      setSnack({ open: true, message: "Invalid OTP.", severity: "error" });
    }
  }

  async function handleConfirm() {

    try {

      const payload = {
        routeKey: "hostel.GetConfirmHostel",
        method: "Post",
        body: {
          RegNoShift: shiftToVID,
          Remarks: remarksType === "Other" ? otherRemarks : remarksType,
          MobileNo: mobile,
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const response = await GetCallapiActionAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue2[1]
        );
        const parsedData = JSON.parse(decryptedData);
        const msg = parsedData[0].msg
        setSnack({ open: true, message: msg, severity: "success" });
        // Reset form
        setShiftToVID("");
        setOtp("");
        setOtpInput("");
        setOtpVisible(false);
        setOtpValidated(false);
        setRemarks("");
        setRemarksType("");
        setOtherRemarks("");
        setMobile("");
        setAgree(false);

      }
    } catch (error) {
      console.error(error);
      setSnack({
        open: true,
        message: "Something went wrong while submitting!",
        severity: "error",
      });
    }

  }

  function isNumberKey(e: { keyCode: number; key: string; preventDefault: () => void; }) {
    const allowed = [8, 37, 39, 46]; // backspace, arrows, delete
    if (allowed.includes(e.keyCode)) return;
    if (e.key && /[0-9]/.test(e.key)) return;
    e.preventDefault();
  }


  // ✅ Handle field changes
  const handleChange = (id: number, field: string, value: string) => {
    setReceivedRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };


  const handleSendConfirmation = async (row: any) => {

    try { 


       if ( row.IsConfirm === "" && row.Remarks==="" && row.Mobile==="") {
      setSnack({
        open: true,
        message: "Please make sure all fields are selected before submission",
        severity: "warning",
      });
      return;
    }

      const payload = {
        routeKey: "hostel.GetUpdateConfirmHostel",
        method: "Post",
        body: {
          ID: row.id,
          IsConfirm: row.IsConfirm,
          Remarks: row.Remarks,
          MobileNo: row.Mobile,
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const response = await GetCallapiActionAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue2[1]
        );
        const parsedData = JSON.parse(decryptedData);
        const msg = parsedData[0].hostel
        setSnack({ open: true, message: msg, severity: "success" });

      }
    } catch (error) {
      console.error(error);
      setSnack({
        open: true,
        message: "Something went wrong while submitting!",
        severity: "error",
      });
    }


  };

  const GetHostelInfo = async () => {
    try {
      const payload = {
        routeKey: "hostel.GethostelForSwap",
        method: "Post",
        body: {
          Type: "Hostel",
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetHostelinfoAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);

        setSelfDetails(parsedData[0]);
        const Msg = parsedData?.[0]?.hostel;

        // 🚫 Check the restriction message
        if (Msg === "This Interface is available for only hostel residence") {
          setIsBlocked(true);
          setSnack({
            open: true,
            message: Msg,
            severity: "error",
          });
        } else {
          setIsBlocked(false);
        }
      }
    } catch (error) {
      console.error("Error fetching Student Info:", error);
    }
  };




  const GetPatnerDetails = async () => {
    try {
      setLoading(true);
      const payload = {
        routeKey: "hostel.GethostelForSwap",
        method: "Post",
        body: {
          Type: "Patners",
          RegNoShift: shiftToVID,
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetHostelinfoAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        setPartnersRows(parsedData);
      }
    } catch (error) {
      console.error("Error fetching Partner Details:", error);
    } finally {
      setLoading(false);
    }
  };



  const GetshiftDetails = async () => {
    try {
      setLoading(true);

      const payload = {
        routeKey: "hostel.GethostelForSwap",
        method: "Post",
        body: {
          Type: "Validate",
          RegNoShift: shiftToVID,
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetHostelinfoAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        setShiftRows(parsedData);



        const hostelMsg = parsedData?.[0]?.hostel;

        if (
          hostelMsg &&
          hostelMsg.includes(
            "This Registration No. Not opted same seater, you have try another registration No. with same seater"
          )
        ) {
          setConfirmDisabled(true); // Disable confirm button
          setIsBlocked(true);
        } else {
          setConfirmDisabled(false); // Enable confirm button
        }



      }
    } catch (error) {
      console.error("Error fetching Shift Details:", error);
    } finally {
      setLoading(false);
    }
  };

  const GetReceivedDetails = async () => {
    try {
      setLoading(true);
      const payload = {
        routeKey: "hostel.GethostelForSwapReceived",
        method: "Post",
        body: {
          Type: "Received"
        },
        IsFormData: false,
        IsQueryString: false,
      };

      const token = session?.user?.token;
      if (!token) throw new Error("Token missing");

      const splitValue = token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await GetHostelinfoAction(Data);

      if (response?.status === "success" && response.ApiData) {
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        setReceivedRows(parsedData);
      }
    } catch (error) {
      console.error("Error fetching Partner Details:", error);
    } finally {
      setLoading(false);
    }
  };

  // === UI ===
  if (isBlocked) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <Paper elevation={3} sx={{ p: 4, backgroundColor: "#fff0f0" }}>
          <Typography variant="h6" color="error">
            This Interface is available for only hostel residence
          </Typography>
          <Typography variant="body1" sx={{ mt: 1 }}>
            You are not authorized to access the Hostel Mutual Shifting interface.
          </Typography>
        </Paper>
      </Box>
    );
  }


  return (





    <Box >
      <Paper elevation={3} sx={{ p: 2 }}>
  

        <Tabs
          value={tab}
          onChange={(e, v) => setTab(v)}
          variant="fullWidth"
          sx={{
            '& .MuiButtonBase-root.MuiTab-root.Mui-selected': {
              borderRadius: '4px',
              color: 'white',
              backgroundColor: '#FA896B',
            }
          }}
        >
          <Tab label="Application" />
          <Tab label="Received" />
        </Tabs>

        {tab === 0 && (
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                    Self Hostel Details
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableBody>

                        <TableRow>
                          <TableCell>Hostel Name :</TableCell>
                          <TableCell>{selfDetails.hostel}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Seater Name :</TableCell>
                          <TableCell>{selfDetails.seater}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Room No :</TableCell>
                          <TableCell>{selfDetails.roomNo}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Hostel Fee Charges :</TableCell>
                          <TableCell sx={{ color: "error.main" }}>{selfDetails.hostelFeeBalance}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                    Detail of Shifting Student (Mutual Shifting)
                  </Typography>

                  <Stack spacing={1}>
                    <Typography variant="caption" color="error">
                      Note: Enter the VID of student with whom you want to shift the seat.
                    </Typography>
                    <TextField
                      label="VID"
                      value={shiftToVID}
                      onChange={e => setShiftToVID(e.target.value)}
                      inputProps={{ maxLength: 10 }}
                      size="small"
                      fullWidth
                      disabled={isVidDisabled}
                    />

                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button variant="outlined" onClick={handleGenerateOTP} >
                        Generate OTP
                      </Button>
                      {otpVisible && (
                        <>
                          <TextField
                            label="Enter OTP"
                            value={otpInput}
                            onChange={e => setOtpInput(e.target.value)}
                            size="small"
                            sx={{ width: 120 }}
                            inputProps={{ maxLength: 4 }}
                          />
                          <Button variant="contained" onClick={handleValidateOTP}>
                            Validate OTP
                          </Button>
                        </>
                      )}
                      <Button variant="text" onClick={() => {
                        setShiftToVID("");
                        setOtp(""); setOtpInput(""); setOtpVisible(false); setOtpValidated(false); setIsVidDisabled(false);
                      }}>
                        Reset
                      </Button>
                    </Box>

                    <Divider sx={{ my: 1 }} />



                    <div style={{ height: "100%", width: "100%" }}>
                      <TableContainer
                        component={Paper}
                        sx={{ mt: 2, borderRadius: 2, boxShadow: 2 }}
                      >
                        <Typography
                          variant="h6"
                          sx={{ p: 2, fontWeight: "bold", color: "primary.main" }}
                        >
                          Detail of Room mates
                        </Typography>

                        {loading ? (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: 150,
                            }}
                          >
                            <CircularProgress />
                          </div>
                        ) : partnersRows.length === 0 ? (
                          <Typography sx={{ textAlign: "center", p: 3 }}>
                            No partner records found.
                          </Typography>
                        ) : (
                          <Table>
                            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                              <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>VID</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Program</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>State Name</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {partnersRows.map((row, index) => (
                                <TableRow key={index}>
                                  <TableCell>{row.vid}</TableCell>
                                  <TableCell>{row.name}</TableCell>
                                  <TableCell>{row.program}</TableCell>
                                  <TableCell>{row.stateName}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        )}
                      </TableContainer>

                      <TableContainer
                        component={Paper}
                        sx={{ mt: 2, borderRadius: 2, boxShadow: 2 }}
                      >
                        <Typography
                          variant="h6"
                          sx={{ p: 2, fontWeight: "bold", color: "primary.main" }}
                        >
                          Shift Details
                        </Typography>

                        {loading ? (
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: 150,
                            }}
                          >
                            <CircularProgress />
                          </div>
                        ) : shiftRows.length === 0 ? (
                          <Typography sx={{ textAlign: "center", p: 3 }}>
                            No shift details found.
                          </Typography>
                        ) : (
                          <Table>
                            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                              <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Program</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Hostel</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Seater</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Room No</TableCell>
                                <TableCell sx={{ fontWeight: "bold" }}>Hostel Charges</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {shiftRows.map((row, index) => (
                                <TableRow key={index}>
                                  <TableCell>{row.name}</TableCell>
                                  <TableCell>{row.program}</TableCell>
                                  <TableCell>{row.hostel}</TableCell>
                                  <TableCell>{row.seater}</TableCell>
                                  <TableCell>{row.roomNo}</TableCell>
                                  <TableCell>{row.hostelCharges}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        )}
                      </TableContainer>
                    </div>


                    <FormControl fullWidth size="small">
                      <InputLabel id="remarks-label">Remarks</InputLabel>
                      <Select
                        labelId="remarks-label"
                        value={remarksType}
                        label="Remarks"
                        onChange={e => setRemarksType(e.target.value)}
                      >
                        <MenuItem value="">Select</MenuItem>
                        <MenuItem value="Adjustment Issue">Adjustment Issue</MenuItem>
                        <MenuItem value="Cousin/Known friend different hostel">Cousin/Known friend different hostel</MenuItem>
                        <MenuItem value="Distance from Academic Block">Distance from Academic Block</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                      </Select>
                      {remarksType === "" && <FormHelperText>Select Remarks</FormHelperText>}
                    </FormControl>

                    {remarksType === "Other" ? (
                      <TextField label="Other Remarks" value={otherRemarks} onChange={e => setOtherRemarks(e.target.value)} fullWidth size="small" multiline rows={3} />
                    ) : (
                      remarksType !== "" && <TextField label="Remarks (optional)" value={remarks} onChange={e => setRemarks(e.target.value)} fullWidth size="small" multiline rows={2} />
                    )}

                    <TextField
                      label="Self Mobile No"
                      value={mobile}
                      onChange={e => setMobile(e.target.value.replace(/[^0-9]/g, ''))}
                      inputProps={{ maxLength: 15 }}
                      size="small"
                      helperText="Enter mobile number (min 10 digits)"
                      onKeyDown={isNumberKey}
                      fullWidth
                    />

                    <Typography variant="body2" sx={{ fontWeight: 700, mt: 1 }}>Undertaking by the student</Typography>
                    <Typography variant="body2">I agree that once my request for mutual shifting is accepted then I would not be able to withdraw the request.</Typography>
                    <Typography variant="body2" color="error">Charges of Rs. 1000 /- will be applicable to each student for mutual shifting.</Typography>

                    <FormControlLabel control={<Checkbox checked={agree} onChange={e => setAgree(e.target.checked)} />} label="I agree for all of the above conditions." />

                    <Box sx={{ textAlign: 'center', mt: 1 }}>
                      <Button variant="contained" disabled={confirmDisabled} onClick={handleConfirm}>
                        Confirm
                      </Button>
                    </Box>

                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}

        {tab === 1 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Received Requests
            </Typography>

            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                <Table stickyHeader size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>VID</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Hostel</TableCell>
                      <TableCell>Seater</TableCell>
                      <TableCell>Room No.</TableCell>
                      <TableCell>Is Confirm</TableCell>
                      <TableCell>Remarks</TableCell>
                      <TableCell>Mobile</TableCell>
                      <TableCell>Action</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {receivedRows.length > 0 ? (
                      receivedRows.map((row) => (
                        <TableRow key={row.id}>
                          <TableCell>{row.regdNo}</TableCell>
                          <TableCell>{row.name}</TableCell>
                          <TableCell>{row.gender}</TableCell>
                          <TableCell>{row.hostel}</TableCell>
                          <TableCell>{row.seater}</TableCell>
                          <TableCell>{row.roomNumber}</TableCell>

                          {/* Is Confirm */}
                          <TableCell>
                            <FormControl size="small" sx={{ minWidth: 150 }}>
                              <InputLabel id={`select-label-${row.id}`}>Select</InputLabel>
                              <Select
                                labelId={`select-label-${row.id}`}
                                label="Select"
                                value={row.IsConfirm || ""}
                                onChange={(e) =>
                                  handleChange(row.id, "IsConfirm", e.target.value)
                                }
                              >
                                <MenuItem value="">
                                  <em>Select</em>
                                </MenuItem>
                                <MenuItem value="1">Agree</MenuItem>
                                <MenuItem value="0">Not Agree</MenuItem>
                              </Select>
                            </FormControl>
                          </TableCell>

                          {/* Remarks */}
                          <TableCell>
                            <TextField
                              size="small"
                              label="Remarks"
                              value={row.Remarks || ""}
                              onChange={(e) =>
                                handleChange(row.id, "Remarks", e.target.value)
                              }
                            />
                          </TableCell>

                          {/* Mobile */}
                          <TableCell>
                            <TextField
                              size="small"
                              label="Mobile"
                              value={row.Mobile || ""}
                              onChange={(e) =>
                                handleChange(row.id, "Mobile", e.target.value)
                              }
                            />
                          </TableCell>

                          {/* Action Button */}
                          <TableCell align="center">
                            <Button
                              variant="contained"
                              color="primary"
                              size="small"
                              onClick={() => handleSendConfirmation(row)}
                            >
                              Send Confirmation
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={11} align="center" sx={{ py: 3 }}>
                          No records found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>

        )}

      </Paper>

      <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack({ ...snack, open: false })} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
        <Alert severity={snack.severity} sx={{ width: '100%' }}>{snack.message}</Alert>
      </Snackbar>
    </Box>
  );
}
