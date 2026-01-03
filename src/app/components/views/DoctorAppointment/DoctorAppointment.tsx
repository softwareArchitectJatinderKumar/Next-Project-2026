"use client";
import { getDoctorDetails, getDoctorTimeSlot, postDoctorAppointment } from "@/app/actions/DoctorAppointmentActions/DoctorAppAction";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";

import { keyframes } from "@emotion/react";
import {
    AccessTime,
    ArrowBack,
    ArrowForward,
    Assignment,
    CalendarMonth,
    Category,
    CheckCircle,
    LocalHospital,
    Notes,
    Person,
    RestartAlt,
    Save,
    Schedule
} from "@mui/icons-material";
import { Icon } from "@iconify/react";
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Chip,
    Container,
    Dialog,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Grid,

    Paper,
    Snackbar,
    Step,
    StepLabel,
    Stepper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography,
    alpha,
    useMediaQuery,
    useTheme
} from "@mui/material";
import { DatePicker, LocalizationProvider, PickersDay, PickerValidDate } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useSession } from "next-auth/react";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";
import CardContainer from "../AcademicViews/Templates/CardContainer";



interface TimeSlotCardProps {
    slot: string;
    selected: boolean;
    onClick: (id: string) => void;
    bookedStatus: boolean;
}
interface DoctorCardProps {
    doctor: SubCategoryListProps
    selected: boolean;
    onClick: (id: string) => void;
}
interface MasterCategoryListProps {
    specialization: string;
}
interface DoctorSchedule {
    day: string;
    id: number;
    doctorId: number;
    degree: string;
    doctorName: string;
    fromTime: string;
    forDate: string;
    toDate: string;
    avgTime: string;
    entryDate: string;
    toTime: string;
}
interface SubCategoryListProps {
    docId: string;
    docName: string;
    speciality: string;
    schedule: DoctorSchedule[];
}
interface TimeSlotListProps {
    timeslot: string;
    slot_start: string;
    slot_end: string;
    bookedStatus: boolean;
}

interface Appointment {
    typeApp: string;
    doctorName: string;
    appDate: string;
    slot: string;
    specialization: string;
    title?: string;
}

interface MyPickersDayProps {
    day: Date;
    outsideCurrentMonth?: boolean;
    selected?: boolean;
    disabled?: boolean;
    // allow any other props PickersDay might pass
    [key: string]: any;
}
const DoctorAppointment = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
    const { data: session } = useSession();
    const router = useRouter();
    // State management
    const [activeStep, setActiveStep] = useState(0);
    const [masterCategory, setMasterCategory] = useState<string>("");
    const [masterCategoriesList, setMasterCategoriesList] = useState<MasterCategoryListProps[]>([]);
    const [doctorId, setDoctorId] = useState<string>("");
    const [doctorName, setDoctorName] = useState<string>("");
    const [subCategoriesList, setSubCategoriesList] = useState<SubCategoryListProps[]>([]);
    const [appointmentDate, setAppointmentDate] = useState<Date | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<TimeSlotListProps>();
    const [timeSlots, setTimeSlots] = useState<TimeSlotListProps[]>([]);
    const [description, setDescription] = useState("");
    // const [name, setName] = useState(userData.name);
    // const [verificationId, setVerificationId] = useState(userData.verificationId);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [showError, setShowError] = useState(false);
    const [AppointmentReport, setAppointmentReport] = useState<Appointment[]>([]);
    const [upcoming, setUpcomingApp] = useState<Appointment[]>([]);
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);


    useEffect(() => {
        if (masterCategory !== "") {
            handleNext();
        }
    }, [masterCategory]);

    useEffect(() => {
        const fetchCategories = async () => {
            // const data = await getDoctorDetails("GetDoctorCategories")
            let payload = {}
            let databody = {};
            // if (specialization) {
            //     databody = { specialization }
            // }
        //    console.log('Session is',JSON.stringify(session));
            payload = {
                "routeKey": "academic.DoctorCategories",
                "method": "Post",
                "body": databody,
                "IsFormData": false,
                "IsQueryString": false
            }
            if (!session?.user?.token) {
                //router.replace('https://ums.lpu.in/lpuums/');
                throw new Error("Token is undefined");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);

            // Encrypt the data
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await getDoctorDetails(Data, '');
            if (response.status === "success") {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setMasterCategoriesList(parsedData);
            }
        }

        const fetchDocAppList = async () => {

            let payload = {}
            let databody = {};
            debugger;
            payload = {
                "routeKey": "academic.StudentDoctorAppList",
                "method": "Post",
                "body": databody,
                "IsFormData": false,
                "IsQueryString": false
            }
            if (!session?.user?.token) {
              //  router.replace('https://ums.lpu.in/lpuums/');
                throw new Error("Token is undefined");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            debugger;
            // Encrypt the data
            const { Data } = encryptData(credentialsJson, splitValue[1]);
         //   console.log(JSON.stringify(session));
            const response = await getDoctorDetails(Data, '');
            if (response.status === "success") {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                //    console.log('App List is', JSON.stringify(parsedData));
                setAppointmentReport(parsedData);
             //   console.log(AppointmentReport.forEach(r => console.log("typeApp:", JSON.stringify(r.typeApp))));
                const upcomingAppointments = parsedData.filter(
                    (report: any) =>
                        report.typeApp &&
                        (report.typeApp ?? "").trim().toLowerCase() === "upcoming"
                );

                // console.log('upcoming app are', upcomingAppointments);

                setUpcomingApp(upcomingAppointments);
            }
        }
         if (session?.user?.token) {
        fetchCategories();
        fetchDocAppList();
         }

    }, [session])



    const fetchDoctorDetails = async () => {
        debugger;
        let payload = {}

        payload = {
            "routeKey": "academic.DoctorSchedule",
            "method": "Post",
            "body": {
                "specialization": masterCategory
            },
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
        const response = await getDoctorDetails(Data, '');
        if (response.status === "success") {
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(
                response.ApiData,
                splitValue[1]
            );
            const parsedData = JSON.parse(decryptedData);

            setSubCategoriesList(parsedData);

        }
    }

    const fetchDoctorAvailableSlots = async (date: string) => {
        if (!date) date = appointmentDate?.toISOString() || new Date().toISOString();
        //   console.log('Doctor Id is', doctorId);
        let payload = {}
        //  console.log(JSON.stringify(masterCategory));
        // let databody = { masterCategory };
        payload = {
            "routeKey": "academic.DoctorSlots",
            "method": "Post",
            "body": {
                "doctorid": doctorId,
                "dateinput": date
            },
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

        // const data = await getDoctorTimeSlot("GetDoctorsAvailableSlot", doctorId, "", date);
        const response = await getDoctorTimeSlot(Data);
        if (response.status === "success") {
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(
                response.ApiData,
                splitValue[1]
            );
            const parsedData = JSON.parse(decryptedData);
            setTimeSlots(parsedData);
        }
    }
    const handleChangeTimeSlot = (slot: string) => {
        let slotSt =
            slot.split('to').map((time, index) => {
                const [hours, minutes] = time.trim().split(':');
                const hour = parseInt(hours, 10);
                const ampm = hour >= 12 ? 'PM' : 'AM';
                const hour12 = hour % 12 || 12;
                return ` ${hour12}:${minutes} ${ampm} `;
            }).join('to');
        // console.log("Time Slot", slotSt);
        setSelectedSlot({
            timeslot: slotSt,
            slot_start: slot.split('to')[0].trim(),
            slot_end: slot.split('to')[1].trim(),
            bookedStatus: false
        });
    }

    // Animation keyframes
    const fadeIn = keyframes`
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    `;

    const pulse = keyframes`
        0% { transform: scale(1) }
        50% { transform: scale(1.05) }
        100% { transform: scale(1) }
    `;

    // Validate each step 
    const validateCurrentStep = (idx?: string) => {
        switch (activeStep) {
            case 0:
                return !!masterCategory;
            case 1:
                return !!doctorId;
            case 2:
                return !!appointmentDate && !!idx;
            case 3:
                return !!description;
            default:
                return false;
        }
    };

    // Handle form reset
    const handleReset = () => {
        setMasterCategory("");
        setDoctorId("");
        setAppointmentDate(null);
        setSelectedSlot({
            timeslot: "",
            slot_start: "",
            slot_end: "",
            bookedStatus: false
        });
        setDescription("");
        setActiveStep(0);
        setShowError(false);
    };

    // Handle form submission
    const handleSubmit = async () => {
        if (!masterCategory || !doctorId || !appointmentDate || !selectedSlot?.timeslot) {
            setShowError(true);
            return;
        }
        const date = convertDateToString(appointmentDate);
        // console.log("Form submitted with data:", {
        //     masterCategory,
        //     doctorId,
        //     appointmentDate: date,
        //     selectedSlot,
        //     description,
        //     doctorName
        // });

        setIsSubmitting(true);

        try {

            let payload = {}
            //  console.log(JSON.stringify(masterCategory));
            // let databody = { masterCategory };
            payload = {
                "routeKey": "academic.DoctorAppointmentReg",
                "method": "Post",
                "body": {
                    "name": name,
                    "docid": doctorId,
                    "slot": selectedSlot?.timeslot,
                    "desc": description,
                    "appdate": date!,
                    "timefrom": selectedSlot?.slot_start,
                    "timeto": selectedSlot?.slot_end,
                    "docname": doctorName,
                },
                "IsFormData": false,
                "IsQueryString": false
            }
            if (!session?.user?.token) {
                throw new Error("Token is undefined");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);

            //  console.log('Payload is',JSON.stringify(payload));
            // Encrypt the data
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            // const res = await postDoctorAppointment("PostDoctorsAppointment",
            //     verificationId,
            //     name,
            //     doctorId,
            //     selectedSlot?.timeslot,
            //     description,
            //     date!,
            //     selectedSlot?.slot_start,
            //     selectedSlot?.slot_end,
            //     doctorName,
            // );
            const response = await postDoctorAppointment(Data);
            //  console.log(response);
            if (response.status === "success") {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                //   console.log("Appointment Response", parsedData);
                setSuccessMessage(parsedData[0].message);

                router.refresh();
            }
        } catch (error) {
            console.error("Error booking appointment:", error);
            setShowError(true);
            setSuccessMessage("");
            setSubmitSuccess(false);
            setIsSubmitting(false);
            return;
        }

        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitSuccess(true);
            setTimeout(() => {
                setSubmitSuccess(false);
                setSuccessMessage("");
            }, 3000);
        }, 1500);
    };

    // Handle next step 
    const handleNext = (idx?: string) => {
        // if (validateCurrentStep(idx!)) {
        if (activeStep === 0) {
            if (masterCategory != "") {
                fetchDoctorDetails();
                setActiveStep((prevActiveStep) => prevActiveStep + 1);
                setShowError(false);
            }
        }
        else {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
            setShowError(false);
        }


        // } else {
        //   setShowError(true);
        //}
    };

    // Handle back step
    const handleBack = () => {
        if (activeStep === 1) {
            setMasterCategory("");

        }
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
        setShowError(false);
    };
    // useEffect(() => {
    //     if (masterCategory) {
    //         handleDoctorSelect(masterCategory);
    //     }
    // }, [masterCategory]);
    // const handleDoctorSelect = (category: string) => {
    //     alert(category); // will show the correct value on first click now
    //     alert(masterCategory);
    //     handleNext();
    // };

    // Handle stepper click to go to specific step
    const handleStepClick = (index: number) => {
        // Allow going backward freely, but validate steps for going forward
        if (index < activeStep) {
            setActiveStep(index);
            setShowError(false);
        } else if (index > activeStep) {
            // Validate all steps up to the current one before allowing to jump ahead
            let canProceed = true;
            for (let i = 0; i <= activeStep; i++) {
                switch (i) {
                    case 0:
                        if (!masterCategory) canProceed = false;
                        break;
                    case 1:
                        if (!doctorId) canProceed = false;
                        break;
                    case 2:
                        if (!appointmentDate || !selectedSlot?.timeslot) canProceed = false;
                        break;
                }
                if (!canProceed) break;
            }

            if (canProceed) {
                setActiveStep(index);
                setShowError(false);
            } else {
                setShowError(true);
            }
        }
    };

    const convertDateToString = (date: Date | null) => {
        if (!date) return null;
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    const handleDateChange = (newValue: Date | null) => {
        const date = convertDateToString(newValue);
        // console.log('Date is', date);
        if (date) {
            fetchDoctorAvailableSlots(date);
        }
        setAppointmentDate(newValue);
    }


    const CustomDay = (props: MyPickersDayProps) => {
        const theme = useTheme();
        const { day, outsideCurrentMonth = false, ...other } = props;

     //   console.log('')
        // ✅ check if it's Monday
        const isMonday = day.getDay() === 1;
        const selectedDoctor = subCategoriesList.find(doc => doc.docId.toString() === doctorId);
        const availableDays = selectedDoctor?.schedule.map(slot => slot.day.toLowerCase()) || [];
        const dayName = day
            .toLocaleDateString("en-US", { weekday: "long" })
            .toLowerCase();

        // ✅ Check if this day exists in the doctor's available schedule
        const isAvailable = availableDays.includes(dayName);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const isPast = day < today;
        //console.log('Avaibale days are', availableDays);
          const isEnabled = isAvailable && !isPast;

        return (
            <Tooltip title={isEnabled ? "Doctor Available" : ""}>
                <span>
                    <PickersDay
                        onDaySelect={function (day: PickerValidDate): void {
                            throw new Error("Function not implemented.");
                        }} isFirstVisibleCell={false} isLastVisibleCell={false} {...other}  
                        day={day}
                        outsideCurrentMonth={outsideCurrentMonth}  
                         disabled={!isEnabled} 
                        sx={{
                            ...(isEnabled && {
                                backgroundColor: alpha(theme.palette.success.main, 0.15),
                                color: theme.palette.success.main,
                                fontWeight: 600,
                                borderRadius: "8px",
                                "&:hover": {
                                    backgroundColor: alpha(theme.palette.success.main, 0.3),
                                },
                            }),
                        }} />
                </span>
            </Tooltip>
        );
    };
    // Doctor Card Component
    const DoctorCard = ({ doctor, selected, onClick }: DoctorCardProps) => (
        <Card
            onClick={() => { onClick(doctor.docId.toString()); setDoctorName(doctor.docName) }}
            elevation={selected ? 3 : 1}
            sx={{
                mb: 2,
                cursor: 'pointer',
                borderRadius: 2,
                transition: 'all 0.3s ease',
                
                transform: selected ? 'scale(1.02)' : 'scale(1)',
                border: selected ? `2px solid ${theme.palette.primary.main}` : 'none',
                '&:hover': {
                    boxShadow: theme.shadows[6],
                    transform: 'scale(1.02)',
                }
            }}
        >
            <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar
                        sx={{
                            bgcolor: selected ? theme.palette.primary.main : alpha(theme.palette.primary.main, 0.7),
                            width: { xs: 40, sm: 50 },
                            height: { xs: 40, sm: 50 },
                            mr: { xs: 1, sm: 2 }
                        }}
                    >
                        {doctor.docName.charAt(0)}
                    </Avatar>
                    <Box>
                        <Typography variant="h6" sx={{
                            fontWeight: 600,
                            color: selected ? theme.palette.primary.main : 'inherit',
                            fontSize: { xs: '1rem', sm: '1.25rem' }
                        }}>
                            {doctor.docName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {doctor.speciality}
                        </Typography>
                    </Box>
                </Box>

                {/* Doctor Availability */}
                {selected && (
                    <>
                        {
                            doctor.schedule.length > 0 ? (
                                <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${alpha(theme.palette.divider, 0.6)}` }}>
                                    <Typography variant="subtitle2" sx={{
                                        mb: 1,
                                        fontWeight: 600,
                                        color: theme.palette.primary.main,
                                        display: 'flex',
                                        alignItems: 'center',
                                        fontSize: { xs: '0.85rem', sm: '0.9rem' }
                                    }}>
                                        <Schedule fontSize="small" sx={{ mr: 0.5 }} /> Available Schedule
                                    </Typography>
                                    <TableContainer
                                        component={Paper}
                                        elevation={0}
                                        sx={{
                                            backgroundColor: alpha(theme.palette.background.default, 0.5),
                                            maxWidth: '100%',
                                            overflowX: 'auto'
                                        }}
                                    >
                                        <Table size={isSmall ? "small" : "medium"}>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>Day</TableCell>
                                                    <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>From</TableCell>
                                                    <TableCell sx={{ fontWeight: 600, fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>To</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {
                                                    doctor.schedule.map((slot: DoctorSchedule, index: number) => (
                                                        <TableRow key={index}>
                                                            <TableCell sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>{slot.day}</TableCell>
                                                            <TableCell sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
                                                                {slot.fromTime ?
                                                                    (() => {
                                                                        const [hours, minutes] = slot.fromTime.split(':');
                                                                        const hour = parseInt(hours, 10);
                                                                        const ampm = hour >= 12 ? 'PM' : 'AM';
                                                                        const hour12 = hour % 12 || 12;
                                                                        return `${hour12}:${minutes} ${ampm}`;
                                                                    })()
                                                                    : 'N/A'
                                                                }
                                                            </TableCell>
                                                            <TableCell sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}>
                                                                {slot.toTime ?
                                                                    (() => {
                                                                        const [hours, minutes] = slot.toTime.split(':');
                                                                        const hour = parseInt(hours, 10);
                                                                        const ampm = hour >= 12 ? 'PM' : 'AM';
                                                                        const hour12 = hour % 12 || 12;
                                                                        return `${hour12}:${minutes} ${ampm}`;
                                                                    })()
                                                                    : 'N/A'
                                                                }
                                                            </TableCell>
                                                        </TableRow>
                                                    ))
                                                }
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Box>
                            ) : (
                                <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${alpha(theme.palette.divider, 0.6)}` }}>
                                    <Typography variant="body2" color="text.secondary">
                                        No schedule available for this doctor.
                                    </Typography>
                                </Box>
                            )
                        }
                    </>
                )}
            </CardContent>
        </Card>
    );

    // Time Slot Card Component
    const TimeSlotCard = ({ slot, selected, onClick, bookedStatus }: TimeSlotCardProps) => (
        <Chip
            // onClick={() => !bookedStatus && onClick(slot)}
            clickable
            onClick={() => {
                if (!bookedStatus) {
                    alert("This slot is already booked!");
                } else {
                    onClick(slot);
                }
            }}
            // onClick={() => !bookedStatus && onClick(slot)}

            label={
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    px: { xs: 0.25, sm: 0.5, md: 1 },
                    width: '100%',
                    justifyContent: 'center'
                }}>
                    <AccessTime
                        fontSize="small"
                        sx={{
                            mr: { xs: 0.5, sm: 0.75, md: 1 },
                            fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' }
                        }}
                    />
                    <Typography
                        variant="body2"
                        sx={{
                            fontWeight: selected ? 600 : 400,
                            fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.85rem' },
                            // whiteSpace: 'nowrap',
                            // overflow: 'hidden',
                            // textOverflow: 'ellipsis'
                        }}
                    >
                        {
                            slot.split('to').map((time, index) => {
                                const [hours, minutes] = time.trim().split(':');
                                const hour = parseInt(hours, 10);
                                const ampm = hour >= 12 ? 'PM' : 'AM';
                                const hour12 = hour % 12 || 12;
                                return ` ${hour12}:${minutes} ${ampm} `;
                            })
                        }
                    </Typography>
                </Box>
            }
            variant={selected ? "filled" : "outlined"}
            sx={{
                m: { xs: 0.25, sm: 0.4, md: 0.5 },
                p: { xs: 0.5, sm: 0.6, md: 0.75 },
                height: 'auto',
                width: '100%',
                maxWidth: '100%',
                //cursor: bookedStatus ? 'not-allowed' : 'pointer',
                opacity: bookedStatus ? 0.7 : 1,
                transition: 'all 0.3s ease',
                transform: selected ? 'scale(1.05)' : 'scale(1)',
                '&:hover': {
                    transform: bookedStatus ? 'scale(1)' : 'scale(1.05)',
                },
                '& .MuiChip-label': {
                    px: { xs: 0.5, sm: 0.75, md: 1 },
                    width: '100%',
                    display: 'block',
                    whiteSpace: 'normal',  // Allow wrapping
                    //wordBreak: 'break-word' // Force long strings to wrap if needed
                }
            }}
            icon={bookedStatus ?
                <Box sx={{
                    ml: { xs: -0.25, sm: -0.35, md: -0.5 },
                    width: { xs: 8, sm: 10, md: 12 },
                    height: { xs: 8, sm: 10, md: 12 },
                    borderRadius: '50%',
                    bgcolor: 'error.main'
                }} /> :
                selected ?
                    <Box sx={{
                        ml: { xs: -0.25, sm: -0.35, md: -0.5 },
                        width: { xs: 8, sm: 10, md: 12 },
                        height: { xs: 8, sm: 10, md: 12 },
                        borderRadius: '50%',
                        bgcolor: 'primary.main'
                    }} /> :
                    <Box sx={{
                        ml: { xs: -0.25, sm: -0.35, md: -0.5 },
                        width: { xs: 8, sm: 10, md: 12 },
                        height: { xs: 8, sm: 10, md: 12 },
                        borderRadius: '50%',
                        bgcolor: 'success.main'
                    }} />
            }
        />
    );


    // Steps for the appointment process
    const steps = [
        {
            label: 'Select Department',
            icon: <Category />,
            content: (
                <>
                    {
                        masterCategoriesList.length > 0 ? (<Box sx={{ mt: 2 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Choose the department you want to make an appointment with
                            </Typography>
                            <Grid container spacing={isSmall ? 1 : 2}>
                                {masterCategoriesList.map((category, idx) => (
                                    <Grid size={{ xs: 6, sm: 4, md: 3 }} key={idx}>
                                        <Card
                                            // onClick={() => setMasterCategory(category.specialization.toString())

                                            // }
                                            onClick={() => {
                                                setMasterCategory(category.specialization.toString()); // First action
                                                handleNext(); // Second action
                                            }}
                                            elevation={masterCategory === category.specialization.toString() ? 3 : 1}
                                            sx={{
                                                height: '100%',
                                                cursor: 'pointer',
                                                borderRadius: 2,
                                                transition: 'all 0.3s ease',
                                                background: theme.palette.primary.light,
                                                //  color: theme.palette.primary.light,
                                                transform: masterCategory === category.specialization.toString() ? 'scale(1.05)' : 'scale(1)',
                                                border: masterCategory === category.specialization.toString() ? `2px solid ${theme.palette.primary.main}` : 'none',
                                                '&:hover': {
                                                    boxShadow: theme.shadows[3],
                                                    transform: 'scale(1.05)',
                                                },
                                            }}
                                        >
                                            <CardContent sx={{
                                                p: { xs: 1, sm: 1.5 },
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                height: '100%',
                                                textAlign: 'center'
                                            }}>
                                                <LocalHospital
                                                    sx={{
                                                        fontSize: { xs: 24, sm: 28 },
                                                        mb: 0.5,
                                                        color: masterCategory === category.specialization.toString() ? theme.palette.primary.light : alpha(theme.palette.text.primary, 0.6)
                                                    }}
                                                />
                                                <Typography variant="subtitle1" sx={{
                                                    fontWeight: masterCategory === category.specialization.toString() ? 600 : 500,
                                                    fontSize: { xs: '0.75rem', sm: '0.9rem' }
                                                }}>
                                                    {category.specialization}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>

                            {showError && !masterCategory && (
                                <Alert severity="error" sx={{ mt: 2 }}>
                                    Please select a department before continuing
                                </Alert>
                            )}
                        </Box>) : (
                            <Typography variant="body2" color="error" sx={{ mb: 2 }}>
                                No departments available. Please contact support.
                            </Typography>
                        )
                    }
                </>
            ),
        },
        {
            label: 'Select Doctor',
            icon: <Person />,
            content: (
                <>
                    {
                        subCategoriesList.length > 0 ? (
                            <Box sx={{ mt: 2 }}>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                    Choose a doctor from the available specialists
                                </Typography>
                                <Box
                                    sx={{
                                        mt: 2,                                        
                                        maxHeight: 500, // Adjust height as needed
                                        overflowY: "auto", // Enables vertical scrolling
                                        paddingRight: 1, // For scrollbar space
                                    }}
                                >
                                    {
                                        subCategoriesList.map((doctor) => (

                                            <DoctorCard
                                                key={doctor.docId}
                                                doctor={doctor}
                                                selected={doctorId === doctor.docId.toString()}
                                                onClick={(id: string) => {
                                                    //    console.log("Clicked doctor id:", id);
                                                    setDoctorId(id)
                                                }}
                                            />
                                        ))
                                    }
                                </Box>
                                {showError && !doctorId && (
                                    <Alert severity="error" sx={{ mt: 2 }}>
                                        Please select a doctor before continuing
                                    </Alert>
                                )}
                            </Box>
                        ) : (
                            <Typography variant="body2" color="error" sx={{ mb: 2 }}>
                                No doctors available for the selected department. Please select another department.
                            </Typography>
                        )
                    }
                </>
            ),
        },
        {
            label: 'Select Date & Time',
            icon: <Schedule />,
            content: (
                <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Choose your preferred date and time slot
                    </Typography>

                    {/* Doctor Schedule Information */}
                    {doctorId && (
                        <Paper
                            elevation={1}
                            sx={{
                                p: { xs: 2, sm: 3 },
                                mb: 3,
                                borderRadius: 2,
                                border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                                backgroundColor: alpha(theme.palette.primary.main, 0.05),
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <CalendarMonth color="primary" sx={{ mr: 1.5 }} />
                                <Typography variant="h6" sx={{
                                    fontWeight: 600,
                                    color: theme.palette.primary.main,
                                    fontSize: { xs: '1.1rem', sm: '1.25rem' }
                                }}>
                                    Doctor's Schedule
                                </Typography>
                            </Box>
                            <TableContainer
                                component={Paper}
                                elevation={0}
                                sx={{
                                    backgroundColor: 'white',
                                    maxWidth: '100%',
                                    overflowX: 'auto'
                                }}
                            >
                                <Table size={isSmall ? "small" : "medium"}>
                                    <TableHead>
                                        <TableRow sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.1) }}>
                                            <TableCell sx={{
                                                fontWeight: 600,
                                                fontSize: { xs: '0.85rem', sm: '1rem' },
                                                whiteSpace: 'nowrap'
                                            }}>
                                                Day
                                            </TableCell>
                                            <TableCell sx={{
                                                fontWeight: 600,
                                                fontSize: { xs: '0.85rem', sm: '1rem' },
                                                whiteSpace: 'nowrap'
                                            }}>
                                                From Time
                                            </TableCell>
                                            <TableCell sx={{
                                                fontWeight: 600,
                                                fontSize: { xs: '0.85rem', sm: '1rem' },
                                                whiteSpace: 'nowrap'
                                            }}>
                                                To Time
                                            </TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {subCategoriesList.find(doc => doc.docId.toString() === doctorId)?.schedule.map((slot, index) => (
                                            <TableRow key={index}>
                                                <TableCell sx={{
                                                    fontSize: { xs: '0.8rem', sm: '0.95rem' },
                                                    whiteSpace: 'nowrap'
                                                }}>
                                                    {slot.day}
                                                </TableCell>
                                                <TableCell sx={{
                                                    fontSize: { xs: '0.8rem', sm: '0.95rem' },
                                                    color: theme.palette.primary.main,
                                                    whiteSpace: 'nowrap'
                                                }}>
                                                    {slot.fromTime ?
                                                        (() => {
                                                            const [hours, minutes] = slot.fromTime.split(':');
                                                            const hour = parseInt(hours, 10);
                                                            const ampm = hour >= 12 ? 'PM' : 'AM';
                                                            const hour12 = hour % 12 || 12;
                                                            return `${hour12}:${minutes} ${ampm}`;
                                                        })()
                                                        : 'N/A'
                                                    }
                                                </TableCell>
                                                <TableCell sx={{
                                                    fontSize: { xs: '0.8rem', sm: '0.95rem' },
                                                    color: theme.palette.primary.main,
                                                    whiteSpace: 'nowrap'
                                                }}>
                                                    {slot.toTime ?
                                                        (() => {
                                                            const [hours, minutes] = slot.toTime.split(':');
                                                            const hour = parseInt(hours, 10);
                                                            const ampm = hour >= 12 ? 'PM' : 'AM';
                                                            const hour12 = hour % 12 || 12;
                                                            return `${hour12}:${minutes} ${ampm}`;
                                                        })()
                                                        : 'N/A'
                                                    }
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Typography variant="body2" sx={{
                                mt: 2,
                                fontStyle: 'italic',
                                color: 'text.secondary',
                                fontSize: { xs: '0.75rem', sm: '0.85rem' }
                            }}>
                                Please choose a date and time slot based on doctor's availability
                            </Typography>
                        </Paper>
                    )}

                    <Paper elevation={0} sx={{
                        p: { xs: 2, sm: 3 },
                        mb: 3,
                        backgroundColor: alpha(theme.palette.background.default, 0.5),
                        borderRadius: 2
                    }}>
                        <Typography variant="subtitle1" sx={{
                            mb: 2,
                            fontWeight: 600,
                            color: theme.palette.primary.main,
                            fontSize: { xs: '0.95rem', sm: '1.1rem' }
                        }}>
                            Select Date
                        </Typography>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DatePicker
                                label="Appointment Date"
                                value={appointmentDate}
                                onChange={(newValue) => handleDateChange(newValue)}
                                disablePast
                                slots={{
                                    day: CustomDay, // ✅ replaces renderDay
                                }}
                                slotProps={{
                                    textField: {
                                        fullWidth: true,
                                        variant: 'outlined',
                                        size: isSmall ? "small" : "medium",
                                        sx: {
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: 2,
                                            }
                                        }
                                    }
                                }}
                            />
                        </LocalizationProvider>

                    </Paper>

                    <Paper elevation={0} sx={{
                        p: { xs: 2, sm: 3 },
                        backgroundColor: alpha(theme.palette.background.default, 0.5),
                        borderRadius: 2
                    }}>
                        <Typography variant="subtitle1" sx={{
                            mb: 2,
                            fontWeight: 600,
                            color: theme.palette.primary.main,
                            fontSize: { xs: '0.95rem', sm: '1.1rem' }
                        }}>
                            Select Time Slot
                        </Typography>
                        {/* old implementation */}
                        {/* <Grid container spacing={isSmall ? 1 : 2}>
                            {timeSlots.map((slot, idx) => (
                                <Grid size={{ xs: 12, sm: 6 }} key={idx}>
                                    <TimeSlotCard
                                        slot={slot.Timeslot}
                                        selected={selectedSlot?.Timeslot === slot.Timeslot}
                                        bookedStatus={slot.BookedStatus}
                                        onClick={() => {
                                            if (slot.BookedStatus) return;
                                            setSelectedSlot(slot.Timeslot);

                                            handleNext(idx.toString());
                                            window.scrollTo({
                                                top: 30,
                                                behavior: 'smooth'
                                            });
                                        }}
                                    />
                                </Grid>
                            ))}
                        </Grid> */}
                        <Grid container spacing={isSmall ? 1 : 2}>
                            {timeSlots.map((slot, idx) => (
                                <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={idx}>
                                    <TimeSlotCard
                                        slot={slot.timeslot}
                                        selected={selectedSlot?.timeslot === slot.timeslot}
                                        bookedStatus={slot.bookedStatus}
                                        onClick={() => {
                                            // if (slot.bookedStatus) return;
                                            handleChangeTimeSlot(slot.timeslot);
                                            handleNext(idx.toString());
                                            window.scrollTo({
                                                top: 30,
                                                behavior: 'smooth'
                                            });
                                        }}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>

                    {showError && !(appointmentDate && selectedSlot?.timeslot) && (
                        <Alert severity="error" sx={{ mt: 2 }}>
                            Please select both a date and a time slot before continuing
                        </Alert>
                    )}
                </Box>
            ),
        },
        {
            label: 'Additional Details',
            icon: <Notes />,
            content: (
                <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Provide additional details for the appointment
                    </Typography>

                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Description of Issue"
                                variant="outlined"
                                multiline
                                rows={4}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Please describe your health issue or reason for appointment"
                                size={isSmall ? "small" : "medium"}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 2,
                                    }
                                }}
                            />
                        </Grid>
                    </Grid>
                </Box>
            ),
        },
    ];

    return (
      
        <CardContainer>
            <Paper
                elevation={3}
                sx={{
                    borderRadius: { xs: 1, sm: 1 },
                    overflow: "hidden",
                    background: `linear-gradient(180deg, ${alpha(
                        theme.palette.background.paper,
                        0.8
                    )} 0%, ${theme.palette.background.paper} 100%)`,
                    backdropFilter: "blur(20px)",// Continuing from the provided code...
                    boxShadow: theme.shadows[6],
                    mb: 4,
                }}
            >
                {/* Header */}
                <Box
                    sx={{
                        p: 4,
                        pb: 3,
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        color: 'white',
                        borderTopLeftRadius: 12,
                        borderTopRightRadius: 12,
                    }}
                >
                    <Typography
                        variant="h4"
                        align="center"
                        sx={{
                            fontWeight: 600,
                            mb: 1,
                        }}
                    >
                        Doctor Appointment
                    </Typography>
                    <Typography
                        variant="body1"
                        align="center"
                        sx={{
                            opacity: 0.9,
                        }}
                    >
                        Book your medical consultation in a few simple steps
                    </Typography>
                </Box>

                {/* User Info Section */}
                <Paper
                    elevation={0}
                    sx={{
                        mx: 3,
                        mt: -2,
                        p: 3,
                        borderRadius: 2,
                        backgroundColor: 'white',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        position: 'relative',
                        zIndex: 1,
                    }}
                >
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ display: 'flex', gap: 2 }}>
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
                                    View Appointments
                                </Button>

                            </Box>
                        </Grid>
                        {AppointmentReport?.length > 0 && (
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
                                    <DialogTitle>Upcoming / Held Appointments </DialogTitle>
                                    <DialogContent dividers>
                                        <Grid container spacing={2}>
                                            {AppointmentReport.map((report: any, index: number) => (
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
                                                            {report.typeApp} Appointment with{" "}
                                                            <span style={{ fontWeight: 500 }}>{report.doctorName}</span> <br />
                                                            on <b>{report.appDate.split(" ")[0]}</b> at Slot <b>{report.slot}</b>
                                                        </Typography>

                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                mt: 2,
                                                                fontStyle: "italic",
                                                                color: "primary.main",
                                                            }}
                                                        >
                                                            {report.specialization}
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
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {/* <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), mr: 2 }}>
                                    <Assignment sx={{ color: theme.palette.primary.main }} />
                                </Avatar> */}

                                <Box>
                                    {/* <Typography variant="body2" color="text.secondary">
                                        Verification ID
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                        {verificationId}
                                    </Typography> */}
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Paper>
                {/* Appointment Summary (conditionally rendered) */}
                {activeStep === steps.length - 1 && (
                    <Box
                        sx={{
                            p: { xs: 2, sm: 3 },
                            borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                            bgcolor: alpha(theme.palette.primary.main, 0.05),
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                mb: 2,
                                fontWeight: 600,
                                color: theme.palette.primary.main,
                                display: 'flex',
                                alignItems: 'center',
                                fontSize: { xs: '1rem', sm: '1.1rem' }
                            }}
                        >
                            <Assignment sx={{ mr: 1 }} /> Appointment Summary
                        </Typography>

                        <Grid container spacing={2}>


                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2,
                                        borderRadius: 2,
                                        backgroundColor: 'white',
                                        height: '100%',
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <LocalHospital color="primary" sx={{ mr: 1, fontSize: '1.2rem' }} />
                                        <Typography
                                            variant="subtitle1"
                                            sx={{
                                                fontWeight: 600,
                                                color: theme.palette.primary.main,
                                                fontSize: { xs: '0.9rem', sm: '1rem' }
                                            }}
                                        >
                                            Doctor Details
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', mb: 0.5 }}>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontWeight: 600,
                                                mr: 1,
                                                minWidth: '90px',
                                                fontSize: { xs: '0.8rem', sm: '0.9rem' }
                                            }}
                                        >
                                            Doctor:
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}
                                        >
                                            {subCategoriesList.find(doc => doc.docId.toString() === doctorId)?.docName || 'N/A'}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', mb: 0.5 }}>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontWeight: 600,
                                                mr: 1,
                                                minWidth: '90px',
                                                fontSize: { xs: '0.8rem', sm: '0.9rem' }
                                            }}
                                        >
                                            Department:
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}
                                        >
                                            {masterCategory || 'N/A'}
                                        </Typography>
                                    </Box>
                                </Paper>
                            </Grid>

                            <Grid size={{ xs: 12 }}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2,
                                        borderRadius: 2,
                                        backgroundColor: 'white',
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <CalendarMonth color="primary" sx={{ mr: 1, fontSize: '1.2rem' }} />
                                        <Typography
                                            variant="subtitle1"
                                            sx={{
                                                fontWeight: 600,
                                                color: theme.palette.primary.main,
                                                fontSize: { xs: '0.9rem', sm: '1rem' }
                                            }}
                                        >
                                            Appointment Details
                                        </Typography>
                                    </Box>
                                    <Grid container spacing={2}>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Box sx={{ display: 'flex', mb: 0.5 }}>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontWeight: 600,
                                                        mr: 1,
                                                        minWidth: '60px',
                                                        fontSize: { xs: '0.8rem', sm: '0.9rem' }
                                                    }}
                                                >
                                                    Date:
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}
                                                >
                                                    {appointmentDate ? appointmentDate.toLocaleDateString() : 'N/A'}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <Box sx={{ display: 'flex', mb: 0.5 }}>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontWeight: 600,
                                                        mr: 1,
                                                        minWidth: '60px',
                                                        fontSize: { xs: '0.8rem', sm: '0.9rem' }
                                                    }}
                                                >
                                                    Time:
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ fontSize: { xs: '0.8rem', sm: '0.9rem' } }}
                                                >
                                                    {selectedSlot?.timeslot || 'N/A'}
                                                </Typography>
                                            </Box>
                                        </Grid>
                                        {description && (
                                            <Grid size={{ xs: 12 }}>
                                                <Box sx={{ mt: 1 }}>
                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            fontWeight: 600,
                                                            mb: 0.5,
                                                            fontSize: { xs: '0.8rem', sm: '0.9rem' }
                                                        }}
                                                    >
                                                        Description:
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        sx={{
                                                            px: 1.5,
                                                            py: 1,
                                                            borderRadius: 1,
                                                            backgroundColor: alpha(theme.palette.background.default, 0.5),
                                                            fontSize: { xs: '0.8rem', sm: '0.9rem' }
                                                        }}
                                                    >
                                                        {description || 'None provided'}
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                        )}
                                    </Grid>
                                </Paper>
                            </Grid>
                        </Grid>
                    </Box>
                )}

                {/* Stepper */}
                <Box sx={{
                    width: '100%',
                    p: { xs: 1.5, sm: 2, md: 3 },
                    backgroundColor: alpha(theme.palette.background.default, 0.6),
                    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                }}>
                    {!isMobile ? (
                        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 1 }}>
                            {steps.map((step, index) => (
                                <Step
                                    key={step.label}
                                    completed={activeStep > index}
                                    onClick={() => handleStepClick(index)}
                                    sx={{ cursor: 'pointer' }}
                                >
                                    <StepLabel
                                        StepIconProps={{
                                            icon: step.icon,
                                        }}
                                    >
                                        {step.label}
                                    </StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    ) : (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                            <Typography
                                variant="body1"
                                color="primary.main"
                                sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}
                            >
                                {steps[activeStep].icon}
                                <Box component="span" sx={{ ml: 1 }}>{steps[activeStep].label}</Box>
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Typography variant="body2" color="text.secondary">
                                    Step {activeStep + 1}/{steps.length}
                                </Typography>
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Content */}
                <Box sx={{
                    p: { xs: 2, sm: 3 },
                    minHeight: '300px',
                }}>
                    {steps[activeStep].content}
                </Box>

                {/* Actions */}
                <Box
                    sx={{
                        p: { xs: 2, sm: 3 },
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                        bgcolor: alpha(theme.palette.background.default, 0.6),
                        flexDirection: isMobile ? (activeStep === steps.length - 1 ? 'column-reverse' : 'row') : 'row',
                        gap: isMobile ? 1 : 0,
                    }}
                >
                    <Box>
                        {activeStep !== 0 && (
                            <Button
                                onClick={handleBack}
                                startIcon={<ArrowBack />}
                                variant="outlined"
                                color="primary"
                                size={isSmall ? "small" : "medium"}
                                sx={{
                                    borderRadius: 6,
                                    mr: 1,
                                    px: { xs: 1.5, sm: 2 },
                                    fontSize: { xs: '0.8rem', sm: '0.9rem' },
                                }}
                            >
                                Back
                            </Button>
                        )}
                        <Button
                            onClick={handleReset}
                            startIcon={<RestartAlt />}
                            variant="outlined"
                            color="secondary"
                            size={isSmall ? "small" : "medium"}
                            sx={{
                                borderRadius: 6,
                                px: { xs: 1.5, sm: 2 },
                                fontSize: { xs: '0.8rem', sm: '0.9rem' },
                            }}
                        >
                            Reset
                        </Button>
                    </Box>

                    <Box>
                        {activeStep === steps.length - 1 ? (
                            <Button
                                onClick={handleSubmit}
                                variant="contained"
                                color="primary"
                                size={isSmall ? "small" : "medium"}
                                startIcon={isSubmitting ? undefined : <Save />}
                                disabled={!validateCurrentStep() || isSubmitting || submitSuccess}
                                sx={{
                                    borderRadius: 6,
                                    px: { xs: 2, sm: 3 },
                                    py: { xs: 1, sm: 1.2 },
                                    fontWeight: 600,
                                    width: isMobile ? '100%' : 'auto',
                                    fontSize: { xs: '0.85rem', sm: '0.95rem' },
                                }}
                            >
                                {isSubmitting ? "Booking..." : submitSuccess ? "Booked!" : "Book Appointment"}
                            </Button>
                        ) : (
                            <Button
                                onClick={() => handleNext()}
                                variant="contained"
                                color="primary"
                                size={isSmall ? "small" : "medium"}
                                endIcon={<ArrowForward />}
                                disabled={!validateCurrentStep()}
                                sx={{
                                    borderRadius: 6,
                                    px: { xs: 2, sm: 3 },
                                    py: { xs: 1, sm: 1.2 },
                                    fontWeight: 600,
                                    fontSize: { xs: '0.85rem', sm: '0.95rem' },
                                }}
                            >
                                Next
                            </Button>
                        )}
                    </Box>
                </Box>
            </Paper>
            {/* Success Snackbar */}
            <Snackbar
                open={submitSuccess}
                autoHideDuration={12000}
                onClose={() => setSubmitSuccess(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                sx={{
                    width: '300px', // adjust width as needed
                    height: '80px', // adjust height as needed
                    '& .MuiPaper-root': {
                        width: '100%',
                        height: '100%',

                    },
                }}
            >
                <Alert
                    severity="success"
                    sx={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: alpha(theme.palette.success.main, 0.1),
                        color: theme.palette.success.main,
                        fontSize: { xs: '0.8rem', sm: '0.9rem' },
                        display: 'flex',
                        alignItems: 'center',
                    }}
                    icon={<CheckCircle fontSize="inherit" />}
                    variant="filled"
                >
                    {successMessage}
                </Alert>
            </Snackbar>
            <Snackbar
                open={showError}
                autoHideDuration={6000}
                onClose={() => setShowError(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    severity="error"
                    sx={{
                        width: '100%',
                        backgroundColor: alpha(theme.palette.error.main, 0.1),
                        color: theme.palette.error.main,
                        fontSize: { xs: '0.8rem', sm: '0.9rem' },
                    }}
                    variant="filled"
                >
                    Please complete all required fields before proceeding
                </Alert>
            </Snackbar>



        </CardContainer>
       
    );
};

export default DoctorAppointment;