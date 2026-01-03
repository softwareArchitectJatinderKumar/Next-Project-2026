"use client";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  SelectChangeEvent,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import CustomRadio from '@/app/components/forms/theme-elements/CustomRadio';
import CustomSelect from '@/app/components/forms/theme-elements/CustomSelect';
import React, { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import { useSession } from "next-auth/react";
import * as Yup from "yup";
import ParentCard from "../../shared/ParentCard";
import CustomCheckbox from "../../forms/theme-elements/CustomCheckbox";
import CustomFormLabel from "../../forms/theme-elements/CustomFormLabel";
import CustomTextField from "../../forms/theme-elements/CustomTextField";
import {
  FormDateField,
  FormDropdown,
  getDateRangeValidationSchema,
} from "../../shared/CohortForm";
import {
  getEquipmentLabsAction,
  getholidaysAction,
  getLabAllotmentStatusAction,
  getLabApplicationAction,
  getLabEquipmentsAction,
  getTimeSlotAction,
  getValidateRegNoAction,
} from "@/app/actions/labextensionAction/GetHolidaysAction";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import {
  EquipmentLab,
  Holiday,
  LabAllotmentStatus,
  LabEquipments,
  TimeSlot,
} from "@/app/api/interfaces/academic/studentCohort/interface";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import ViewLabDetail from "./ViewLabDetail";
import DashboardCard from "../../shared/DashboardCard";
import { IconCalendar, IconClock   } from "@tabler/icons-react";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
const steps = ["Requirement", "Accompanying ", "Equipments "];
interface FormValues {
  labNo: string;
  labPrefrence: string;
  labPurpose: string;
  startDate: string;
  endDate: string;
  workDetail: string;
  timeSlot: string;
}

const LabPrefrences = () => {
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [vidInput, setVidInput] = useState("");
  const [vids, setVids] = useState<string[]>([]); // Explicitly type as string array
  const isStepOptional = (step: any) => step === 1;
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isDataFetched = useRef(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [timeSlot, setTimeSlot] = useState<TimeSlot[]>([]);
  const [labEquipments, setLabEquipments] = useState<LabEquipments[]>([]);
  const [isTimelineDialogOpen, setIsTimelineDialogOpen] = useState(false);
  const [labAllotmentStatus, setLabAllotmentStatus] = useState<
    LabAllotmentStatus[]
  >([]);
  const [equipmentLabs, setEquipmentLabs] = useState<EquipmentLab[]>([]);
  const [validVids, setValidVids] = useState<any[]>([]);
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const isStepSkipped = (step: any) => skipped.has(step);
  const [selectedEquipments, setSelectedEquipments] = useState<string[]>([]); // State to track selected equipment
  const BCrumb = [
    {
      to: "/dashboard",
      title: "Home",
    },
    {
      title: "Lab Extension",
    },
  ];
  const formik = useFormik<FormValues>({
    initialValues: {
      labPrefrence: "",
      labPurpose: "",
      workDetail: "",
      startDate: "",
      endDate: "",
      labNo: "",
      timeSlot: "",
    },
    validationSchema: Yup.object({
      labPrefrence: Yup.string().required("labPrefrence  is required"),
      labPurpose: Yup.string().required("labPurpose  is required"),
      workDetail: Yup.string().required("workDetail  is required"),
      timeSlot: Yup.string().required("timeSlot  is required"),
      labNo: Yup.string().required("labNo  is required"),
      ...getDateRangeValidationSchema().fields,
     
    }),
    onSubmit: async (values) => {
      const dataToSend = {
  labPreference: values.labPrefrence,
  studentPurpose: values.labPurpose,
  workDetail: values.workDetail,
  startDate: values.startDate,
  endDate: values.endDate,
labNo: values.labNo?.split(" - ")[0]?.trim(),
    equipments: selectedEquipments.join(","),
  timeSlot: values.timeSlot,
  accompanyRegNo: vids.join(","),
};
      try {
          const credentialsJson = JSON.stringify(dataToSend);
                  if (!session || !session.user || !session.user.token) {
                    throw new Error("Session or token is missing");
                  }
                  let splitValue = session.user.token.split("NEXT2121ANG");
                  const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getLabApplicationAction(Data);
        if (response?.status === "success" && response.ApiData) {
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
            setIsTimelineDialogOpen(true);
       
        } else {
          console.error("Error:", response?.message || "Failed to fetch data.");
        }
      } catch (err) {
        console.error("Error during submission:", err);
      }
    },
  });

  useEffect(() => {
    isDataFetched.current = false; // Reset when selectedCohortId changes
    const fetchData = async () => {
      if (isDataFetched.current) return; // Prevent duplicate calls

      try {
        setLoading(true);
        if (!session || !session.user || !session.user.token) {
          throw new Error("Session or token is missing");
        }
        const response = await getLabAllotmentStatusAction(); // Join IDs for the API call
        if (response.status === "success") {
          let apiData = response.ApiData;
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setLabAllotmentStatus(parsedData.Result);
        if (!parsedData.Result.length ) {
        const equipmentlab = await getEquipmentLabsAction(); // Join IDs for the API call
        if (equipmentlab.status === "success") {
          let apiData = equipmentlab.ApiData;
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setEquipmentLabs(parsedData.Result);
        } else {
          setError(equipmentlab.message); // Updated to use equipmentlab's error message
        }
      }
    } else {
      setError(response.message);
    }
  } catch (err) {
    setError(err instanceof Error ? err.message : "Unknown error occurred");
  } finally {
    setLoading(false);
    isDataFetched.current = true;
  }
};

    fetchData();
  }, [isDataFetched]); 

  const fetchHolidays = async (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return;
    isDataFetched.current = false; // Prevent duplicate calls
    try {
      setLoading(true);
      const formfields = {
        StartDate: startDate || "",
        EndDate: endDate || "",
      };
      const credentialsJson = JSON.stringify(formfields);
      if (!session || !session.user || !session.user.token) {
        throw new Error("Session or token is missing");
      }
      let splitValue = session.user.token.split("NEXT2121ANG");
      // Encrypt the data
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const response = await getholidaysAction(Data); // Join IDs for the API call
      if (response.status === "success") {
        let apiData = response.ApiData;
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setHolidays(parsedData.Result);
        // Check if isAllHoliday is false
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
      isDataFetched.current = true;
    }
  };

  const fetcTimeSlot = async (labPrefrence: string) => {
    if (!labPrefrence) return;
    isDataFetched.current = false; // Prevent duplicate calls
    try {
      setLoading(true);
      const formfields = {
        Pcase: labPrefrence || "",
      };
      const credentialsJson = JSON.stringify(formfields);
      if (!session || !session.user || !session.user.token) {
        throw new Error("Session or token is missing");
      }
      let splitValue = session.user.token.split("NEXT2121ANG");
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const timeSlotOption = await getTimeSlotAction(Data); // Join IDs for the API call
      if (timeSlotOption.status === "success") {
        let apiData = timeSlotOption.ApiData;
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setTimeSlot(parsedData.Result);
      } else {
        setError(timeSlotOption.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
      isDataFetched.current = true;
    }
  };
  const fetcLabEquipments = async (labNo: string) => {
    if (!labNo) return;
    isDataFetched.current = false; // Prevent duplicate calls
    try {
      setLoading(true);
      const formfields = {
        LabNo: labNo.split(" - ")[0] || "", // Extract only the first part before the " - "
      };
      const credentialsJson = JSON.stringify(formfields);
      if (!session || !session.user || !session.user.token) {
        throw new Error("Session or token is missing");
      }
      let splitValue = session.user.token.split("NEXT2121ANG");
      // Encrypt the data
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const timeSlotOption = await getLabEquipmentsAction(Data); // Join IDs for the API call
      if (timeSlotOption.status === "success") {
        let apiData = timeSlotOption.ApiData;
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setLabEquipments(parsedData.Result);
      } else {
        setError(timeSlotOption.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
      isDataFetched.current = true;
    }
  };

  const handleOpenTimelineDialog = (
    Id: LabAllotmentStatus,
  ) => {
    setLabAllotmentStatus([Id]);
    setIsTimelineDialogOpen(true);
  };
const handleNext = async () => {
  let newSkipped = skipped;

  if (isStepSkipped(activeStep)) {
    newSkipped = new Set(newSkipped.values());
    newSkipped.delete(activeStep);
  }

  // Step-wise fields for validation
  const stepFieldMap: { [key: number]: string[] } = {
    0: ["labPrefrence", "labPurpose", "workDetail", "startDate", "endDate" , "timeSlot"],
    2: ["labNo"],
  };

  const fieldsToValidate = stepFieldMap[activeStep] || [];

  // Mark only current step fields as touched
  const touchedFields = fieldsToValidate.reduce((acc, field) => {
    acc[field] = true;
    return acc;
  }, {} as { [key: string]: boolean });

  formik.setTouched(touchedFields, true);

  // Validate the full form but only check for errors in current step
  const errors = await formik.validateForm();
const hasStepErrors = fieldsToValidate.some((field) => Object.keys(errors).includes(field) && !!((errors as { [key: string]: any })[field]));
  if (hasStepErrors) {
    return; // Don't proceed to next step if current step has errors
  }

  // If it's the last step, try to submit
  if (activeStep === steps.length - 1) {
    try {
      await formik.submitForm(); // this triggers your onSubmit
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    } catch (error) {
      console.error("Submission failed:", error);
    }
  } else {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  }

  setSkipped(newSkipped);
};


  const handleAddVid = async () => {
    // if (vidInput.trim() && vids.length < 5) {
    //   setVids([...vids, vidInput.trim()]);
    //   setVidInput('');
    // }
    if (vidInput.trim() && vids.length < 5) {
      try {
        setLoading(true);
        const payload = {
          ARegNo: vidInput.trim(),
        };
        const token = session?.user?.token;
        if (!token) throw new Error("Session token missing");
        const key = token.split("NEXT2121ANG")[1];
        const encrypted = encryptData(JSON.stringify(payload), key);
        const response = await getValidateRegNoAction(encrypted.Data);
        if (response.status === "success") {
          const decryptedData = decryptDataforResponse(response.ApiData, key);
          const parsedData = JSON.parse(decryptedData);
          setValidVids(parsedData.Result);
          // Check if IsValid is true before adding vidInput
          if (parsedData.Result[0].IsValid === "true") {
            setVids([...vids, vidInput.trim()]);
            setVidInput("");
          }
        } else {
          setError(response.message || "Failed to add vid");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }
  };
  const handleDeleteVid = (index: number) => {
    setVids(vids.filter((_, i) => i !== index));
  };
  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);

      return newSkipped;
    });
  };

  
const handleCheckboxChange = (equipmentId: string) => {
  setSelectedEquipments((prevSelected) => {
    if (prevSelected.includes(equipmentId)) {
      // If already selected, remove it
      return prevSelected.filter((id) => id !== equipmentId);
    } else {
      // If not selected, add it
      return [...prevSelected, equipmentId];
    }
  });
};
  const handleChange =
    (field: string) =>
    (event: SelectChangeEvent | React.ChangeEvent<HTMLInputElement>) => {
      formik.setFieldValue(field, event.target.value);
    };

  // eslint-disable-next-line consistent-return
  const handleSteps = (step: any) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <form onSubmit={formik.handleSubmit} noValidate>
              <Grid container alignItems="center" spacing={5}>
                <Grid>
                  <Typography variant="h6">Select Lab Preference:</Typography>
                </Grid>
                <Grid>
                  <RadioGroup
                    row
                    value={formik.values.labPrefrence}
                    onChange={(event) => {
                      const labPrefrence = event.target.value; // Extract the value from the event
                      handleChange("labPrefrence")(event); // Update formik state
                      fetcTimeSlot(labPrefrence); // Call getHolidays with the selected start date
                    }}
                  >
                    <FormControlLabel
                      value="parentSchool"
                      control={<Radio />}
                      label="I wish to use a lab in my parent school"
                    />
                    <FormControlLabel
                      value="outsideParent"
                      control={<Radio />}
                      label="I wish to use a lab outside my parent school"
                    />
                  </RadioGroup>
                  {formik.touched.labPrefrence &&
                    formik.errors.labPrefrence && (
                      <Typography color="error">
                        {formik.errors.labPrefrence}
                      </Typography>
                    )}
                </Grid>
              </Grid>
              <Grid container alignItems="center" spacing={2}>
                <Grid>
                  <Typography variant="h6">
                    Purpose of lab extension :{" "}
                  </Typography>
                </Grid>
                <Grid>
                  <RadioGroup
                    row
                    value={formik.values.labPurpose}
                    onChange={handleChange("labPurpose")}
                  >
                    <FormControlLabel
                      value="Project/Dissertation/PhD"
                      control={<Radio />}
                      label="Project / Dissertation / PhD work"
                    />
                    <FormControlLabel
                      value="OtherWork"
                      control={<Radio />}
                      label="Other research related work"
                    />
                  </RadioGroup>
                  {formik.touched.labPurpose && formik.errors.labPurpose && (
                    <Typography color="error">
                      {formik.errors.labPurpose}
                    </Typography>
                  )}
                </Grid>
              </Grid>

              <Grid
                container
                spacing={2}
                mt={3}
                alignItems="center"
                size={{ lg: 6, sm: 6, xs: 12, md: 6 }}
              >
                <CustomTextField
                  id="workDetail"
                  multiline
                  label="Details of the work for which the student is requesting the lab"
                  rows={3}
                  fullWidth
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleChange("workDetail")(e)
                  }
                  error={
                    formik.touched.workDetail && !!formik.errors.workDetail
                  }
                  helperText={
                    formik.touched.workDetail ? formik.errors.workDetail : ""
                  }
                />
              </Grid>
              <Grid container spacing={2} alignItems="center">
                <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                  <FormDateField
                    label="Start Date"
                    id="start-date"
                    value={formik.values.startDate}
                    onChange={(event) => {
                      const date = event.target.value; // Extract the value from the event
                      handleChange("startDate")(event); // Update formik state
                      fetchHolidays(date, formik.values.endDate); // Call getHolidays with the selected start date
                    }}
                    error={
                      formik.touched.startDate && !!formik.errors.startDate
                    }
                    helperText={
                      formik.touched.startDate ? formik.errors.startDate : ""
                    }
                  />
                </Grid>
                <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                  <FormDateField
                    label="End Date"
                    id="end-date"
                    value={formik.values.endDate}
                    onChange={(event) => {
                      const date = event.target.value; // Extract the value from the event
                      handleChange("endDate")(event); // Update formik state
                      fetchHolidays(formik.values.startDate, date); // Call getHolidays with the selected end date
                    }}
                    error={formik.touched.endDate && !!formik.errors.endDate}
                    helperText={
                      formik.touched.endDate ? formik.errors.endDate : ""
                    }
                  />
                </Grid>
              </Grid>

              {/* holiday table */}
              <Grid container spacing={2} mt={3}>
                {holidays &&
                  holidays.length > 0 && ( // Check if holidays is not null and has items
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="h6">
                        Please note, on Sundays, Saturdays, and during LPU
                        holidays, the lab time slot is from 10:00 AM to 04:00 PM
                        Instead of other day's
                      </Typography>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Holiday</TableCell>
                            <TableCell>Holiday Date</TableCell>
                            <TableCell>Available Slot</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {holidays.map((holiday, index) => (
                            <TableRow key={index}>
                              <TableCell>{holiday.type}</TableCell>
                              <TableCell>
                                {holiday.holiday
                                  ? new Date(
                                      holiday.holiday
                                    ).toLocaleDateString("en-US")
                                  : "-"}
                              </TableCell>
                              <TableCell>10:00 AM to 04:00 PM</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Grid>
                  )}
              </Grid>

              {/* time slot table */}
              <Grid component="div" size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                {holidays && holidays.length > 0 && (
                  <FormDropdown
                    label="Select timeSlot"
                    id="timeSlot-select"
                    value={formik.values.timeSlot}
                    onChange={handleChange("timeSlot")}
                    error={formik.touched.timeSlot && !!formik.errors.timeSlot}
                    helperText={
                      formik.touched.timeSlot ? formik.errors.timeSlot : ""
                    }
                    options={
                      timeSlot?.map((slot, index) => ({
                        value: slot.timeSlotOptions,
                        label: slot.timeSlotOptions,
                        key: index,
                      })) || []
                    } // Updated to use equipmentLabs
                  />
                )}
              </Grid>
            </form>

          </Box>
        );
      case 1:
        return (
          <Box>
            <Grid size={{ xs: 12 }} display="flex" alignItems="center">
              <CustomFormLabel htmlFor="p_tag">
                Enter The VID Of Accompanying Students
              </CustomFormLabel>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <TextField
                  fullWidth
                  id="AccompanyingVidInput"
                  placeholder="Enter registration number"
                  value={vidInput}
                  onChange={(e) => setVidInput(e.target.value)}
                  error={validVids?.some((vid) => vid.IsValid === "false")}
                  helperText={
                    validVids?.some((vid) => vid.IsValid === "false")
                      ? "Please enter valid VID"
                      : ""
                  }
                />
                <Button
                  variant="contained"
                  onClick={handleAddVid}
                  disabled={vids.length >= 5 || !vidInput.trim()}
                >
                  Add
                </Button>
              </Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
                {vids.map((vid, index) => (
                  <Chip
                    key={index}
                    label={vid}
                    onDelete={() => handleDeleteVid(index)}
                    sx={{ mb: 1 }}
                  />
                ))}
              </Box>
            </Grid>
          </Box>
        );
      case 2:
        return (
          <Box
            pt={3}
            component="form"
            onSubmit={formik.handleSubmit}
            noValidate
          >
            <Grid container spacing={3}>
              <Grid component="div" size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                <FormDropdown
                  label="Select labNo"
                  id="labNo-select"
                  value={formik.values.labNo}
                  onChange={(event) => {
                    const labNo = event.target.value; // Extract the value from the event
                    handleChange("labNo")(event); // Update formik state
                    fetcLabEquipments(labNo); // Call getHolidays with the selected start date
                  }}
                  error={formik.touched.labNo && !!formik.errors.labNo}
                  helperText={formik.touched.labNo ? formik.errors.labNo : ""}
                  options={
                    equipmentLabs?.map((lab, index) => ({
                      value: lab.LabNo + " - " + lab.LabName,
                      label: lab.LabNo + " - " + lab.LabName,
                      key: index,
                    })) || []
                  } 
                />
              </Grid>
              {/* {error && (
          <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }} >
            <Typography color="error">{error}</Typography>
          </Grid>
        )} */}
 </Grid>
            {/* New section to display equipment with checkboxes */}
            <Grid container spacing={2} mt={4}>
              <Grid size={{xs:12}}>
                <Typography variant="h6">Select Equipment:</Typography>
                <Grid container direction="column" spacing={1}> {/* Added this Grid to arrange items in a column */}
                {labEquipments.map((equipment) => (
                  <FormControlLabel
                    key={equipment.Id}
                    control={
                      <Checkbox
                      checked={selectedEquipments.includes(equipment.Id)} // Check if this equipment is selected
            onChange={() => handleCheckboxChange(equipment.Id)} // Handle checkbox change
   
                      />
                    }
                    label={`${equipment.Equipment} - ${equipment.Description}`}
                  />
                ))}
                </Grid>
              </Grid>

            </Grid>

            <Typography variant="h5">Terms and condition</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              I undertake that if anything wrong happens in the lab during my
              stay, then I shall be the responsible person for the same and the
              university will not be held responsible. All the damages including
              any kind of theft shall be payable by me. I have gone through the
              guidelines for the extended lab timings and shall abide by the
              same.
            </Typography>
            <FormControlLabel
              control={<CustomCheckbox defaultChecked />}
              label="Agree with terms?"
            />
          </Box>
        );
      default:
        break;
    }
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  return (
    <><Breadcrumb title="Lab Extension Beyond Regular Hours" items={BCrumb} /><Card>
      <Box title="Form Wizard">
        <Box width="100%">
          {loading ? ( // Check if loading is true
            <Grid size={{ xs: 12 }}>
              <Typography variant="h6">Loading...</Typography> {/* Loading message */}
            </Grid>
          ) : (
            !labAllotmentStatus?.length ? ( // Check if labAllotmentStatus has data
              <>
                <Stepper
                  activeStep={activeStep}
                  orientation={matches ? "horizontal" : "vertical"} // Responsive orientation
                  sx={{
                    width: "100%",
                    // Optional: Add padding for better mobile appearance
                    p: { xs: 2, sm: 0 },
                  }}
                >
                  {steps.map((label, index) => {
                    const stepProps: { completed?: boolean; } = {};
                    const labelProps: {
                      optional?: React.ReactNode;
                    } = {};
                    if (isStepOptional(index)) {
                      labelProps.optional = (
                        <Typography variant="caption">Optional</Typography>
                      );
                    }
                    if (isStepSkipped(index)) {
                      stepProps.completed = false;
                    }

                    return (
                      <Step key={label} {...stepProps}>
                        <StepLabel {...labelProps}>{label}</StepLabel>
                      </Step>
                    );
                  })}
                </Stepper>
                {activeStep === steps.length ? (
                  <>
                    <Stack spacing={2} mt={3}>
                      <Alert severity="success">
                        All steps completed - you&apos;re finished
                      </Alert>
                    </Stack>
                  </>
                ) : (
                  <>
                    <Box>{handleSteps(activeStep)}</Box>
                    <Box
                      display="flex"
                      flexDirection={{ xs: "column", sm: "row" }}
                      gap={{ xs: 1.5, sm: 0 }}
                      mt={3}
                    >
                      <Button
                        color="inherit"
                        variant="contained"
                        disabled={activeStep === 0}
                        onClick={handleBack}
                        sx={{ mr: 1 }}
                      >
                        Back
                      </Button>
                      <Box flex="1 1 auto" />
                      {isStepOptional(activeStep) && (
                        <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                          Skip
                        </Button>
                      )}

                      <Button
                        onClick={handleNext}
                        variant="contained"
                        color={activeStep === steps.length - 1 ? "success" : "primary"}
                      >
                        {activeStep === steps.length - 1 ? "Finish" : "Next"}
                      </Button>
                    </Box>
                  </>
                )},
              </>
            ) : (
              <Grid container spacing={2} mt={3}>

                {labAllotmentStatus &&
                  labAllotmentStatus.length > 0 && ( // Check if holidays is not null and has items
                    <Grid size={{ xs: 12 }}>
                      <DashboardCard title="Lab Request History " subtitle=''>
                        <>
                          <Stack spacing={3} mt={5}>
                            {Array.isArray(labAllotmentStatus) && labAllotmentStatus.map((status, index) => ( // Check if labAllotmentStatus is an array
                              <Stack
                                direction="row"
                                spacing={3}
                                justifyContent="space-between"
                                alignItems="center"
                                key={index}
                              >
                                <Stack direction="row" alignItems="center" spacing={2}>
                                  <Box>
                                    <Typography variant="h6" mb="8px" display="flex" alignItems="center">
                                      <Avatar
                                        variant="rounded"
                                        sx={{ width: 40, bgcolor: "primary", color: "primary", height: 40, marginRight: 3 }} // Adjust size and margin
                                      >
                                        <IconCalendar width={16} />
                                      </Avatar>
                                      Start Date:  {status.StartDate ? new Date(status.StartDate).toLocaleDateString("en-US") : "-"}
                                    </Typography>
                                    <Typography variant="h6" mb="8px" display="flex" alignItems="center">
                                      <Avatar
                                        variant="rounded" color="primary"
                                        sx={{ width: 40, height: 40, bgcolor: "primary", marginRight: 3 }} // Adjust size and margin
                                      >
                                        <IconCalendar width={16} />
                                      </Avatar>
                                      End Date:   {status.EndDate ? new Date(status.EndDate).toLocaleDateString("en-US") : "-"}
                                    </Typography>
                                    <Typography variant="h6" mb="8px" display="flex" alignItems="center">
                                      <Avatar
                                        variant="rounded"
                                        sx={{ width: 40, height: 40, marginRight: 3 }} // Adjust size and margin
                                      >
                                        <IconCalendar width={16} />
                                      </Avatar>
                                      Request Date:   {status.TimeStamp ? new Date(status.TimeStamp).toLocaleDateString("en-US") : "-"}
                                    </Typography>
                                    <Typography variant="h6" mb="8px" display="flex" alignItems="center">
                                      <Avatar
                                        variant="rounded"
                                        sx={{ width: 40, height: 40, marginRight: 3 }} // Adjust size and margin
                                      >
                                        <IconClock width={16} />
                                      </Avatar>
                                      Request Time:  {status.TimeSlot || "-"}
                                    </Typography>
                                    <Button sx={{ mt: 2 }}

                                      variant="contained" color="primary"

                                      onClick={() => {
                                        setIsTimelineDialogOpen(true);
                                        handleOpenTimelineDialog(status);
                                      } }
                                    >
                                      Details
                                    </Button>
                                  </Box>
                                </Stack>
                              </Stack>
                            ))}
                          </Stack>
                        </>
                      </DashboardCard>
                    </Grid>
                  )}
              </Grid>
            )
          )}
          <Dialog
            open={isTimelineDialogOpen}
            fullScreen={fullScreen}
            aria-labelledby="responsive-dialog-title"
            onClose={() => setIsTimelineDialogOpen(false)}
          >
            <DialogTitle></DialogTitle>
            <DialogContent>
              {labAllotmentStatus && (
                <ViewLabDetail
                  labAllotmentStatus={labAllotmentStatus} // Pass the selected source to the component
                  onClose={() => setIsTimelineDialogOpen(false)} // Callback to close the dialog
                />
              )}
            </DialogContent>
          </Dialog>


        </Box>
      </Box></Card></>
  );
};
export default LabPrefrences;

