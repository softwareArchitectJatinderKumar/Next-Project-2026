"use client";
import React, { useEffect, useState, useRef } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField, 
    Typography,
    Grid,
    Paper,
    Stepper,
    Step,
    StepLabel,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Card, 
    CardContent,
    Divider,
    Alert,
    AlertColor,
    Snackbar,
    Theme,
} from "@mui/material";
import { DatePicker, TimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { addDays, isToday, isTomorrow, differenceInMinutes } from "date-fns";
import CloseIcon from "@mui/icons-material/Close";
import PreviewIcon from "@mui/icons-material/Preview";
import { Formik, Form, FieldArray, FormikProps } from "formik";
import * as Yup from "yup";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { GetCallapiActionAction } from "@/app/actions/Hostel/HostelMutualShiftingAction/GetCallapiAction";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";

interface SeatDetail {
    seatNo: number;
    vid: string;
    name?: string;
    department?: string;
}

interface FormValues {
    roomType: string;
    location: string;
    roomNo: string;
    bookingDate: Date | null;
    fromTime: Date | null;
    toTime: Date | null;
    selectedSeats: number[];
    seatDetails: SeatDetail[];
}

interface BookingPreviewData {
    roomType: string;
    location: string;
    roomNo: string;
    bookingDate: string;
    fromTime: string;
    toTime: string;
    seats: number[];
    seatDetails: SeatDetail[];
}

interface Seat {
    seatNo: number;
    isBooked: boolean;
}

export default function DiscussionRoomBooking() {

    const profilee = useSelector((state: ProfileState) => state.profile) as {
        profileData: {
            studentUid: number;
        }[];
    };

    const studentUid = profilee.profileData[0]?.studentUid || 0;
    const steps = ["Booking Details", "Choose Seats", "Seat Details", "Preview & Submit"];
    const [activeStep, setActiveStep] = useState(0);
    const { data: session } = useSession();

    const roomTypes = ["Discussion Room", "Individual Carrel"];
    const [locations, setLocations] = useState<string[]>([]);
    const [rooms, setRooms] = useState<string[]>([]);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [previewData, setPreviewData] = useState<BookingPreviewData | null>(null);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [seatGrid, setSeatGrid] = useState<Seat[]>([]);
    const [bookedSeats, setBookedSeats] = useState<any[]>([]);

    const [savedBookings, setSavedBookings] = useState<any[]>([]);
    const [getdisdetails, setGetdisdetails] = useState<any[]>([]);

    const [editOpen, setEditOpen] = useState(false);
    const [editingBooking, setEditingBooking] = useState<any | null>(null);

    // Use ref instead of state for formik instance
    const formikRef = useRef<FormikProps<FormValues> | null>(null);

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
        // initial dummy bookings
        GetBookedDetails();
    }, [session?.user?.token]);

    const initialValues: FormValues = {
        roomType: "",
        location: "",
        roomNo: "",
        bookingDate: null,
        fromTime: null,
        toTime: null,
        selectedSeats: [],
        seatDetails: [],
    };

    const step1Schema = Yup.object({
        roomType: Yup.string().required("Room type is required"),
        location: Yup.string().required("Location is required"),
        roomNo: Yup.string().required("Room number is required"),
        bookingDate: Yup.date()
            .nullable()
            .required("Booking date is required")
            .test('is-valid-date', 'You can only book for today or tomorrow', function (value) {
                if (!value) return false;
                return isToday(value) || isTomorrow(value);
            }),
        fromTime: Yup.date()
            .nullable()
            .required("From time is required")
            .test('is-valid-time', 'From time must be in the future', function (value) {
                const { bookingDate } = this.parent;
                if (!value || !bookingDate) return true;

                const now = new Date();
                const selectedDateTime = new Date(
                    bookingDate.getFullYear(),
                    bookingDate.getMonth(),
                    bookingDate.getDate(),
                    value.getHours(),
                    value.getMinutes()
                );

                return selectedDateTime >= now;
            }),
        toTime: Yup.date()
            .nullable()
            .required("To time is required")
            .test('is-after', 'To time must be after From time', function (value) {
                const { fromTime } = this.parent;
                if (!fromTime || !value) return true;
                return value > fromTime;
            })
            .test('max-duration', 'Maximum booking duration is 1 hour', function (value) {
                const { fromTime } = this.parent;
                if (!fromTime || !value) return true;
                const duration = differenceInMinutes(value, fromTime);
                return duration <= 60;
            }),
    });

    const step2Schema = Yup.object({
        selectedSeats: Yup.array()
            .min(1, "Select at least one seat")
            .test('max-seats-individual-carrel', 'Individual Carrel allows only one seat', function (value) {
                const { roomType } = this.parent;
                if (roomType === "Individual Carrel" && value && value.length > 1) {
                    return this.createError({ message: "Individual Carrel allows only one seat selection" });
                }
                return true;
            }),
    });

    const seatDetailSchema = Yup.object().shape({
        seatDetails: Yup.array().of(
            Yup.object({
                seatNo: Yup.number().required(),
                vid: Yup.string().required("VID is required"),
                name: Yup.string().required("Name is required"),
                // department: Yup.string().required("Department is required"),
            })
        ),
    });

    const allSchema = step1Schema.concat(step2Schema).concat(seatDetailSchema);

    function openEditDialog(booking: any) {
        setEditingBooking(booking);
        setEditOpen(true);
    }

    function saveEditedBooking(updated: any) {
        setSavedBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
        setEditOpen(false);
    }

    const GetLocation = async (roomType: string) => {
        try {
            const payload = {
                routeKey: "hostel.GetLocation",
                method: "Post",
                body: {
                    Category: roomType,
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
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                // map depending on your API shape
                const locationList = parsedData.map((item: any) => item.Location || item.location || item.LocationName || "");
                setLocations(locationList);
            }
        } catch (error) {
            console.error("Error fetching locations:", error);
        }
    };

    const GetRoomNumbers = async (roomType: string, location: string) => {
        try {
            const payload = {
                routeKey: "hostel.GetRoomNumber",
                method: "Post",
                body: {
                    Category: roomType,
                    Location: location,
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
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                const roomList = parsedData.map((r: any) => r.RoomNo || r.roomNumber || r.RoomNumber || "");
                setRooms(roomList);
            }
        } catch (error) {
            console.error("Error fetching room numbers:", error);
        }
    };

    const GetSeatingCapacity = async (roomType: string, location: string, RoomNumber: string) => {
        try {
            const payload = {
                routeKey: "hostel.GetSeatingCapacity",
                method: "Post",
                body: {
                    Category: roomType,
                    Location: location,
                    RoomNumber: RoomNumber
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
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);

                if (parsedData && parsedData.length > 0) {
                    const capacity = parsedData[0].seatingCapacity || 0;
                    // Generate seat grid based on capacity
                    const newSeatGrid = Array.from({ length: capacity }).map((_, i) => ({
                        seatNo: i + 1,
                        isBooked: false
                    }));
                    setSeatGrid(newSeatGrid);

                    // Now fetch booked seats for the selected room, date and time
                    if (formikRef.current?.values.bookingDate && formikRef.current?.values.fromTime && formikRef.current?.values.toTime) {
                        await GetBookedSeats(
                            roomType,
                            location,
                            RoomNumber,
                            formikRef.current.values.bookingDate,
                            formikRef.current.values.fromTime,
                            formikRef.current.values.toTime
                        );
                    }
                }
            }
        } catch (error) {
            console.error("Error fetching seating capacity:", error);
        }
    };

    const GetBookedSeats = async (roomType: string, location: string, RoomNumber: string, bookingDate: Date | null, fromTime: Date | null, toTime: Date | null) => {
        debugger;
        try {
            if (!bookingDate || !fromTime || !toTime) return;

            // Format time to HH:mm format
            const formatTime = (date: Date) => {
                return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
            };

            const payload = {
                routeKey: "hostel.GetAlreadyBooked",
                method: "Post",
                body: {
                    Category: roomType,
                    Location: location,
                    RoomNumber: RoomNumber,
                    //BookingDate: bookingDate.toISOString().split('T')[0], // Format as YYYY-MM-DD
                    BookingDate: bookingDate
                        ? `${bookingDate.getFullYear()}-${String(bookingDate.getMonth() + 1).padStart(2, '0')}-${String(bookingDate.getDate()).padStart(2, '0')}`
                        : "",
                    fromTime: formatTime(fromTime),
                    toTime: formatTime(toTime)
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
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);



                if (parsedData && Array.isArray(parsedData)) {
                    // Extract booked seat numbers from response and convert to numbers
                    const bookedSeatNumbers = parsedData
                        .map((item: any) => {
                            const seatNo = item.seatNo || item.SeatNumber || item.seatNumber;
                            // Convert string to number
                            return seatNo ? parseInt(seatNo, 10) : null;
                        })
                        .filter((seatNo: number | null) => seatNo !== null && !isNaN(seatNo));



                    setBookedSeats(bookedSeatNumbers);

                    // Update seat grid with booked status
                    setSeatGrid(prev => prev.map(seat => ({
                        ...seat,
                        isBooked: bookedSeatNumbers.includes(seat.seatNo)
                    })));
                }
            }
        } catch (error) {
            console.error("Error fetching booked seats:", error);
        }
    };




    const GetBookedDetails = async () => {
        debugger;
        try {
            const payload = {
                routeKey: "hostel.GetBookedDetails",
                method: "Post",
                body: {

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
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setGetdisdetails(parsedData);
                return { success: true, data: parsedData };
            } else {
                return { success: false, error: response?.message || "Failed to save booking" };
            }
        } catch (error) {
            console.error("Error saving booking:", error);
            return { success: false, error: "An error occurred while saving booking" };
        }
    };


    // API call to save booking data
    const SaveBookingData = async (bookingData: any) => {
        debugger;
        try {
            const payload = {
                routeKey: "hostel.GetBooked",
                method: "Post",
                body: bookingData,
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
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setGetdisdetails(parsedData);

                return { success: true, data: parsedData };

            } else {
                return { success: false, error: response?.message || "Failed to save booking" };
            }
        } catch (error) {
            console.error("Error saving booking:", error);
            return { success: false, error: "An error occurred while saving booking" };
        }
    };

    // validate VID - extracted reusable function
    const handleVidBlur = async (VId: string, idx: number, formik: FormikProps<FormValues> | any) => {
        if (!VId) return;

        try {
            const payload = {
                routeKey: "hostel.GetValidateReg",
                method: "Post",
                body: { VId },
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
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);

                // NOTE: backend returns { Name: "..." } — use Name (capital N)
                if (Array.isArray(parsedData) && parsedData.length > 0 && parsedData[0]?.name) {
                    const arr = [...(formik.values.seatDetails || [])];
                    // ensure arr[idx] exists
                    if (!arr[idx]) arr[idx] = { seatNo: undefined, vid: "", name: "" };
                    arr[idx].name = parsedData[0].name;
                    formik.setFieldValue("seatDetails", arr);
                    formik.setFieldError(`seatDetails[${idx}].vid`, "");
                } else {
                    const arr = [...(formik.values.seatDetails || [])];
                    if (!arr[idx]) arr[idx] = { seatNo: undefined, vid: "", name: "" };
                    arr[idx].vid = "";
                    arr[idx].name = "";
                    formik.setFieldValue("seatDetails", arr);
                    formik.setFieldError(`seatDetails[${idx}].vid`, "Invalid VID");
                }
            } else {
                const arr = [...(formik.values.seatDetails || [])];
                if (!arr[idx]) arr[idx] = { seatNo: undefined, vid: "", name: "" };
                arr[idx].vid = "";
                arr[idx].name = "";
                formik.setFieldValue("seatDetails", arr);
                formik.setFieldError(`seatDetails[${idx}].vid`, "Invalid VID");
            }
        } catch (error) {
            console.error("Error validating VID:", error);
            const arr = [...(formik.values.seatDetails || [])];
            if (!arr[idx]) arr[idx] = { seatNo: undefined, vid: "", name: "" };
            arr[idx].vid = "";
            arr[idx].name = "";
            formik.setFieldValue("seatDetails", arr);
            formik.setFieldError(`seatDetails[${idx}].vid`, "Validation failed");
        }
    };

    // Open preview dialog
    const openPreview = (values: FormValues) => {
        const previewData: BookingPreviewData = {
            roomType: values.roomType,
            location: values.location,
            roomNo: values.roomNo,
            bookingDate: values.bookingDate ? values.bookingDate.toLocaleDateString() : "",
            fromTime: values.fromTime ? new Date(values.fromTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "",
            toTime: values.toTime ? new Date(values.toTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "",
            seats: values.selectedSeats,
            seatDetails: values.seatDetails,
        };
        setPreviewData(previewData);
        setPreviewOpen(true);
    };

    // Handle final submission
    const handleFinalSubmit = async (values: FormValues, actions: any) => {
        debugger;
        setSubmitLoading(true);

        try {
            // Prepare data for API
            const bookingPayload = {
                roomType: values.roomType,
                location: values.location,
                roomNo: values.roomNo,
                //  bookingDate: values.bookingDate ? values.bookingDate.toISOString().split('T')[0] : "",
                bookingDate: values.bookingDate
                    ? `${values.bookingDate.getFullYear()}-${String(values.bookingDate.getMonth() + 1).padStart(2, '0')}-${String(values.bookingDate.getDate()).padStart(2, '0')}`
                    : "",
                fromTime: values.fromTime ? new Date(values.fromTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "",
                toTime: values.toTime ? new Date(values.toTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "",
                //selectedSeats: values.selectedSeats,
                seatDetails: values.seatDetails
            };

            // Call save API
            const result = await SaveBookingData(bookingPayload);
            debugger;
            if (result.success) {
                // Add to local state
                const newBooking = {
                    id: Date.now(),
                    ...bookingPayload,
                };
                setSavedBookings((prev) => [newBooking, ...prev]);

                // Reset form and close preview
                actions.resetForm();
                setActiveStep(0);
                setPreviewOpen(false);
                setSeatGrid([]);
                setBookedSeats([]);
                const apiMessage = result.data[0].message;

                if (apiMessage === "Entry already exists") {
                    setSnack({ open: true, message: "You can book only once per day!", severity: "warning" });
                    //  alert("You can book only once per day!");
                    return; // STOP further processing
                }
                //   alert("Booking saved successfully!");
                setSnack({ open: true, message: "Booking saved successfully!", severity: "success" });
            } else {
                // alert(`Failed to save booking: ${result.error}`);
                setSnack({ open: true, message: "Failed to save booking:", severity: "error" });
            }
        } catch (error) {
            console.error("Error in final submission:", error);
            //alert("An error occurred while saving the booking.");
            setSnack({ open: true, message: "An error occurred while saving the booking.", severity: "error" });
        } finally {
            setSubmitLoading(false);
        }
    };

    // Handle preview submission
    const handlePreviewSubmit = () => {
        if (formikRef.current) {
            formikRef.current.submitForm();
            setPreviewOpen(false);
        }
    };

    // Handle time changes to refresh booked seats
    const handleTimeChange = async (field: string, value: Date | null) => {
        debugger
        if (formikRef.current) {
            formikRef.current.setFieldValue(field, value);

            // If all required fields are filled, refresh booked seats
            const { roomType, location, roomNo, bookingDate, fromTime, toTime } = formikRef.current.values;
            if (roomType && location && roomNo && bookingDate && fromTime && toTime) {
                //await GetBookedSeats(roomType, location, roomNo, bookingDate, fromTime, toTime);
            }
        }
    };




    // Handle date change to refresh booked seats
    const handleDateChange = async (date: Date | null) => {
        if (formikRef.current) {
            formikRef.current.setFieldValue("bookingDate", date);

            // If all required fields are filled, refresh booked seats
            const { roomType, location, roomNo, fromTime, toTime } = formikRef.current.values;
            if (roomType && location && roomNo && date && fromTime && toTime) {
                await GetBookedSeats(roomType, location, roomNo, date, fromTime, toTime);
            }
        }
    };

    // Check if time selection is valid
    const isTimeValid = (fromTime: Date | null, toTime: Date | null) => {
        if (!fromTime || !toTime) return true;
        const duration = differenceInMinutes(toTime, fromTime);
        return duration <= 60;
    };

    // Toggle seat selection with Individual Carrel restriction
    const toggleSeat = (seatNo: number, formik: FormikProps<FormValues>) => {
        const arr = formik.values.selectedSeats || [];
        const seat = seatGrid.find(s => s.seatNo === seatNo);

        // Don't allow selection of booked seats
        if (seat?.isBooked) {
            console.log(`Seat ${seatNo} is booked, ignoring click`);
            return;
        }

        // For Individual Carrel, allow only one seat
        if (formik.values.roomType === "Individual Carrel") {
            if (arr.includes(seatNo)) {
                // Deselect the seat
                formik.setFieldValue("selectedSeats", []);
            } else {
                // Select only this seat (replace any existing selection)
                formik.setFieldValue("selectedSeats", [seatNo]);
            }
        } else {
            // For Discussion Room, allow multiple seats
            if (arr.includes(seatNo)) {
                formik.setFieldValue("selectedSeats", arr.filter((s) => s !== seatNo));
            } else {
                formik.setFieldValue("selectedSeats", [...arr, seatNo]);
            }
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box className="max-w-4xl mx-auto p-4" sx={{
                backgroundColor: (theme) => theme.palette.background.paper,
                borderRadius: (theme: Theme) => Number(theme.shape.borderRadius) / 18,

                p: "30px 25px 20px",
                marginBottom: "30px",
                position: "relative",
                overflow: "hidden",
            }}>
                <Paper className="p-4">


                    <Formik<FormValues>
                        initialValues={initialValues}
                        validationSchema={allSchema}
                        onSubmit={handleFinalSubmit}
                    >
                        {(formik: FormikProps<FormValues>) => {
                            // Store formik reference using ref (no state update during render)
                            formikRef.current = formik;

                            const handleNext = async () => {
                                if (activeStep === 0) {
                                    const errors = await formik.validateForm();
                                    const step1Errors = [
                                        'roomType', 'location', 'roomNo', 'bookingDate', 'fromTime', 'toTime'
                                    ].some(field => errors[field as keyof typeof errors]);

                                    if (step1Errors) {
                                        formik.setTouched({
                                            roomType: true,
                                            location: true,
                                            roomNo: true,
                                            bookingDate: true,
                                            fromTime: true,
                                            toTime: true
                                        }, false);
                                        return;
                                    }


                                    const { roomType, location, roomNo, bookingDate, fromTime, toTime } = formik.values;
                                    if (roomType && location && roomNo && bookingDate && fromTime && toTime) {
                                        await GetBookedSeats(roomType, location, roomNo, bookingDate, fromTime, toTime);
                                    }
                                }

                                if (activeStep === 1) {
                                    if (!formik.values.selectedSeats || formik.values.selectedSeats.length === 0) {
                                        formik.setFieldError("selectedSeats", "Select at least one seat");
                                        return;
                                    }

                                    // Validate Individual Carrel restriction
                                    if (formik.values.roomType === "Individual Carrel" && formik.values.selectedSeats.length > 1) {
                                        formik.setFieldError("selectedSeats", "Individual Carrel allows only one seat selection");
                                        return;
                                    }

                                    const details: SeatDetail[] = formik.values.selectedSeats.map((seatNo) => {
                                        const existing = (formik.values.seatDetails || []).find((sd) => sd.seatNo === seatNo);
                                        return existing || { seatNo, vid: "", name: "", department: "" };
                                    });
                                    formik.setFieldValue("seatDetails", details);
                                }

                                if (activeStep === 2) {
                                    try {
                                        await seatDetailSchema.validate(formik.values);
                                    } catch (e: any) {
                                        if (e.inner && e.inner.length) {
                                            e.inner.forEach((err: any) => {
                                                formik.setFieldError(err.path, err.message);
                                            });
                                        }
                                        return;
                                    }
                                }

                                setActiveStep((s) => s + 1);
                            };

                            const handleBack = () => setActiveStep((s) => s - 1);

                            return (
                                <>
                                    <Stepper activeStep={activeStep} alternativeLabel>
                                        {steps.map((label) => (
                                            <Step key={label}>
                                                <StepLabel>{label}</StepLabel>
                                            </Step>
                                        ))}
                                    </Stepper>

                                    <Box mt={3}>
                                        {/* Steps 0-2 are inside the Form */}
                                        {activeStep < 3 && (
                                            <Form>
                                                {activeStep === 0 && (
                                                    <Grid container spacing={2}>
                                                        <Grid size={{ xs: 12, md: 4 }}>
                                                            <FormControl fullWidth error={!!(formik.touched.roomType && formik.errors.roomType)}>
                                                                <InputLabel>Room Type</InputLabel>
                                                                <Select
                                                                    name="roomType"
                                                                    value={formik.values.roomType}
                                                                    onChange={async (e) => {
                                                                        const selectedRoomType = e.target.value;
                                                                        formik.setFieldValue("roomType", selectedRoomType);
                                                                        formik.setFieldValue("location", "");
                                                                        formik.setFieldValue("roomNo", "");
                                                                        formik.setFieldValue("selectedSeats", []); // Clear selected seats when room type changes
                                                                        setSeatGrid([]);
                                                                        setBookedSeats([]);
                                                                        await GetLocation(selectedRoomType);
                                                                    }}
                                                                    onBlur={formik.handleBlur}
                                                                    label="Room Type"
                                                                >
                                                                    <MenuItem value="">-- Select --</MenuItem>
                                                                    {roomTypes.map((rt) => (
                                                                        <MenuItem key={rt} value={rt}>
                                                                            {rt}
                                                                        </MenuItem>
                                                                    ))}
                                                                </Select>
                                                                {formik.touched.roomType && formik.errors.roomType && (
                                                                    <Typography color="error" variant="caption">
                                                                        {formik.errors.roomType}
                                                                    </Typography>
                                                                )}
                                                            </FormControl>
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 4 }}>
                                                            <FormControl fullWidth error={!!(formik.touched.location && formik.errors.location)}>
                                                                <InputLabel>Location</InputLabel>
                                                                <Select
                                                                    name="location"
                                                                    value={formik.values.location}
                                                                    onChange={async (e) => {
                                                                        const selectedLocation = e.target.value;
                                                                        formik.setFieldValue("location", selectedLocation);
                                                                        formik.setFieldValue("roomNo", "");
                                                                        formik.setFieldValue("selectedSeats", []); // Clear selected seats when location changes
                                                                        setSeatGrid([]);
                                                                        setBookedSeats([]);
                                                                        if (formik.values.roomType && selectedLocation) {
                                                                            await GetRoomNumbers(formik.values.roomType, selectedLocation);
                                                                        }
                                                                    }}
                                                                    onBlur={formik.handleBlur}
                                                                    label="Location"
                                                                >
                                                                    <MenuItem value="">-- Select --</MenuItem>
                                                                    {locations.map((loc) => (
                                                                        <MenuItem key={loc} value={loc}>
                                                                            {loc}
                                                                        </MenuItem>
                                                                    ))}
                                                                </Select>
                                                                {formik.touched.location && formik.errors.location && (
                                                                    <Typography color="error" variant="caption">
                                                                        {formik.errors.location}
                                                                    </Typography>
                                                                )}
                                                            </FormControl>
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 4 }}>
                                                            <FormControl fullWidth error={!!(formik.touched.roomNo && formik.errors.roomNo)}>
                                                                <InputLabel>Room / Carrel</InputLabel>
                                                                <Select
                                                                    name="roomNo"
                                                                    value={formik.values.roomNo}
                                                                    onChange={async (e) => {
                                                                        const selectedRoomNo = e.target.value;
                                                                        formik.setFieldValue("roomNo", selectedRoomNo);
                                                                        formik.setFieldValue("selectedSeats", []); // Clear selected seats when room changes
                                                                        setSeatGrid([]);
                                                                        setBookedSeats([]);
                                                                        if (formik.values.roomType && formik.values.location && selectedRoomNo) {
                                                                            await GetSeatingCapacity(formik.values.roomType, formik.values.location, selectedRoomNo);
                                                                        }
                                                                    }}
                                                                    onBlur={formik.handleBlur}
                                                                    label="Room / Carrel"
                                                                >
                                                                    <MenuItem value="">-- Select --</MenuItem>
                                                                    {rooms.map((r) => (
                                                                        <MenuItem key={r} value={r}>
                                                                            {r}
                                                                        </MenuItem>
                                                                    ))}
                                                                </Select>
                                                                {formik.touched.roomNo && formik.errors.roomNo && (
                                                                    <Typography color="error" variant="caption">
                                                                        {formik.errors.roomNo}
                                                                    </Typography>
                                                                )}
                                                            </FormControl>
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 4 }}>
                                                            <DatePicker
                                                                label="Booking Date"
                                                                value={formik.values.bookingDate}
                                                                onChange={handleDateChange}
                                                                minDate={new Date()}
                                                                maxDate={addDays(new Date(), 1)}
                                                                shouldDisableDate={(date) => {
                                                                    return !isToday(date) && !isTomorrow(date);
                                                                }}
                                                                slotProps={{
                                                                    textField: {
                                                                        fullWidth: true,
                                                                        name: "bookingDate",
                                                                        onBlur: formik.handleBlur,
                                                                        error: !!(formik.touched.bookingDate && formik.errors.bookingDate),
                                                                        helperText: formik.touched.bookingDate && formik.errors.bookingDate
                                                                            ? formik.errors.bookingDate
                                                                            : "You can only book for today or tomorrow",
                                                                    },
                                                                }}
                                                                enableAccessibleFieldDOMStructure={false}
                                                            />
                                                        </Grid>


                                                        <Grid size={{ xs: 12, md: 4 }}>
                                                            <TimePicker
                                                                label="From Time"
                                                                value={formik.values.fromTime}
                                                                onChange={(val) => handleTimeChange("fromTime", val)}
                                                                ampm={false}
                                                                minTime={new Date(0, 0, 0, 8, 0, 0)} // 8:00 AM
                                                                maxTime={new Date(0, 0, 0, 23, 59, 59)} // 11:59 PM
                                                                slotProps={{
                                                                    textField: {
                                                                        fullWidth: true,
                                                                        name: "fromTime",
                                                                        onBlur: formik.handleBlur,
                                                                        error: !!(formik.touched.fromTime && formik.errors.fromTime),
                                                                        helperText: formik.touched.fromTime && formik.errors.fromTime
                                                                            ? formik.errors.fromTime
                                                                            : "Available: 8:00 AM - 11:59 PM",
                                                                    },
                                                                }}
                                                                enableAccessibleFieldDOMStructure={false}
                                                            />
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 4 }}>
                                                            <TimePicker
                                                                label="To Time"
                                                                value={formik.values.toTime}
                                                                onChange={(val) => handleTimeChange("toTime", val)}
                                                                ampm={false}
                                                                minTime={formik.values.fromTime || new Date(0, 0, 0, 8, 0, 0)} // Either fromTime or 8:00 AM
                                                                maxTime={new Date(0, 0, 0, 23, 59, 59)} // 11:59 PM
                                                                slotProps={{
                                                                    textField: {
                                                                        fullWidth: true,
                                                                        name: "toTime",
                                                                        onBlur: formik.handleBlur,
                                                                        error: !!(formik.touched.toTime && formik.errors.toTime),
                                                                        helperText: formik.touched.toTime && formik.errors.toTime
                                                                            ? formik.errors.toTime
                                                                            : "Available: 8:00 AM - 11:59 PM, Max 1 hour",
                                                                    },
                                                                }}
                                                                enableAccessibleFieldDOMStructure={false}
                                                            />
                                                        </Grid>
                                                        {/* Time Duration Info */}
                                                        {formik.values.fromTime && formik.values.toTime && (
                                                            <Grid size={12}>
                                                                <Typography
                                                                    variant="body2"
                                                                    color={isTimeValid(formik.values.fromTime, formik.values.toTime) ? "success.main" : "error.main"}
                                                                    sx={{ mt: 1 }}
                                                                >
                                                                    Duration: {differenceInMinutes(formik.values.toTime, formik.values.fromTime)} minutes
                                                                    {!isTimeValid(formik.values.fromTime, formik.values.toTime) && " (Maximum 60 minutes allowed)"}
                                                                </Typography>
                                                            </Grid>
                                                        )}
                                                    </Grid>
                                                )}

                                                {activeStep === 1 && (
                                                    <Box>
                                                        <Typography variant="subtitle1" gutterBottom>
                                                            Choose Available Seats (click to toggle)
                                                            {seatGrid.length > 0 && (
                                                                <Typography variant="body2" color="textSecondary">
                                                                    Total Capacity: {seatGrid.length} seats | Booked: {bookedSeats.length} seats | Available: {seatGrid.length - bookedSeats.length} seats
                                                                </Typography>
                                                            )}
                                                        </Typography>

                                                        {/* Individual Carrel Restriction Alert */}
                                                        {formik.values.roomType === "Individual Carrel" && (
                                                            <Alert severity="info" sx={{ mb: 2 }}>
                                                                Individual Carrel: You can select only one seat
                                                            </Alert>
                                                        )}

                                                        {seatGrid.length === 0 ? (
                                                            <Typography color="textSecondary" sx={{ textAlign: 'center', py: 4 }}>
                                                                Please select Room Type, Location, and Room Number to see available seats
                                                            </Typography>
                                                        ) : (
                                                            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, mt: 1 }}>
                                                                {seatGrid.map((seat) => {
                                                                    const isSelected = (formik.values.selectedSeats || []).includes(seat.seatNo);
                                                                    const isBooked = seat.isBooked;

                                                                    return (
                                                                        <Paper
                                                                            key={seat.seatNo}
                                                                            onClick={() => toggleSeat(seat.seatNo, formik)}
                                                                            sx={{
                                                                                p: 1.5,
                                                                                textAlign: "center",
                                                                                cursor: isBooked ? "not-allowed" : "pointer",
                                                                                backgroundColor: isBooked
                                                                                    ? "grey.300"
                                                                                    : isSelected
                                                                                        ? "success.light"
                                                                                        : "background.paper",
                                                                                border: isBooked ? "2px solid red" : "1px solid grey",
                                                                                position: 'relative',
                                                                                opacity: isBooked ? 0.6 : 1,
                                                                                pointerEvents: isBooked ? 'none' : 'auto',
                                                                            }}
                                                                        >
                                                                            <Typography
                                                                                sx={{
                                                                                    fontWeight: isSelected ? 'bold' : 'normal',
                                                                                    color: isBooked ? 'error.main' : 'inherit'
                                                                                }}
                                                                            >
                                                                                {seat.seatNo}
                                                                            </Typography>
                                                                            {isBooked && (
                                                                                <Typography
                                                                                    variant="caption"
                                                                                    color="error"
                                                                                    sx={{ position: 'absolute', bottom: 2, fontSize: '0.6rem' }}
                                                                                >
                                                                                    Booked
                                                                                </Typography>
                                                                            )}
                                                                        </Paper>
                                                                    );
                                                                })}
                                                            </Box>
                                                        )}

                                                        {/* Selected Seats Info */}
                                                        {formik.values.selectedSeats && formik.values.selectedSeats.length > 0 && (
                                                            <Typography variant="body2" color="primary" sx={{ mt: 2 }}>
                                                                Selected Seats: {formik.values.selectedSeats.join(', ')}
                                                                {formik.values.roomType === "Individual Carrel" && ` (1 of 1)`}
                                                            </Typography>
                                                        )}

                                                        {formik.errors.selectedSeats && (
                                                            <Typography color="error" variant="caption">
                                                                {formik.errors.selectedSeats}
                                                            </Typography>
                                                        )}
                                                    </Box>
                                                )}

                                                {activeStep === 2 && (
                                                    <Box>
                                                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
                                                            Seat Details
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            component="p"
                                                            sx={{
                                                                color: 'text.secondary',
                                                                fontStyle: 'italic',
                                                                mb: 2,
                                                                px: 1,
                                                                py: 1,
                                                                bgcolor: 'grey.50',
                                                                borderRadius: 1
                                                            }}
                                                        >
                                                            Noted: (First Enter your own VID/Employee)
                                                        </Typography>
                                                        <FieldArray name="seatDetails">
                                                            {() => (
                                                                <Grid container spacing={2}>
                                                                    {(formik.values.seatDetails || []).map((sd: SeatDetail, idx: number) => (
                                                                        <React.Fragment key={sd.seatNo}>
                                                                            <Grid size={{ xs: 12, md: 3 }}>
                                                                                <TextField label={`Seat ${sd.seatNo}`} value={sd.seatNo} fullWidth disabled />
                                                                            </Grid>

                                                                            <Grid size={{ xs: 12, md: 3 }}>
                                                                                <TextField
                                                                                    label="VID"
                                                                                    value={sd.vid}
                                                                                    onChange={(e) => {
                                                                                        const arr = [...(formik.values.seatDetails || [])];
                                                                                        if (!arr[idx]) arr[idx] = { seatNo: sd.seatNo, vid: "", name: "" };
                                                                                        arr[idx].vid = e.target.value;
                                                                                        arr[idx].name = ""; // clear name when VID changes
                                                                                        formik.setFieldValue("seatDetails", arr);
                                                                                    }}
                                                                                    onBlur={(e) => handleVidBlur((e.target as HTMLInputElement).value.trim(), idx, formik)}
                                                                                    error={!!(formik.errors.seatDetails && (formik.errors.seatDetails as any)[idx] && (formik.errors.seatDetails as any)[idx].vid)}
                                                                                    helperText={formik.errors.seatDetails && (formik.errors.seatDetails as any)[idx] && (formik.errors.seatDetails as any)[idx].vid}
                                                                                    fullWidth
                                                                                />

                                                                                {sd.name && (
                                                                                    <Typography variant="body2" color="success.main" sx={{ mt: 0.5, display: "flex", alignItems: "center", gap: 0.5 }}>
                                                                                        ✅ {sd.name}
                                                                                    </Typography>
                                                                                )}
                                                                            </Grid>

                                                                        </React.Fragment>
                                                                    ))}
                                                                </Grid>
                                                            )}
                                                        </FieldArray>
                                                    </Box>
                                                )}

                                                <Box display="flex" justifyContent="space-between" mt={3}>
                                                    <Button disabled={activeStep === 0} onClick={handleBack}>
                                                        Back
                                                    </Button>

                                                    <Button
                                                        variant="contained"
                                                        onClick={handleNext}
                                                        type="button" // Important: Set type to button to prevent form submission
                                                    >
                                                        Next
                                                    </Button>
                                                </Box>
                                            </Form>
                                        )}

                                        {/* Step 3 is outside the Form to prevent submission */}
                                        {activeStep === 3 && (
                                            <Box>
                                                <Typography variant="h6" gutterBottom>
                                                    Booking Preview
                                                </Typography>
                                                <Button
                                                    variant="outlined"
                                                    startIcon={<PreviewIcon />}
                                                    onClick={() => openPreview(formik.values)}
                                                    sx={{ mb: 2 }}
                                                >
                                                    View Full Preview
                                                </Button>
                                                <Card variant="outlined">
                                                    <CardContent>
                                                        <Grid container spacing={2}>
                                                            <Grid size={{ xs: 12, md: 6 }}>
                                                                <Typography><strong>Room Type:</strong> {formik.values.roomType}</Typography>
                                                                <Typography><strong>Location:</strong> {formik.values.location}</Typography>
                                                                <Typography><strong>Room No:</strong> {formik.values.roomNo}</Typography>
                                                            </Grid>
                                                            <Grid size={{ xs: 12, md: 6 }}>
                                                                <Typography><strong>Date:</strong> {formik.values.bookingDate ? formik.values.bookingDate.toLocaleDateString() : ""}</Typography>
                                                                <Typography><strong>Time:</strong> {formik.values.fromTime ? new Date(formik.values.fromTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""} - {formik.values.toTime ? new Date(formik.values.toTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}</Typography>
                                                                <Typography><strong>Seats:</strong> {(formik.values.selectedSeats || []).join(", ")}</Typography>
                                                            </Grid>
                                                        </Grid>
                                                        <Divider sx={{ my: 2 }} />
                                                        <Typography variant="subtitle2" gutterBottom>
                                                            Seat Details:
                                                        </Typography>
                                                        {(formik.values.seatDetails || []).map((seat) => (
                                                            <Typography key={seat.seatNo} variant="body2">
                                                                Seat {seat.seatNo}: {seat.name} ({seat.vid}) - {seat.department}
                                                            </Typography>
                                                        ))}
                                                    </CardContent>
                                                </Card>

                                                <Box display="flex" justifyContent="space-between" mt={3}>
                                                    <Button onClick={handleBack}>
                                                        Back
                                                    </Button>

                                                    <Button
                                                        variant="contained"
                                                        color="success"
                                                        onClick={() => formik.submitForm()} // Manually trigger form submission
                                                        disabled={submitLoading}
                                                    >
                                                        {submitLoading ? "Saving..." : "Confirm & Save Booking"}
                                                    </Button>
                                                </Box>
                                            </Box>
                                        )}
                                    </Box>

                                    {/* Preview Dialog - Moved inside Formik component */}
                                    <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="md" fullWidth>
                                        <DialogTitle>
                                            Booking Preview
                                            <IconButton onClick={() => setPreviewOpen(false)} sx={{ position: "absolute", right: 8, top: 8 }}>
                                                <CloseIcon />
                                            </IconButton>
                                        </DialogTitle>
                                        <DialogContent>
                                            {previewData && (
                                                <Box>
                                                    <Typography variant="h6" gutterBottom color="primary">
                                                        Please review your booking details before submitting:
                                                    </Typography>

                                                    <Grid container spacing={3}>
                                                        <Grid size={{ xs: 12, md: 6 }}>
                                                            <Card variant="outlined" sx={{ p: 2 }}>
                                                                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                                                                    Room Information
                                                                </Typography>
                                                                <Typography><strong>Type:</strong> {previewData.roomType}</Typography>
                                                                <Typography><strong>Location:</strong> {previewData.location}</Typography>
                                                                <Typography><strong>Room/Carrel:</strong> {previewData.roomNo}</Typography>
                                                            </Card>
                                                        </Grid>

                                                        <Grid size={{ xs: 12, md: 6 }}>
                                                            <Card variant="outlined" sx={{ p: 2 }}>
                                                                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                                                                    Booking Schedule
                                                                </Typography>
                                                                <Typography><strong>Date:</strong> {previewData.bookingDate}</Typography>
                                                                <Typography><strong>Time:</strong> {previewData.fromTime} - {previewData.toTime}</Typography>
                                                                <Typography><strong>Seats Booked:</strong> {previewData.seats.join(", ")}</Typography>
                                                            </Card>
                                                        </Grid>

                                                        <Grid size={12}>
                                                            <Card variant="outlined" sx={{ p: 2 }}>
                                                                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                                                                    Occupant Details
                                                                </Typography>
                                                                {previewData.seatDetails.map((seat) => (
                                                                    <Box key={seat.seatNo} sx={{ mb: 1, p: 1, backgroundColor: 'grey.50', borderRadius: 1 }}>
                                                                        <Typography variant="subtitle2">Seat {seat.seatNo}:</Typography>
                                                                        <Typography><strong>Name:</strong> {seat.name}</Typography>
                                                                        <Typography><strong>VID:</strong> {seat.vid}</Typography>
                                                                        <Typography><strong>Department:</strong> {seat.department}</Typography>
                                                                    </Box>
                                                                ))}
                                                            </Card>
                                                        </Grid>
                                                    </Grid>

                                                    <Box mt={3} p={2} bgcolor="warning.light" borderRadius={1}>
                                                        <Typography variant="body2" color="warning.dark">
                                                            <strong>Note:</strong> Please verify all details are correct before submitting.
                                                            Once confirmed, this booking will be processed and cannot be modified.
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            )}
                                        </DialogContent>
                                        <DialogActions>
                                            <Button onClick={() => setPreviewOpen(false)}>Close Preview</Button>
                                            <Button
                                                variant="contained"
                                                color="primary"
                                                onClick={handlePreviewSubmit}
                                                disabled={submitLoading}
                                            >
                                                {submitLoading ? "Submitting..." : "Confirm & Submit"}
                                            </Button>
                                        </DialogActions>
                                    </Dialog>
                                </>
                            );
                        }}
                    </Formik>
                </Paper>

                <Box mt={4}>
                    <Typography variant="h6" gutterBottom>
                        Saved Bookings
                    </Typography>
                    <TableContainer component={Paper}>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>ID</TableCell>
                                    <TableCell>VId/EmployeeId</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell>Room</TableCell>
                                    <TableCell>Time</TableCell>
                                    <TableCell>Seats</TableCell>
                                    {/* <TableCell>Actions</TableCell> */}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {getdisdetails.map((b, index) => (
                                    <TableRow key={index}>

                                        <TableCell>{b.id}</TableCell>
                                        <TableCell>{b.registrationNo}</TableCell>
                                        <TableCell>{b.bookingDate}</TableCell>
                                        <TableCell>{`${b.location} / ${b.roomNo}`}</TableCell>
                                        <TableCell>{`${b.fromTime} - ${b.toTime}`}</TableCell>
                                        <TableCell>{b.seatNo}</TableCell>
                                        {/* <TableCell>
                      <Button size="small" onClick={() => openEditDialog(b)}>
                        Edit
                      </Button>
                    </TableCell> */}
                                    </TableRow>
                                ))}
                                {getdisdetails.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">
                                            No records
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="md" fullWidth>
                    <DialogTitle>
                        Edit Booking
                        <IconButton onClick={() => setEditOpen(false)} sx={{ position: "absolute", right: 8, top: 8 }}>
                            <CloseIcon />
                        </IconButton>
                    </DialogTitle>
                    <DialogContent>
                        {editingBooking ? (
                            <Box>
                                <Typography>
                                    <strong>ID:</strong> {editingBooking.id}
                                </Typography>
                                <Typography>
                                    <strong>Room:</strong> {editingBooking.roomNo}
                                </Typography>
                                <Box mt={2}>
                                    <Button
                                        onClick={() => {
                                            setEditOpen(false);
                                        }}
                                    >
                                        Save
                                    </Button>
                                </Box>
                            </Box>
                        ) : (
                            <Typography>No booking selected</Typography>
                        )}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setEditOpen(false)}>Close</Button>
                    </DialogActions>
                </Dialog>

                <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => setSnack({ ...snack, open: false })} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
                    <Alert severity={snack.severity} sx={{ width: '100%' }}>{snack.message}</Alert>
                </Snackbar>
            </Box>
        </LocalizationProvider>
    );
}


