import { AccountBalance, CircleNotifications, KeyboardArrowDown, KeyboardArrowRight, NotificationsNone } from "@mui/icons-material";
import { Alert, Autocomplete, Box, Button, Checkbox, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, FormControl, FormControlLabel, FormGroup, FormLabel, IconButton, InputAdornment, LinearProgress, Radio, RadioGroup, Snackbar, Stack, TextField, Typography } from "@mui/material"
import { FormikProvider, useFormik } from "formik"
import * as Yup from "yup";
import FormikTextField from "../CommonComponents/FormikTextField";
import { useState, useRef, useEffect } from "react";
import FileUploadField from "../CommonComponents/FileUplaodField";
import { CustomFormLabel } from "../feedepositconfirmation/NewEntry";
import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/studentrequest/commonGetAPIs";
import Loading from "@/app/loading";
import { uploadFileStudentReq } from "@/app/actions/StudentAccounts/studentrequest/uploadFileStudentReq";
import { insertScholarshipMidwayRequest } from "@/app/actions/StudentAccounts/studentrequest/insertScholarshipMidwayRequest";
import { updateScholarshipMidewayDocument } from "@/app/actions/StudentAccounts/studentrequest/updateScholarshipMidewayDocument";


const TextFilledText = [{
    name: "gameActivityName", label: "Game / Activity Name", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}, {
    name: "nameOfEventTournament", label: "Name of the event / tournament", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}, {
    name: "organiserOfEventTournament", label: "Organiser of the event / tournament", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}, {
    name: "venueOfEventTournament", label: "Venue Of the event / tournament", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}]
const NewRequest = ({ registrationNumber }: { registrationNumber: number }) => {

    const [checked, setChecked] = useState(false)
    const [response, setResponse] = useState(false)
    const [dialog, setDialog] = useState(false);
    const [message, setMessage] = useState({ message: "", status: "" })
    const [scholarshipTypeAndPosition, setScholarshipTypeAndPosition] = useState<any>([]);
    const [loading, setLoading] = useState(false);
    const [linearLoading, setLinearLoading] = useState(false);
    const alreadyFetchRef = useRef(false);
    const { data: session } = useSession();


    const fetchScholarshipTypeAndPosition = async () => {
        if (alreadyFetchRef.current) return;

        setLoading(true);
        const formData = {
            VId: registrationNumber
        }

        try {
            if (!session?.user?.token) throw new Error("Session token is missing");
            const [response, response1] = await Promise.all([
                CommonGetAPIs(formData, "GetScholarshipTypeParent"),
                CommonGetAPIs(formData, "GetScholarshipMidWayPosition")
            ]);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const decryptedData1 = decryptDataforResponse(response1?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const parsedData1 = JSON.parse(decryptedData1);

            if (!Array.isArray(parsedData) && !Array.isArray(parsedData1)) throw new Error("Parsed data is not an array");
            console.log(parsedData, "and ", parsedData1);
            parsedData1.shift()
            setScholarshipTypeAndPosition([parsedData, parsedData1])

        }
        catch (err) {
            console.error("Error fetching camp data:", err);
        } finally {
            alreadyFetchRef.current = true
            setLoading(false);
        }
    }
    
    useEffect(() => {
        fetchScholarshipTypeAndPosition()

    }, [session])

    const validationSchema = Yup.object().shape({
        scholarshipType: Yup.mixed()
            .nullable()
            .required("Please select a scholarship type"),

        gameActivityName: Yup.string()
            .trim()
            .required("Game/Activity Name is required"),

        nameOfEventTournament: Yup.string()
            .trim()
            .required("Name of Event/Tournament is required"),

        organiserOfEventTournament: Yup.string()
            .trim()
            .required("Organizer of Event/Tournament is required"),

        venueOfEventTournament: Yup.string()
            .trim()
            .required("Venue of Event/Tournament is required"),

        dateOfEventTournament: Yup.date()
            .typeError("Please enter a valid date")
            .required("Date of Event/Tournament is required").max(new Date(),"No future date allowed"),

        positionSecured: Yup.mixed()
            .required("Position Secured is required"),

        affiliatedBy: Yup.string()
            .trim()
            .required("Affiliated By field is required"),

        applyForScholarship: Yup.boolean(),

        organizationName: Yup.string()
            .trim()
            .required("organizationName is required"),
           

        bestperformanceCertificate: Yup.mixed()
            .nullable()
            .required("Best Performance Certificate is required"),

        otherCertificate: Yup.mixed().nullable(),
    });


    const formik = useFormik({
        initialValues: {
            scholarshipType: { DescriptionValue: '', Description: '' },
            gameActivityName: '',
            nameOfEventTournament: "",
            organiserOfEventTournament: '',
            venueOfEventTournament: '',
            dateOfEventTournament: '',
            positionSecured: { DescriptionValue: '', Description: '' },
            affiliatedBy: '',
            applyForScholarship: false,
            organizationName: '',
            bestperformanceCertificate: '',
            otherCertificate: '',

        },
        validationSchema,
        validateOnChange: false,
        validateOnBlur: true,
        onSubmit: async (values) => {
            console.log(values)
            try {
                setLinearLoading(true);
                const uploadedForm = await uploadFileStudentReq(registrationNumber, [values.bestperformanceCertificate, values.otherCertificate ?? null]);
                console.log(uploadedForm.ApiData);
                
                if (uploadedForm.status === "success") {

                    const formData1 = {
                        VId: registrationNumber,
                        InputData:
                        {
                            ScholarshipType: values.scholarshipType?.DescriptionValue?.toString() ?? "",
                            ScholarshipEvent: values.gameActivityName.toString(),
                            EventName: values.nameOfEventTournament.toString(),
                            EventOrganiser: values.organiserOfEventTournament.toString(),
                            EventVenue: values.venueOfEventTournament.toString(),
                            EventDate: values.dateOfEventTournament.toString(),
                            Position: values.positionSecured?.DescriptionValue.toString(),
                            AffiliatedBy: values.affiliatedBy.toString(),
                            IsAgency: values.applyForScholarship ? "1" : "0",
                            OrganisationName: values.organizationName.toString()

                        }
                    }

                    
                    const { ApiData, message, status } = await insertScholarshipMidwayRequest(formData1, `InsertScholarshipMidWayRequest`)
                    console.log("insert respose",ApiData,message,status)
                    if (status === "success") {

                        if (!session?.user?.token) throw new Error("Session token is missing");
                        let splitValue = String(session.user.token).split("NEXT2121ANG");
                        if (!splitValue[1]) throw new Error("Invalid token format");
                        const decryptedData = decryptDataforResponse(ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
                        
                            console.log(parsedData);
                            
                        if (parsedData[0]?.RequestId) {
                            // setMessage({ message: "Form Submitted Successfully", status: "success" });
                            const formData2 = {
                                VId: registrationNumber,
                                InputData:
                                {
                                    AchievementDocument: uploadedForm.ApiData[0].value,
                                    OtherDocument: uploadedForm.ApiData.length > 1 ? uploadedForm.ApiData[1].value : "",
                                    UpdateId: (parsedData[0]?.RequestId).toString()
                                }
                            }
                            console.log(formData2);
                            
                            const respnseOfUpdatedDocument = await updateScholarshipMidewayDocument(formData2, `UpdateScholarshipMidWayDocument`)
                            if (!session?.user?.token) throw new Error("Session token is missing");
                            let splitValue = String(session.user.token).split("NEXT2121ANG");
                            if (!splitValue[1]) throw new Error("Invalid token format");
                            const decryptedData1 = decryptDataforResponse(respnseOfUpdatedDocument?.ApiData, splitValue[1]);
                            const parsedData1 = JSON.parse(decryptedData1);
                            console.log(respnseOfUpdatedDocument?.ApiData)
                            if (!Array.isArray(parsedData1)) throw new Error("Parsed data is not an array");
                            
                                console.log(parsedData1)
                                setResponse(true);
                                setMessage({message:parsedData1[0].message ?? "",status:parsedData1[0].statusCode=="0"?"error":"success"})
                            

                        }
                        else {
                            console.log("parsedata have no id")
                            setMessage({ ...parsedData[0], status: status });
                        }
                    
                        console.log(parsedData[0]);
                        formik.resetForm();


                    }
                    else {
                        console.log("error in inserting api")
                        setMessage({ message: message, status: status });

                    }
                }
                else {
                    console.log("error in file upload")
                    setMessage({ message:uploadedForm. message, status: uploadedForm.status });

                }

            }
            catch (error: any) {
                console.log(error);
                setMessage({ message: error.message, status: "error" });
                setResponse(true);
            } finally {
                setLinearLoading(false);
            }



        }
    })


     const handleCheckValidation = async () => {
    const errors = await formik.validateForm(); // ✅ run Yup validation manually
    if (Object.keys(errors).length === 0) {
        console.log(Object.keys(errors))
        setDialog(true)
    } else {
     
     
    }
  };

  const handleAllReset=(e:any)=>{
    
    formik.handleReset(e);
    setChecked(false);

  }


    return (

        <Box sx={{ width: "100%", bgcolor: "background.paper", display: "flex", flexDirection: "column", gap: 2 }}>
            {linearLoading && <LinearProgress/>}
            {loading ?
                <Loading />
                :
                <FormikProvider value={formik} >
                    <form onSubmit={formik.handleSubmit} onReset={(e)=>handleAllReset(e)} >
                        <Stack sx={{
                            p: 3,
                            width: "100%", gap: 4
                        }}>

                                <Box sx={{
                                    display: 'grid',
                                    gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, // 2 columns
                                    gridTemplateRows: 'repeat(5, 1fr)',    // 4 rows
                                    columnGap: 5,
                                    rowGap: 3
                                }}>
                                    <Box sx={{ alignSelf: "flex-end", display: 'flex', flexDirection: 'column', alignItems: "flex-start" }}>
                                        <Autocomplete
                                            id="scholarshipType"
                                            options={scholarshipTypeAndPosition[0] || []} // fallback for safety
                                            getOptionLabel={(option: any) => option.Description || ""} // ✅ show label
                                            isOptionEqualToValue={(option, value) => option.DescriptionValue === value.DescriptionValue} // ✅ avoid warning
                                            value={formik.values.scholarshipType || null}
                                            onChange={(_, value) => formik.setFieldValue("scholarshipType", value)}
                                            onBlur={() => formik.setFieldTouched("scholarshipType", true)}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Scholarship Type"
                                                    sx={{
                                                        "& .MuiOutlinedInput-root": {
                                                            "& fieldset": {
                                                                borderColor:
                                                                    formik.touched.scholarshipType && formik.errors.scholarshipType
                                                                        ? "error.main"
                                                                        : "",
                                                            },
                                                            "&:hover fieldset": {
                                                                borderColor:
                                                                    formik.touched.scholarshipType && formik.errors.scholarshipType
                                                                        ? "error.dark"
                                                                        : "primary.main",
                                                            },
                                                            "&.Mui-focused fieldset": {
                                                                borderColor:
                                                                    formik.touched.scholarshipType && formik.errors.scholarshipType
                                                                        ? "error.main"
                                                                        : "primary.main",
                                                            },
                                                        },
                                                    }}
                                                />
                                            )}
                                            sx={{ width: "100%" }}
                                        />
                                        {Boolean(formik.errors.scholarshipType && formik.touched.scholarshipType) && (
                                            <Typography variant="body2" sx={{ pl: 2, color: "error.main" }}>
                                                {formik.errors.scholarshipType?.Description}
                                            </Typography>
                                        )}
                                    </Box>
                                    {
                                        TextFilledText.map((item: any, index: number) => <FormikTextField
                                            key={index}
                                            name={item.name}
                                            label={item.label}
                                            type="text"
                                        />
                                        )

                                    }
                                    <FormikTextField

                                        name={"dateOfEventTournament"}
                                        label={"Date of event /Tournament"}
                                        type="date"
                                        inputProps={{
                                        max: new Date().toISOString().split("T")[0], // 👈 limit to today's date
                                    }}
                                   
                                    />

                                    <Box sx={{ alignSelf: "flex-end", display: 'flex', flexDirection: 'column', alignItems: "flex-start" }}>
                                        <Autocomplete
                                            id="positionSecured"
                                            options={scholarshipTypeAndPosition[1] || []} // fallback for safety
                                            getOptionLabel={(option: any) => option?.Description || ""} // ✅ show Description text
                                            isOptionEqualToValue={(option: any, value) =>
                                                option?.DescriptionValue === value?.DescriptionValue
                                            } // ✅ compare by value
                                            value={formik.values.positionSecured || null}
                                            onChange={(_, value) => formik.setFieldValue("positionSecured", value)}
                                            onBlur={() => formik.setFieldTouched("positionSecured", true)}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Position Secured"
                                                    sx={{
                                                        "& .MuiOutlinedInput-root": {
                                                            "& fieldset": {
                                                                borderColor:
                                                                    formik.touched.positionSecured && formik.errors.positionSecured
                                                                        ? "error.main"
                                                                        : "",
                                                            },
                                                            "&:hover fieldset": {
                                                                borderColor:
                                                                    formik.touched.positionSecured && formik.errors.positionSecured
                                                                        ? "error.dark"
                                                                        : "primary.main",
                                                            },
                                                            "&.Mui-focused fieldset": {
                                                                borderColor:
                                                                    formik.touched.positionSecured && formik.errors.positionSecured
                                                                        ? "error.main"
                                                                        : "primary.main",
                                                            },
                                                        },
                                                    }}
                                                />
                                            )}
                                            sx={{ width: "100%" }}
                                        />

                                        {Boolean(formik.errors.positionSecured && formik.touched.positionSecured) && (
                                            <Typography variant="body2" sx={{ pl: 2, color: "error.main" }}>
                                                {formik.errors.positionSecured?.DescriptionValue}
                                            </Typography>
                                        )}
                                    </Box>

                                    <FormikTextField

                                        name={"affiliatedBy"}
                                        label={"Affiliated By: (Ministry of youth affairs and sports / AIU / IOA /etc)"}
                                        type="text"
                                    
                                    />
                                    <FormControl>
                                        <FormLabel id="demo-radio-buttons-group-label">Did you apply for a scholarship on the basis of above achievement to any other agency?</FormLabel>
                                        <RadioGroup row
                                            aria-labelledby="demo-radio-buttons-group-label"
                                            defaultValue={formik.values.applyForScholarship}
                                            name="applyForScholarship"
                                        >
                                            <FormControlLabel value={true} control={<Radio />} label="Yes" />
                                            <FormControlLabel value={false} control={<Radio />} label="No" />
                                        </RadioGroup>
                                    </FormControl>

                                    <FormikTextField

                                        name={"organizationName"}
                                        label={"Name of organization"}
                                        type="text"
                                   
                                    />


                                </Box>
                              


                           
                                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, columnGap: 5 }}>

                                    <Box sx={{ display: "flex",  flexDirection: "column", justifyContent: "flex-start" }}>
                                        <CustomFormLabel  htmlFor="File Upload">Certificate indicating best performance in last two years :(.pdf / .jpg / .jpeg / .rar / .zip format)</CustomFormLabel>
                                        <FileUploadField accept={".pdf,.jpeg,.jpg,.rar,.zip"} formik={formik} style={{ minWidth: 300, padding: "0 8px 0 0" }} validationName={"bestperformanceCertificate"} />
                                    </Box>
                                    <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
                                        <CustomFormLabel  htmlFor="File Upload">Any other certificate that support your applications :(.pdf / .jpg / .jpeg / .rar / .zip format)</CustomFormLabel>
                                        
                                        <FileUploadField accept={".pdf,.jpeg,.jpg,.rar,.zip"} formik={formik} style={{ minWidth: 300, padding: "0 8px 0 0" }} validationName={"otherCertificate"} />
                                    </Box>
                                </Box>
                            {/* } */}
                        </Stack>
                        <Divider />
                        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", flexDirection: { xs: "column", md: "row" }, gap: 2, }}>

                            <FormControl>
                                <FormGroup >
                                    <FormControlLabel control={<Checkbox checked={checked} onChange={
                                        (e) => {
                                            setChecked(e.target.checked);
                                        }
                                    } />} label="Declaration: The above filled information is correct and verified by me" />
                                </FormGroup>
                            </FormControl>


                            <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                                <Button variant="contained" type="reset" size="medium" color="secondary" sx={{ py: .51 }}>
                                    Reset
                                </Button>
                                <Button onClick={() => handleCheckValidation()} variant="contained" type="button" disabled={!checked}>
                                    Submit
                                </Button>

                            </Box>
                            <Dialog

                                open={dialog}
                                onClose={() => setDialog(false)}
                                aria-labelledby="alert-dialog-title"
                                aria-describedby="alert-dialog-description"
                            >

                                <DialogTitle id="alert-dialog-title">
                                    {"Request Submit confirmation?"}
                                </DialogTitle>
                                <DialogContent>
                                    <DialogContentText id="alert-dialog-description">
                                        Are you sure you want to submit your request?
                                    </DialogContentText>
                                </DialogContent>
                                <DialogActions >
                                    <Button color="error" onClick={() => setDialog(false)}>No</Button>
                                    <Button onClick={() => { formik.submitForm(); setDialog(false) }

                                    } autoFocus>
                                        Yes
                                    </Button>
                                </DialogActions>
                            </Dialog>
                            <Snackbar
                                open={response}
                                autoHideDuration={4000}
                                onClose={() => setResponse(false)}
                                anchorOrigin={{ vertical: "top", horizontal: "center" }}
                            >
                                <Alert
                                    onClose={() => setResponse(false)}
                                    severity={message?.status === "success" ? `success` : `error`}
                                    sx={{ width: "100%" }}
                                >
                                    {message?.message ?? "Something went wrong"}
                                </Alert>
                            </Snackbar>

                        </Box>

                    </form>
                </FormikProvider>}
        </Box>
    )
}

export default NewRequest
