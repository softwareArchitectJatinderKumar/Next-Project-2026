"use client";

import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import { Box, Stepper, Step, StepLabel, Button, Typography, FormControlLabel, Alert, MenuItem, Stack, Autocomplete, TextField, TableContainer, Table, TableHead, TableRow, TableCell, Paper, TableBody, Checkbox, Snackbar, FormLabel, CardContent, Card, Grid, Dialog, DialogTitle, DialogContent, useTheme, alpha } from "@mui/material";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import CustomCheckbox from "@/app/components/forms/theme-elements/CustomCheckbox";
import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
import ParentCard from "@/app/components/shared/ParentCard";
import CustomSelect from "../../forms/theme-elements/CustomSelect";
import { debounce } from 'lodash';
import { GetDSAOrgMemberList, getFacilitatorUID, getRegisteredOrgList, getStudentCategories, getStudentInfoAction, postDSAStudent } from "@/app/actions/studentorganizationAction/StudentOrgAction";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { parse } from "path";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
const steps = ["Basic Detail", "OBP Members", "Finish"];

interface Category {
  serialNumber: string;
  categories: string;
  icon: string;
}
interface FacilitatorInterface {
  employeeCode: string;
  employeeName: string;
  department: string;
}
interface Member {
  SNo: number;
  RegNo: number;
  Name: string;
  StudentMobile: string;
  StudentEmail: string;
  Cgpa: string;
  Remarks: string;
}

const validationSchema = Yup.object({
  StuOrgName: Yup.string().required("Student Organization Name is required"),
  PurposeStuOrg: Yup.string().required("Purpose is required"),
  AnticiStuOrg: Yup.string().required("Anticipated Activities are required"),
  category: Yup.string().notOneOf(["0"], "Please select a category"),
  FacilitatoruidStuOrg: Yup.string().required("Facilitator UId is required"),
});

type Student = {
  RegNo: number;
};

interface RegisteredOrgList {
  organizationName: string;
  category: string;
  purposeOfOrganization: string;
  organizationActivity: string;
  entryDate: string;

}
const StudentOrgRegForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [skipped, setSkipped] = useState(new Set<number>());
  const [students, setStudents] = useState<Student[]>([]);
  const [category, setCategory] = useState<string>("0");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [file, setFile] = useState<File | null>(null); // Ensures controlled input
  const [fileKey, setFileKey] = useState(Date.now()); // Unique key to reset input
  const [inputValue, setInputValue] = useState('');
  const [autocompleteSuggestions, setAutocompleteSuggestions] = useState<FacilitatorInterface[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedValue, setSelectedValue] = useState<FacilitatorInterface | null>(null); // Store the selected option
  const [studentinfo, setStudentinfo] = useState("");
  const { data: session } = useSession();
  const [selectedFacilitator, setSelectedFacilitator] = useState<FacilitatorInterface | null>(null);
  const [Categories, setCategories] = useState<Category[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fetchedmemberlist, setfetchedmemberlist] = useState<Member[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [recordsaved, setRecordsaved] = useState<boolean>(false);
  const [isEligible, setIsEligible] = useState(true);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [RegisteredOrgReport, setRegisteredOrgReport] = useState<RegisteredOrgList[]>([]);
  const selectableRows = fetchedmemberlist.filter((row) => row.Remarks === "");
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const fetchSuggestions = debounce(async (query: string) => {
    if (query.trim() === '') {
      setAutocompleteSuggestions([]);
      return;
    }

    setLoading(true);
    try {


      const response = await getFacilitatorUID(query);

      if (response.status === "success") {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
        // console.log('Parsed Data is', JSON.stringify(parsedData));

        const filteredData = parsedData.filter((item: FacilitatorInterface) =>
          (item.employeeCode && item.employeeCode.toLowerCase().includes(query.toLowerCase())) ||
          (item.employeeName && item.employeeName.toLowerCase().includes(query.toLowerCase()))
        );

        setAutocompleteSuggestions(parsedData);

      }
      else {
        setAutocompleteSuggestions([]);
      }


    } catch (error) {
      console.error('Error fetching suggestions:', error);
    } finally {
      setLoading(false);
    }
  }, 300);
  const theme = useTheme();
  useEffect(() => {
    if (inputValue) {
      fetchSuggestions(inputValue);
    }
  }, [inputValue]);



  useEffect(() => {

    const getStudentInfo = async () => {
      debugger;
      if (!session?.user?.token) {
        //router.replace('https://ums.lpu.in/lpuums/');
        throw new Error("Token is undefined");
      }
      else {

        if (session?.user?.token) {
          const formfields = {
            "Type": "GetStudent",
          };

          const payload = {
            "routeKey": "academic.StudentInfo",
            "method": "Post",
            "body": formfields,
            "IsFormData": false,
            "IsQueryString": false
          }

          if (!session?.user?.token) {
            throw new Error("Token is undefined");
          }

          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson = JSON.stringify(payload);

          // Encrypt the data
          const { Data } = encryptData(credentialsJson, splitValue[1]);

          const response = await getStudentInfoAction(Data);
 
          if (response.status === "success") {
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(
              response.ApiData,
              splitValue[1]
            );
            const parsedData = JSON.parse(decryptedData);
            if (parsedData.length > 0) {
              if (parsedData[0].registerationNumber == 'You are not Eligible') {
                setIsEligible(false); // disable Next button
                //  setSnackbarOpen(true); // show snackbar
              }
            }
          }
          // console.log('Parsed Data is', JSON.stringify(parsedData));
        }
      }


    }

    const getCategories = async () => {
      if (session?.user?.token) {

        const formfields = {

        };

        const payload = {
          "routeKey": "academic.StuOrgCategories",
          "method": "Post",
          "body": formfields,
          "IsFormData": false,
          "IsQueryString": false
        }
        if (!session?.user?.token) {
          throw new Error("Token is undefined");
        }
        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(payload);

        // Encrypt the data
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getStudentCategories(Data);
        //console.log(response);
        if (response.status === "success") {
          const splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);

          setCategories(parsedData);

        }
        else {
          console.log('Error fetching ');
        }
      }

    }



    const fetchRegisteredOrgList = async () => {

      let payload = {}
      let databody = {};
      debugger;
      payload = {
        "routeKey": "academic.GetStuOrgRegList",
        "method": "Post",
        "body": databody,
        "IsFormData": false,
        "IsQueryString": false
      }
      if (!session?.user?.token) {

        throw new Error("Token is undefined");
      }
      let splitValue = session.user.token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(payload);
      debugger;
      // Encrypt the data
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      //   console.log(JSON.stringify(session));
      const response = await getRegisteredOrgList(Data);
      if (response.status === "success") {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);

        setRegisteredOrgReport(parsedData);
      }
    }

    if (session?.user?.token) {
      getStudentInfo();
     // console.log(isEligible);
      if (isEligible == true) {
        fetchRegisteredOrgList();
        getCategories();
      }

    }
  }, [session?.user?.token]);

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelected(selectableRows.map((row) => row.RegNo));
    } else {
      setSelected([]);
    }
  };
  const handleCheckboxChange = (regNo: number) => {

    setSelected(prev =>
      prev.includes(regNo) ? prev.filter(id => id !== regNo) : [...prev, regNo]
    );
  };


  const handleNext = (isValid: boolean, values: any) => {
    // if (!isValid || (activeStep === 1 && !fileUploaded)) return;   Need to uncomment
    let newSkipped = skipped;
    if (!isStepOptional(activeStep)) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      newSkipped.delete(activeStep);
    }
    setSkipped(newSkipped);

    if (selected.length > 0) {

      const selectedRegNos = selected.join(","); // "1234,2345"

      const finalValues = {
        ...values,
        category: String(values.category),
        Selected: selectedRegNos,
      };

      const payload = {
        "routeKey": "academic.DSAStudentOrgRegistration",
        "method": "Post",
        "body": finalValues,
        "IsFormData": false,
        "IsQueryString": false
      }
      //debugger;
      if (!recordsaved) {
        if (activeStep === steps.length - 1)  //20-09-2025
        {
          postDSAStudentReg(payload);
        }
      }
      /// console.log('data to be send', JSON.stringify(payload));
    }
  };

  const postDSAStudentReg = async (finaldata: any) => {
    //     console.log('fetchdata called');         
    if (!session?.user?.token) {
      throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(finaldata);

    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);


    const response = await postDSAStudent(Data);
    //    console.log('data fetched issss',JSON.stringify(response.ApiData));
    if (response.status === "success") {
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(
        response.ApiData,
        splitValue[1]
      );
      const parsedData = JSON.parse(decryptedData);
      setRecordsaved(true);

    }
    else {
      console.log('Error fetching ');
    }

  }


  const isStepOptional = (step: number) => step === 8;
  const isStepSkipped = (step: number) => skipped.has(step);

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    //debugger;
    const file = event.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setSelected([]);
      return;
    }

    setSelectedFile(file);
    const payload = {
      "routeKey": "academic.DSAOrgMemberList",
      "method": "Post",
      "body": {
        "Input": "File"
      },
      "IsFormData": true,
      "IsQueryString": false
    }

    //console.log(session?.user?.token);
    if (!session?.user?.token) {
      throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(payload);


    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("data", Data);

    //debugger;
    const response = await GetDSAOrgMemberList(formData);
    //console.log(response);
    if (response.status === "success") {
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(
        response.ApiData,
        splitValue[1]
      );
      const parsedData = JSON.parse(decryptedData);
      //  console.log('Excel Parsed Data is', JSON.stringify(parsedData));
      setfetchedmemberlist(parsedData.item1);
      setSelectedFile(null);

      // Reset the actual file input element
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setSelected([]);
    }

  };

  const handleClearFile = () => {
    setSelectedFile(null);

    // Reset the actual file input element
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleReset = () => {
    setActiveStep(0)
  }

  const handleSteps = (
    step: number,
    values: any,
    handleChange: any,
    handleBlur: any,
    errors: any,
    setFieldTouched: any,
    setFieldValue: any
  ) => {
    switch (step) {

      case 0:
        //    console.log('step is',step);
        return (
          <Box>
            <CustomFormLabel htmlFor="StuOrgName">Student Organization Name</CustomFormLabel>
            <CustomTextField
              name="StuOrgName"
              variant="outlined"
              fullWidth
              value={values.StuOrgName}
              onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                handleChange(e);
                setFieldTouched("StuOrgName", true);
              }}
              onBlur={handleBlur}
              error={Boolean(errors.StuOrgName)}
              helperText={errors.StuOrgName}
            />

            <CustomFormLabel htmlFor="PurposeStuOrg">Purpose</CustomFormLabel>
            <CustomTextField
              name="PurposeStuOrg"
              variant="outlined"
              fullWidth
              value={values.PurposeStuOrg}
              onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                handleChange(e);
                setFieldTouched("PurposeStuOrg", true);
              }}
              onBlur={handleBlur}
              error={Boolean(errors.PurposeStuOrg)}
              helperText={errors.PurposeStuOrg}
            />

            <CustomFormLabel htmlFor="AnticiStuOrg">Anticipated Activities</CustomFormLabel>
            <CustomTextField
              name="AnticiStuOrg"
              variant="outlined"
              fullWidth
              value={values.AnticiStuOrg}
              onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                handleChange(e);
                setFieldTouched("AnticiStuOrg", true);
              }}
              onBlur={handleBlur}
              error={Boolean(errors.AnticiStuOrg)}
              helperText={errors.AnticiStuOrg}
            />

            <CustomFormLabel htmlFor="FacilitatoruidStuOrg">Student Organization Facilitator UID</CustomFormLabel>
            <Autocomplete
              value={selectedFacilitator}
              onChange={(event, newValue) => {
                // console.log("Selected value:", newValue);

                // Update both Formik (as a string) and local state (as an object)
                setFieldValue(
                  "FacilitatoruidStuOrg",
                  newValue
                    ? `${newValue.employeeCode} - ${newValue.employeeName} - ${newValue.department}`
                    : ""
                );
                setSelectedFacilitator(newValue);
                setFieldTouched("FacilitatoruidStuOrg", true);
              }}
              inputValue={inputValue}
              onInputChange={(event, newInputValue) => {
                setInputValue(newInputValue);
              }}
              options={autocompleteSuggestions}
              getOptionLabel={(option) =>
                `${option.employeeCode} - ${option.employeeName} - ${option.department}`
              }
              loading={loading}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Search Facilitator"
                  variant="outlined"
                  fullWidth
                  value={values.FacilitatoruidStuOrg} // Ensures value is always shown in Formik
                  onChange={(e) => setFieldValue("FacilitatoruidStuOrg", e.target.value)}
                  error={Boolean(errors.FacilitatoruidStuOrg)}
                  helperText={errors.FacilitatoruidStuOrg}
                />
              )}
            />
            <CustomFormLabel htmlFor="category">Category</CustomFormLabel>
            <CustomSelect MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 250, // Adjust this value as needed
                },
              },
            }}
              name="category"
              value={values.category}
              fullWidth
              onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                handleChange(e);
                setFieldTouched("category", true);
              }}
              onBlur={handleBlur}
              error={Boolean(errors.category)}
            >
              {Categories.map((option, index) => (

                <MenuItem key={index} value={option.serialNumber} sx={{ py: 1, px: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center">

                    <Typography variant="body2"> {option.categories}</Typography>
                  </Stack>
                </MenuItem>
              ))}
            </CustomSelect>
          </Box>
        );

      case 1:
        //    console.log('steps are',step);
        return (
          <Box>
            {/* <CustomFormLabel htmlFor="uploadFile">Upload OB Members List</CustomFormLabel>

            <CustomTextField
              type="file"
              key={fileKey}
              accept=".csv"
              autoFocus
              id="upload-text"
              fullWidth
              size="small"
              variant="outlined"
              onChange={handleFileUpload}
              inputProps={{
                style: { padding: "8px" } // makes file input look nicer
              }}
            /> */}
            <Card
              variant="outlined"
              sx={{
                width: "100%",          // full width of parent
                maxWidth: { xs: "100%", sm: 500, md: 600 }, // optional breakpoints
                textAlign: "center",
                p: 3,
                borderRadius: 3,
                boxShadow: 3,
                m: "auto",              // center horizontally
              }}
            >
              <CardContent>
                <CloudUploadIcon sx={{ fontSize: 50, color: "primary.main", mb: 2 }} />

                <Typography variant="h6" gutterBottom>
                  Upload OB Members List
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Supports .xls, .xlsx, .csv
                </Typography>
                <Typography variant="body2" color="error" mb={2} sx={{ fontWeight: 600 }}>
                  * Excel file must contain one column named <strong>RegNo</strong>.
                </Typography>
                {selectedFile && (
                  <Box mt={2} display="flex" alignItems="center" justifyContent="space-between">
                    <Typography variant="body2" sx={{ fontWeight: 600, color: "green" }}>
                      Selected File: {selectedFile.name}
                    </Typography>

                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={handleClearFile}
                    >
                      Clear
                    </Button>
                  </Box>
                )}

                {/* Hidden input */}
                <input
                  accept=".xls, .xlsx, .csv"
                  id="upload-file"
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />

                {/* Button to trigger file input */}
                <label htmlFor="upload-file">
                  <Button
                    variant="contained"
                    component="span"
                    startIcon={<CloudUploadIcon />}
                    fullWidth
                  >
                    Choose File
                  </Button>
                </label>
              </CardContent>
            </Card>

            {/* <input type="file" accept=".csv" onChange={handleFileUpload} /> */}

            {/* {!fileUploaded && <Typography color="error">Please upload an Excel file before proceeding.</Typography>} */}
            {fetchedmemberlist.length > 0 && (
              <TableContainer component={Paper} sx={{
                mt: 2,
                maxHeight: 400, // Fixed height for scroll
                overflow: "auto"
              }}>
                <Table stickyHeader>
                  {/* <TableHead>
                    <TableRow>
                      <TableCell>Select</TableCell>
                      {Object.keys(fetchedmemberlist[0]).map((key) => (
                        <TableCell key={key}>{key}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead> */}

                  <TableHead>
                    <TableRow>
                      {/* <TableCell>Select</TableCell> */}
                      <TableCell>
                        {/* ✅ Select All Checkbox */}
                        <Checkbox
                          indeterminate={
                            selected.length > 0 && selected.length < selectableRows.length
                          }
                          checked={
                            selectableRows.length > 0 &&
                            selected.length === selectableRows.length
                          }
                          onChange={handleSelectAll}
                        />
                      </TableCell>
                      <TableCell>SrNo</TableCell>

                      {Object.keys(fetchedmemberlist[0]).map((key) => (
                        <TableCell key={key}>{key}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[...fetchedmemberlist]
                      .sort((a, b) => (a.Remarks === "" ? -1 : 1))
                      .map((row, index) => (
                        <TableRow
                          key={row.RegNo}
                          sx={{ color: row.Remarks !== "" ? "red" : "inherit" }}
                        >
                          <TableCell>
                            {row.Remarks === "" && (
                              <Checkbox
                                checked={selected.includes(row.RegNo)}
                                onChange={() => handleCheckboxChange(row.RegNo)}
                              />
                            )}
                          </TableCell>
                          {/* ✅ SrNo column */}
                          <TableCell>{index + 1}</TableCell>



                          {Object.values(row).map((cell, i) => (
                            <TableCell
                              key={i}
                              sx={{ color: row.Remarks !== "" ? "red" : "inherit" }}
                            >
                              {String(cell)}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                  </TableBody>
                  {/* <TableBody>
                    {fetchedmemberlist.map((row) => (
                      <TableRow key={row.RegNo}>
                        <TableCell>
                          {row.Remarks === "" && (
                            <Checkbox
                              checked={selected.includes(row.RegNo)}
                              onChange={() => handleCheckboxChange(row.RegNo)}
                            />
                          )}
                        </TableCell>
                        {Object.values(row).map((cell, i) => (
                          <TableCell key={i}>{String(cell)}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody> */}

                </Table>
              </TableContainer>

            )}
            {
              fetchedmemberlist.length == 0 && (
                <>
                  <Paper
                    sx={{
                      mt: 2,
                      p: 2,
                      textAlign: "center",
                      fontSize: 16,
                      color: "gray"
                    }}
                  >
                    No records found
                  </Paper>
                </>
              )
            }

            {/* {memberslist.length > 0 && (
                <ul style={{ marginTop: '20px' }}>
                  {students.map((student, index) => (
                    <li key={index}>RegNo: {student.RegNo}</li>
                  ))}
                </ul>
              )} */}
          </Box>
        );
      case 2:
        return (
          <Box pt={3}>
            <Typography variant='h5'>Terms and condition</Typography>

            <Stack direction="column" spacing={3} mt={2}>
              <Typography variant='body1' sx={{ mt: 1 }}>- I have not shared my UMS Password with anyone.      </Typography>
              <Typography variant='body1' sx={{ mt: 1 }}>- I am responsible for the content updated by me      </Typography>
              <Typography variant='body1' sx={{ mt: 1 }}>- I have read all the guidlines as per manual of Student Organization cell      </Typography>
              <Typography variant='body1' sx={{ mt: 1 }}>- I agree to the terms and conditions policy of Student Organization cell.     </Typography>
            </Stack>

            <FormControlLabel
              control={<CustomCheckbox defaultChecked />}
              label='Agree with terms?'
            />
          </Box>
        )

      default:
        return null;
    }
  };

  return (
    <>
      <Box>
        {isEligible &&
          <ParentCard title="Student Organisation Registration">

            <Box width='100%'>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ display: 'flex', gap: 2 , mb:5,justifyContent: "flex-end", }}>
                  {/* <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), mr: 2 }}>
                                          <Person sx={{ color: theme.palette.primary.main }} />
                                      </Avatar> */}
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleOpen}
                    sx={{
                      borderRadius: 2,
                      transition: "all 0.2s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: `0 4px 8px ${alpha(
                          theme.palette.primary.main,
                          0.2
                        )}`,
                      },
                    }}
                  >
                   Click Here to View Registered Org List
                  </Button>

                </Box>
              </Grid>
              <Stepper activeStep={activeStep}>
                {steps.map((label, index) => {
                  const stepProps: { completed?: boolean } = {}
                  const labelProps: {
                    optional?: React.ReactNode
                  } = {}
                  if (isStepOptional(index)) {
                    labelProps.optional = (
                      <Typography variant='caption'></Typography>
                    )
                  }
                  if (isStepSkipped(index)) {
                    stepProps.completed = false
                  }

                  return (
                    <Step key={label} {...stepProps}>
                      <StepLabel {...labelProps}>{label}</StepLabel>
                    </Step>

                  )
                })}
              </Stepper>
              {activeStep === steps.length ? (
                <>
                  <Stack spacing={2} mt={3}>
                    <Alert severity='success'>
                      All steps completed - you&apos;re finished
                    </Alert>

                    <Box textAlign='right'>
                      {/* <Button onClick={handleReset} variant='contained' color='error'>
                  Reset
                </Button> */}
                    </Box>
                  </Stack>
                </>
              ) : (
                <Formik
                  initialValues={{
                    StuOrgName: "",
                    PurposeStuOrg: "",
                    AnticiStuOrg: "",
                    FacilitatoruidStuOrg: "",
                    category: "0",
                  }}
                  validationSchema={activeStep === 0 ? validationSchema : null}
                  onSubmit={(values) => handleNext(true, values)}
                >
                  {({ values, handleChange, handleBlur, errors, isValid, setFieldTouched, setFieldValue }) => (
                    <Form>
                      <Box>{handleSteps(activeStep, values, handleChange, handleBlur, errors, setFieldTouched, setFieldValue)}</Box>
                      <Box display='flex' flexDirection='row' mt={5} justifyContent="flex-end"  >
                        <Button type="submit" variant="contained" color="primary"
                          disabled={!isValid || (activeStep === 1 && !fileUploaded && selected.length === 0) || !isEligible}
                        >
                          {activeStep === steps.length - 1 ? "Finish" : "Next"}
                        </Button>
                        <Snackbar
                          open={snackbarOpen}
                          autoHideDuration={15000}
                          onClose={() => setSnackbarOpen(false)}
                          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}

                        >
                          <Alert
                            onClose={() => setSnackbarOpen(false)}
                            severity="error" // sets red color

                            sx={{ fontSize: '1.2rem' }} // size
                          >
                            You are not eligible
                          </Alert>
                        </Snackbar>
                      </Box>
                    </Form>
                  )}
                </Formik>)}
            </Box>
          </ParentCard>}
        {!isEligible &&
          <>
            <Snackbar
              open={snackbarOpen}
              autoHideDuration={15000}
              onClose={() => setSnackbarOpen(false)}
              anchorOrigin={{ vertical: 'top', horizontal: 'right' }}

            >
              <Alert
                onClose={() => setSnackbarOpen(false)}
                severity="error" // sets red color

                sx={{ fontSize: '1.2rem' }} // size
              >
                You are not eligible
              </Alert>
            </Snackbar>
            <ParentCard title="">
              <Box width="100%" sx={{ p: 3 }}>
                <Typography
                  variant="h5"
                  sx={{ color: 'red', fontWeight: 600, textAlign: 'center' }}
                >
                  You are not eligible!!!
                </Typography>
              </Box>
            </ParentCard>
          </>
        }
      </Box>

      {RegisteredOrgReport?.length > 0 && (
        <Grid size={{ xs: 12, md: 6 }}>
          <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
            <DialogTitle>Already Registered Organization List </DialogTitle>
            <DialogContent dividers>
              <Grid container spacing={2}>
                {RegisteredOrgReport.map((report: any, index: number) => (
                  <Grid size={{ xs: 12, md: 6 }} key={index}>
                    <Card
                      variant="outlined"
                      sx={{
                        //p: 2,

                        borderWidth: "0 0 0 5px",
                        borderStyle: "solid",
                        borderColor: "primary.main",
                        boxShadow: 2,
                        transition: "all 0.3s ease",
                        "&:hover": {
                          //   boxShadow: 6,
                          transform: "translateY(-4px)",
                          borderColor: "primary.main",
                        },
                        // display: "flex",
                        // flexDirection: "column",
                        // height: "100%",
                        maxWidth: 380,   // control width
                        minHeight: 50,  // control height
                        mx: "auto",      // center horizontally
                        ...((report.typeApp ?? "").trim().toLowerCase() === "upcoming" && {
                          animation: "blink 1.5s infinite",
                          "@keyframes blink": {
                            "0%, 100%": { borderColor: "transparent" },
                            "50%": { borderColor: "#1976d2" }, // MUI primary.main
                          },
                          border: "4px solid",
                          borderColor: "primary.main",
                        }),
                      }}
                    >
                      {/* <CardContent> */}

                      <Typography variant="body2" color="text.secondary">
                     Organization -   {report.organizationName} <br/> Category {" "}
                        <span style={{ fontWeight: 500 }}>{report.category}</span> <br />
                         <span style={{ fontWeight: 500 }}>{report.purposeOfOrganization}</span><br />
                         <span style={{ fontWeight: 500 }}>{report.organizationActivity}</span><br />
                          <span style={{ fontWeight: 500 }}>{report.entryDate}</span><br />
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          mt: 2,
                          fontStyle: "italic",
                          color: "primary.main",
                        }}
                      >
                        {report.Category}
                      </Typography>
                      {/* </CardContent> */}
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </DialogContent>
          </Dialog>
        </Grid>
      )}
    </>
  );
};

export default StudentOrgRegForm;


