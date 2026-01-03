import { Alert, Autocomplete, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, LinearProgress, RadioGroup, Snackbar, TextField, Tooltip, useMediaQuery, useTheme } from "@mui/material";
import RegistrationCampCard from "./RegistrationCampCard";
import React, { use, useEffect, useRef, useState } from "react";
import RegistrationCampTable from "./RegistrationCampTable";
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/studentcampregistration/commonGetAPIs";
import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import Loading from "@/app/loading";
import { SubmitCampRegisterRequest } from "@/app/actions/StudentAccounts/studentcampregistration/submitCampRegisterRequest";
import { set } from "lodash";
import { send } from "process";
import CommonSearchBox from "../CommonComponents/CommonSearchBox";


export type Camp = {
    CampCoach: string;
    CampDescription: string;
    CampEndDate: string; // format: "24 Mar 2025"
    CampId: number;
    CampRegister: number;
    CampStartDate: string; // format: "13 Mar 2025"
    CampType: string;
    EventGameName: string;
    LastDateRegistration?: string; // format: "13 Mar 2025"
    Name: string;
    ScholarshipType: string;
};

// const dummyData = [
//     {
//         name: "Football Camp",
//         desc: "Intensive pre-season training camp for young athletes.",
//         startDate: "12-06-2025 ",
//         endDate: "26-06-2025",
//         coach: "Rohan Kumar",
//         scholarship: "Pre Competition Camp",
//         campType: "Sports",
//         event: "Football",
//         regDate: "10-06-2025",
//     },
//     {
//         name: "Cricket Summer Camp",
//         desc: "Specialized batting & bowling practice sessions.",
//         startDate: "01-07-2025",
//         endDate: "15-07-2025",
//         coach: "Amit Sharma",
//         scholarship: "Talent Hunt",
//         campType: "Sports",
//         event: "Cricket",
//         regDate: "25-06-2025",
//     },
//     {
//         name: "Athletics Camp",
//         desc: "Track & field preparation for state-level competitions.",
//         startDate: "05-08-2025",
//         endDate: "18-08-2025",
//         coach: "Sneha Kapoor",
//         scholarship: "Merit Based",
//         campType: "Sports",
//         event: "Athletics",
//         regDate: "28-07-2025",
//     },
//     {
//         name: "Athletics Camp",
//         desc: "Track & field preparation for state-level competitions.",
//         startDate: "05-08-2025",
//         endDate: "18-08-2025",
//         coach: "Sneha Kapoor",
//         scholarship: "Merit Based",
//         campType: "Sports",
//         event: "Athletics",
//         regDate: "28-07-2025",
//     },
//     {
//         name: "Athletics Camp",
//         desc: "Track & field preparation for state-level competitions.",
//         startDate: "05-08-2025",
//         endDate: "18-08-2025",
//         coach: "Sneha Kapoor",
//         scholarship: "Merit Based",
//         campType: "Sports",
//         event: "Athletics",
//         regDate: "28-07-2025",
//     },
// ]

const Register = ({ registrationNumber }: { registrationNumber: number }) => {

    const theme = useTheme();
    const xs = useMediaQuery(theme.breakpoints.down('sm'));

    const [camps, setCamps] = React.useState<Camp[]>([]);
    const [searchCamps, setSearchCamps] = React.useState<Camp[]>([]);
    const [selecteditems, setSelectedItems] = React.useState<Set<number>>(new Set());
    const isDataFetched = React.useRef(false);
    const [loading, setLoading] = useState(false);
    console.log(selecteditems);
    const { data: session } = useSession();


    const [dialogOpen, setDialogOpen] = useState(false);
    const [sendingOpen, setSendingOpen] = useState(false);
    const [responseMsgOpen, setResponseMsgOpen]= useState(false);
    const [onSubmitMessage,setOnSubmitMessage]=useState<any>();


    const fetchAllCamps = async (registerationNumber: number) => {
        setLoading(true);
        if (isDataFetched.current) return;

        const formData = {
            VId: registerationNumber
        }

        try {
            if (!session?.user?.token) throw new Error("Session token is missing");
            const response = await CommonGetAPIs(formData, "BindScholarshipCampsForStudents");
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            setCamps(parsedData);
            setSearchCamps(parsedData);
        } catch (error) {
            console.error("Error fetching camp data:", error);
        } finally {
            isDataFetched.current = true;
            setLoading(false)
        }
    }

    const dummySubmit = async () => {
        const setTime = new Promise((resolve) => {
            setTimeout(() => {
                resolve("done")
            }, 5000)
        })
        return setTime
    }
    const handleSubmitRequest = async (registrationNumber: number) => {
         setDialogOpen(false)
        setSendingOpen(true);
        const XMLFormofSelectedCamps = Array.from(selecteditems).map((id) => `<StudentCamps><CampId>${id}</CampId></StudentCamps>`).join("");
        const fullXMLString = `<DocumentElement>${XMLFormofSelectedCamps}</DocumentElement>`;
        console.log((fullXMLString).toString())

        const formData = {
            VId: 12419564,
            InputData: {
                ScholarshipXml: (fullXMLString).toString()
            }
        }

        try {
            // await dummySubmit()
            if (!session?.user?.token) throw new Error("Session token is missing");
            const response = await SubmitCampRegisterRequest(formData);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
             if(parsedData[0]?.status==1){
                setOnSubmitMessage({status:"success", message:"Request submitted successfully"});
            }
            else{
                setOnSubmitMessage({status:"error",message:"failed to submit request"});
            }
        } catch (error) {
            console.error("Error fetching camp data:", error);
        } finally {
            setSendingOpen(false);

           
            setResponseMsgOpen(true);
            setSelectedItems(new Set());
        }



    }


    const handleDialogClose = () => {
        setDialogOpen(false)
    }

    useEffect(() => {

        fetchAllCamps(registrationNumber);

    }, [registrationNumber]);



    return (
        <Box sx={{ p: { xs: 1, sm: 4 }, bgcolor: "background.paper", borderRadius: 3, width: "100%", height: "fit-content", display: "flex", flexWrap: "wrap", gap: 3 }}>


           
            {loading ? <Loading /> : (
                <>
                <CommonSearchBox wholeValue={camps} setSearchItems={ setSearchCamps} placeHolder="Search  Event / Game , coach , all...."/>

                 

                    {xs ? <FormControl sx={{ width: "100%" }}>
                        <RadioGroup row
                            aria-labelledby="demo-radio-buttons-group-label"
                            defaultValue="female"
                            name="radio-buttons-group"
                            sx={{ width: "100%", display: "flex", flexWrap: "wrap", gap: 5, justifyContent: "space-around" }}
                        >
                            {
                                searchCamps.map((row, index) => (
                                    <RegistrationCampCard key={index} row={row} index={index + 1} selecteditems={selecteditems} setSelectedItems={setSelectedItems} useFor="register" />
                                ))
                            }

                        </RadioGroup>
                    </FormControl> :



                        <RegistrationCampTable sendingOpen={sendingOpen} selecteditems={selecteditems} setSelectedItems={setSelectedItems} allCamps={searchCamps} />}

                    <Box sx={{ width: "100%", display: "flex", justifyContent: "center", mt: 3 }}>
                        <Tooltip title={selecteditems.size === 0 ? "Select at least one camp to proceed" : ""} arrow>
                            <span>
                                <Button onClick={() => setDialogOpen(true)} disabled={selecteditems.size === 0 || sendingOpen} variant="contained" sx={{ bgcolor: theme.palette.primary.main }} >Proceed to Register </Button>
                            </span>
                        </Tooltip>
                        <Dialog
                           
                            open={dialogOpen}
                            onClose={handleDialogClose}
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
                                <Button disabled={sendingOpen} color="error" onClick={handleDialogClose}>No</Button>
                                <Button disabled={sendingOpen} onClick={() => handleSubmitRequest(registrationNumber)} autoFocus>
                                    Yes
                                </Button>
                            </DialogActions>
                        </Dialog>
                        <Snackbar
                            open={responseMsgOpen}
                            autoHideDuration={4000}
                            onClose={() => setResponseMsgOpen(false)}
                            anchorOrigin={{ vertical: "top", horizontal: "center" }}
                        >
                            <Alert
                                onClose={() => setResponseMsgOpen(false)}
                                severity={onSubmitMessage?.status === "success" ? `success` : `error`}
                                sx={{ width: "100%" }}
                            >
                                {onSubmitMessage?.message ?? "Something went wrong"}
                            </Alert>
                        </Snackbar>

                    </Box>





                </>
            )}
        </Box>
    );
}
export default Register;

{/* <DocumentElement>
    <StudentCamps>
        <CampId>239</CampId>
    </StudentCamps>
    <StudentCamps>
        <CampId>240</CampId>
    </StudentCamps>
    <StudentCamps>
        <CampId>236</CampId>
    </StudentCamps>
</DocumentElement> */}