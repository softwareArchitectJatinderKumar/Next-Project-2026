'use client';
import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { Typography, Paper, Grid, TextField, FormControl, InputLabel, Select, MenuItem, RadioGroup, FormControlLabel, Radio, Checkbox, Button, Tab, Tabs, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, FormHelperText, Snackbar, Alert, Skeleton, CircularProgress } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { useSession } from 'next-auth/react';
import { GetCallapiActionAction } from '@/app/actions/Hostel/HostelMutualShiftingAction/GetCallapiAction';

const validationSchema = yup.object({
    visitorCategory: yup.string().required('Please select visitor category'),
    visitorSubCategory: yup.string().when('visitorCategory', {
        is: (val: string) => val !== '',
        then: (schema) => schema.required('Please select sub category')
    }),
    miscCategory: yup.string().when('visitorSubCategory', { 
        is: (val: number) => val === 4,
        then: (schema) => schema.required('Please enter category detail') 
    }),

    visitorRelation: yup.string().when('visitorCategory', {
        is: (val: string) => val === 'Parent',
        then: (schema) => schema.required('Please select visitor relation')
    }),
    visitorName: yup.string().required('Please enter visitor name'),
    visitorAddress: yup.string().required('Please enter visitor address'),
    visitorEmail: yup.string().email('Please enter valid email address'),
    numberOfPersons: yup
        .number()
        .required('Please enter number of persons')
        .min(1, 'Minimum 1 person')
        .max(20, 'Maximum 20 persons'),
    vehicleType: yup
        .string()
        .required('Please select vehicle type')
        .notOneOf(['Select'], 'Please select vehicle type'),
    vehicleModel: yup.string().when('vehicleType', {
        is: (val: string) => val && val !== 'No Vehicle' && val !== 'Select',
        then: (schema) => schema.required('Please enter vehicle model')
    }),
    vehicleNo: yup.string().when('vehicleType', {
        is: (val: string) => val && val !== 'No Vehicle' && val !== 'Select',
        then: (schema) => schema.required('Please enter vehicle number')
    }),
    scheduledTime: yup.string().required('Please select scheduled time'),
    guestHouseDetails: yup.string().when('guestHouseReserved', {
        is: (val: string) => val === '1',
        then: (schema) => schema.required('Please enter guest house details')
    }),
    termsAccepted: yup.boolean().oneOf([true], 'Please accept the terms')
});
const VisitorGatePass = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success'
    });

    const [showSubCategory, setShowSubCategory] = useState(false);
    const [showMiscCategory, setShowMiscCategory] = useState(false);
    const [showRelation, setShowRelation] = useState(false);
    const [showVehicleFields, setShowVehicleFields] = useState(false);
    const [showGuestHouseDetails, setShowGuestHouseDetails] = useState(false);
    const [visitorRequests, setVisitorRequests] = useState<any[]>([]);
    const { data: session } = useSession();
    const [visitorCategories, setVisitorCategories] = useState<any[]>([]);
    const [visitorSubCategories, setVisitorSubCategories] = useState<any[]>([]);




    const formik = useFormik({
        initialValues: {
            sponsoredBy: '',
            hostel: '',
            roomNo: '',
            visitDate: new Date(),
            validUpTo: new Date(new Date().setDate(new Date().getDate() + 1)),
            visitorCategory: '',
            visitorSubCategory: '',
            miscCategory: '',
            visitorRelation: '',
            visitorName: '',
            visitorAddress: '',
            visitorPhone: '',
            visitorEmail: '',
            previousVisits: 0,
            numberOfPersons: 1,
            namesOfPersons: '',
            vehicleType: '',
            vehicleModel: '',
            vehicleNo: '',
            scheduledTime: '08:00',
            guestHouseReserved: '0',
            guestHouseDetails: '',
            termsAccepted: false,
            WardenEmpCode: ''
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {

            setSubmitting(true);



            try {
                // --- Build the request body ---
                const body = {
                    Category: formik.values.visitorCategory,
                    ContactType: formik.values.visitorRelation || "", // optional
                    VisitorName: formik.values.visitorName,
                    VisitorAddress: formik.values.visitorAddress,
                    VisitorPhone: formik.values.visitorPhone,
                    VehicleType: formik.values.vehicleType,
                    VehicleNo: formik.values.vehicleNo,
                    ToWhomVisit: formik.values.sponsoredBy,
                    PurposeVisit: "Visit Student",
                    ScheduledTime: formik.values.scheduledTime,
                    EarlierVisit: formik.values.previousVisits,
                    VehicleModel: formik.values.vehicleModel,
                    NumberOfPersons: formik.values.numberOfPersons,
                    SubCategoryId: Number(formik.values.visitorSubCategory) || null,
                    MiscCategoryDetail: formik.values.miscCategory,
                    MiscSubCategoryDetail: "",
                    IsStudentRequested: true,
                    WardenEmpCode: formik.values.WardenEmpCode,
                    RoomNo: formik.values.roomNo,
                    ScheduledDate: formik.values.visitDate.toISOString().split("T")[0],
                    ValidUpTo: formik.values.validUpTo.toISOString().split("T")[0],
                    VisitorEmail: formik.values.visitorEmail,
                    Hostel: formik.values.hostel,
                };

                // --- Construct full payload (unified API structure) ---
                const payload = {
                    routeKey: "academic.InsertVisitorGatePass", // 👈 Update this with actual routeKey
                    method: "Post",
                    body,
                    IsFormData: false,
                    IsQueryString: false,
                };

                // --- Token + Encryption ---
                const token = session?.user?.token;
                if (!token) throw new Error("Token missing");
                const splitValue = token.split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(payload);
                const { Data } = encryptData(credentialsJson, splitValue[1]);

                // --- API Call (unified method) ---
                const response = await GetCallapiActionAction(Data);

                // --- Handle API Response ---
                if (response?.status === "success" && response.ApiData) {
                    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                    const parsedData = JSON.parse(decryptedData);

                    const gatePassInfo = parsedData?.[0];
                    const gatePassNo = gatePassInfo?.gatePassNo;
                    const uniqueID = gatePassInfo?.uniqueID;

                    // --- Notify success ---
                    setSnackbar({
                        open: true,
                        message: `Visitor pass submitted successfully! Gate Pass No: ${gatePassNo}`,
                        severity: "success",
                    });

                    // --- Refresh list and reset form ---
                    await GetVisitorRequest();
                    setActiveTab(1);
                    formik.resetForm();
                } else {
                    setSnackbar({
                        open: true,
                        message: "Failed to submit visitor pass (no success response)",
                        severity: "warning",
                    });
                }
            } catch (error) {
                console.error("Error submitting visitor pass:", error);
                setSnackbar({
                    open: true,
                    message: "Failed to submit visitor pass request",
                    severity: "error",
                });
            } finally {
                setSubmitting(false);
            }
        }
    });

    useEffect(() => {
        // Simulate loading data

        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);
        if (session?.user.token) {
            GetVisitorPassCategory();
            GetVisitorRequest();
        }
        return () => clearTimeout(timer);


    }, [session]);


    useEffect(() => {
        // Handle vehicle type changes
        setShowVehicleFields(
            Boolean(
                formik.values.vehicleType &&
                formik.values.vehicleType !== 'No Vehicle' &&
                formik.values.vehicleType !== 'Select'
            )
        );
    }, [formik.values.vehicleType]);

    useEffect(() => {
        // Handle guest house changes
        setShowGuestHouseDetails(formik.values.guestHouseReserved === '1');
    }, [formik.values.guestHouseReserved]);

    const handleTabChange = (event: any, newValue: React.SetStateAction<number>) => {
        setActiveTab(newValue);
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };



    const handleCancelRequest = async (id: number) => {
        try {
            setLoading(true);

            const payload = {
                routeKey: "academic.GetCancelVisitorGatePass", // 👈 replace with your backend route key
                method: "Post",
                body: {
                    VisitorId: id,
                    Option: "Cancel"
                },
                IsFormData: false,
                IsQueryString: false,
            };

            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");

            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            // ✅ Standard encrypted API call (same as other APIs)
            const response = await GetCallapiActionAction(Data);

            if (response?.status === "success" && response.ApiData) {
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);

                const msgObj = parsedData?.[0];
                const msg = msgObj?.msg || "Visitor pass request cancelled successfully";

                setSnackbar({
                    open: true,
                    message: msg,
                    severity: "success",
                });

                // Refresh data after cancellation
                GetVisitorRequest();
            } else {
                throw new Error("API call failed");
            }
        } catch (error) {
            console.error("Error cancelling visitor pass:", error);
            setSnackbar({
                open: true,
                message: "Failed to cancel request",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };


    const handleMeetingHeld = async (id: number) => {
        try {
            setLoading(true);

            const payload = {
                routeKey: "academic.GetCancelVisitorGatePass", // 👈 replace with your actual routeKey
                method: "Post",
                body: {
                    VisitorId: id,
                    Option: "MeetingHeld",
                },
                IsFormData: false,
                IsQueryString: false,
            };

            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");

            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            // ✅ Consistent API call pattern
            const response = await GetCallapiActionAction(Data);

            if (response?.status === "success" && response.ApiData) {
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);

                const msgObj = parsedData?.[0];
                const msg = msgObj?.msg || "Meeting status updated successfully";

                setSnackbar({
                    open: true,
                    message: msg,
                    severity: "success",
                });

                // Refresh visitor request list
                GetVisitorRequest();
            } else {
                throw new Error("API call failed");
            }
        } catch (error) {
            console.error("Error updating meeting status:", error);
            setSnackbar({
                open: true,
                message: "Failed to update meeting status",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    // Time options for the dropdown
    const timeOptions = [];
    for (let hour = 7; hour <= 19; hour++) {
        for (let minute = 0; minute < 60; minute += 10) {
            const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            timeOptions.push(timeStr);
        }
    }






    const GetVisitorPassCategory = async () => {
        debugger;

        try {
            if (!session?.user?.token) {
                throw new Error("Token is undefined");
            }
            else {
                const payload = {
                    routeKey: "academic.GetVisitorPassCategory", // 👈 replace with your actual routeKey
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
                    setVisitorCategories(parsedData);
                }
            }
        } catch (error) {
            console.error("Error fetching room numbers:", error);
        }
    };

    const GetVisitorRequest = async () => {
        try {


            setLoading(true); 

              if (!session?.user?.token) {
                throw new Error("Token is undefined");
            } 
            else
            {
            const payload = {
                routeKey: "academic.GetRequestGatePass", // 👈 replace with your actual routeKey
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
            if (response?.status === 'success' && response.ApiData) {
                const splitValue = String(session?.user?.token).split('NEXT2121ANG');
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setVisitorRequests(parsedData);
            } 
        }
        } catch (error) {
            console.error('Error fetching Central Mail data:', error);
        } finally {
            setLoading(false);
        }
    };



    const GetVisitorSubCategory = async (categoryId: string) => {
        debugger;
        try {
            setLoading(true);

            // Construct the payload similar to GetVisitorRequest
            const payload = {
                routeKey: "academic.GetVisitorPassSubCategory", // 👈 update to your actual routeKey
                method: "Post",
                body: {
                    CategoryId: categoryId,
                },
                IsFormData: false,
                IsQueryString: false,
            };

            // Get token and encryption key
            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");
            const splitValue = token.split("NEXT2121ANG");

            // Encrypt payload
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            // Make API call using same pattern as GetVisitorRequest
            const response = await GetCallapiActionAction(Data);

            // Handle response
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);

                // Bind SubCategory Data
                setVisitorSubCategories(parsedData);
                setShowSubCategory(parsedData.length > 0);
            } else {
                setVisitorSubCategories([]);
                setShowSubCategory(false);
            }
        } catch (error) {
            console.error("Error fetching Visitor SubCategories:", error);
            setVisitorSubCategories([]);
            setShowSubCategory(false);
        } finally {
            setLoading(false);
        }
    };






    const GetVisitorInfo = async (contactType: string) => {
        try {
            debugger;
            setLoading(true);

            // --- Construct unified payload ---
            const payload = {
                routeKey: "academic.getUserInfo", // 👈 update with actual backend routeKey
                method: "Post",
                body: {
                    ContactType: contactType,
                },
                IsFormData: false,
                IsQueryString: false,
            };

            // --- Token and Encryption ---
            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");
            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            // --- API Call (same unified action) ---
            const response = await GetCallapiActionAction(Data);

            // --- Handle Response ---
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);

                if (parsedData && parsedData.length > 0) {
                    const visitorInfo = parsedData[0];

                    // --- Set Form Fields Dynamically ---
                    formik.setFieldValue("visitorName", "");
                    if (contactType === "Father") {
                        formik.setFieldValue("visitorName", visitorInfo.fatherName || "");
                    } else {
                        formik.setFieldValue("visitorName", visitorInfo.motherName || "");
                    }

                    formik.setFieldValue("previousVisits", visitorInfo.earlyVisit || 0);
                    formik.setFieldValue("visitorPhone", visitorInfo.mobile || "");
                    formik.setFieldValue("visitorAddress", visitorInfo.cityName || "");
                    formik.setFieldValue("hostel", visitorInfo.hostelNameBlock || "");
                    formik.setFieldValue("roomNo", visitorInfo.roomNumber || "");
                    formik.setFieldValue(
                        "sponsoredBy",
                        (visitorInfo.registerationNumber ? `${visitorInfo.registerationNumber}::LPU` : "")
                    );
                    formik.setFieldValue("WardenEmpCode", visitorInfo.wardenEmployeeCode || "");
                } else {
                    // --- Clear form fields if no data ---
                    formik.setFieldValue("visitorName", "");
                    formik.setFieldValue("visitorPhone", "");
                    formik.setFieldValue("visitorAddress", "");
                    formik.setFieldValue("hostel", "");
                    formik.setFieldValue("roomNo", "");
                    formik.setFieldValue("sponsoredBy", "");
                    formik.setFieldValue("WardenEmpCode", "");
                }
            }
        } catch (error) {
            console.error("Error fetching Visitor Info:", error);
        } finally {
            setLoading(false);
        }
    };


    return (

        <Paper sx={{ p: 3, m: 3 }}>


            <Tabs value={activeTab} onChange={handleTabChange} centered sx={{ mb: 3 }}>
                <Tab label="Create Visitor Pass" />
                <Tab label="Your Requests" />
            </Tabs>

            {activeTab === 0 && (
                <form onSubmit={formik.handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }} >
                            <TextField
                                name="sponsoredBy"
                                label="Sponsored by"
                                value={formik.values.sponsoredBy}
                                onChange={formik.handleChange}
                                fullWidth
                                disabled
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                name="hostel"
                                label="Hostel"
                                value={formik.values.hostel}
                                onChange={formik.handleChange}
                                fullWidth
                                disabled
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                name="roomNo"
                                label="Room no."
                                value={formik.values.roomNo}
                                onChange={formik.handleChange}
                                fullWidth
                                disabled
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                <DatePicker
                                    label="Visit date"
                                    value={formik.values.visitDate}
                                    onChange={(date: Date | null) => {
                                        if (date) {
                                            formik.setFieldValue('visitDate', date);
                                            // Update validUpTo to be next day
                                            const nextDay = new Date(date);
                                            nextDay.setDate(nextDay.getDate() + 1);
                                            formik.setFieldValue('validUpTo', nextDay);
                                        }
                                    }}
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            error: formik.touched.visitDate && Boolean(formik.errors.visitDate),
                                            helperText: formik.touched.visitDate && formik.errors.visitDate
                                                ? String(formik.errors.visitDate)
                                                : undefined
                                        }
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                <DatePicker
                                    label="Valid upto"
                                    value={formik.values.validUpTo}
                                    onChange={(date: Date | null) => {
                                        if (date) {
                                            formik.setFieldValue('validUpTo', date);
                                        }
                                    }}
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            error: formik.touched.validUpTo && Boolean(formik.errors.validUpTo),
                                            helperText: formik.touched.validUpTo && formik.errors.validUpTo
                                                ? String(formik.errors.validUpTo)
                                                : undefined
                                        }
                                    }}
                                />
                            </LocalizationProvider>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>

                            <FormControl
                                fullWidth
                                error={formik.touched.visitorCategory && Boolean(formik.errors.visitorCategory)}
                            >
                                <InputLabel>Select category</InputLabel>
                                <Select
                                    name="visitorCategory"
                                    value={formik.values.visitorCategory}
                                    onChange={(e) => {
                                        const selectedCategoryName = e.target.value;
                                        formik.handleChange(e);

                                        // Reset dependent fields when category changes
                                        formik.setFieldValue('visitorSubCategory', '');
                                        formik.setFieldValue('miscCategory', '');
                                        formik.setFieldValue('visitorName', '');


                                        const selectedCategory = visitorCategories.find(
                                            (cat) => cat.categoryName === selectedCategoryName
                                        );

                                        if (selectedCategory) {
                                            GetVisitorSubCategory(selectedCategory.id);  // Fetch SubCategories using Category Id
                                        } else {
                                            setShowSubCategory(false);
                                            setVisitorSubCategories([]);
                                        }
                                    }}
                                    label="Select category"
                                >
                                    <MenuItem value="">Select</MenuItem>
                                    {visitorCategories.map((category) => (
                                        <MenuItem key={category.id} value={category.categoryName}>
                                            {category.categoryName}
                                        </MenuItem>
                                    ))}
                                </Select>

                                {formik.touched.visitorCategory && formik.errors.visitorCategory && (
                                    <FormHelperText>{formik.errors.visitorCategory}</FormHelperText>
                                )}
                            </FormControl>


                        </Grid>

                        {showSubCategory && (
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormControl
                                    fullWidth
                                    error={formik.touched.visitorSubCategory && Boolean(formik.errors.visitorSubCategory)}
                                >
                                    <InputLabel>Select sub category</InputLabel>

                                    <Select
                                        name="visitorSubCategory"
                                        value={formik.values.visitorSubCategory}
                                        onChange={(e) => {
                                            formik.handleChange(e);
                                            const selectedId = e.target.value;
                                            const selectedSubCategoryObj = visitorSubCategories.find(sc => sc.id === selectedId);

                                            if (selectedSubCategoryObj?.subCategoryName === 'Misc') {
                                                setShowMiscCategory(true);
                                            } else {
                                                setShowMiscCategory(false);
                                                formik.setFieldValue('miscCategory', '');
                                            }
                                        }}
                                        label="Select sub category"
                                    >
                                        <MenuItem value="">Select</MenuItem>
                                        {visitorSubCategories.map((subCat) => (
                                            <MenuItem key={subCat.id} value={subCat.id}>
                                                {subCat.subCategoryName}
                                            </MenuItem>
                                        ))}
                                    </Select>

                                    {formik.touched.visitorSubCategory && formik.errors.visitorSubCategory && (
                                        <FormHelperText>{formik.errors.visitorSubCategory}</FormHelperText>
                                    )}
                                </FormControl>
                            </Grid>
                        )}

                        {showMiscCategory && (
                            <Grid size={{ xs: 12, md: 6 }}>
                                <TextField
                                    name="miscCategory"
                                    label="Enter category detail"
                                    value={formik.values.miscCategory}
                                    onChange={formik.handleChange}
                                    fullWidth
                                    error={formik.touched.miscCategory && Boolean(formik.errors.miscCategory)}
                                    helperText={formik.touched.miscCategory && formik.errors.miscCategory}
                                />
                            </Grid>
                        )}

                        {/* {showRelation && ( */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControl component="fieldset" error={formik.touched.visitorRelation && Boolean(formik.errors.visitorRelation)}>
                                <Typography component="legend">Visitor relation</Typography>
                                <RadioGroup
                                    row
                                    name="visitorRelation"
                                    value={formik.values.visitorRelation}
                                    onChange={(e) => {
                                        formik.handleChange(e);
                                        const selectedRelation = e.target.value;

                                        formik.handleChange(e);

                                        // API call to get Visitor Info (passing selectedRelation as ContactType)
                                        GetVisitorInfo(selectedRelation);
                                    }}
                                >
                                    <FormControlLabel value="Father" control={<Radio />} label="Father" />
                                    <FormControlLabel value="Mother" control={<Radio />} label="Mother" />
                                </RadioGroup>
                                {formik.touched.visitorRelation && formik.errors.visitorRelation && (
                                    <FormHelperText>{formik.errors.visitorRelation}</FormHelperText>
                                )}
                            </FormControl>
                        </Grid>
                        {/* )} */}

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                name="visitorName"
                                label="Visitor name"
                                value={formik.values.visitorName}
                                onChange={formik.handleChange}
                                fullWidth
                                disabled
                                error={formik.touched.visitorName && Boolean(formik.errors.visitorName)}
                                helperText={formik.touched.visitorName && formik.errors.visitorName}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <TextField
                                name="visitorAddress"
                                label="Visitor coming from"
                                value={formik.values.visitorAddress}
                                onChange={formik.handleChange}
                                fullWidth
                                multiline
                                rows={2}
                                error={formik.touched.visitorAddress && Boolean(formik.errors.visitorAddress)}
                                helperText={formik.touched.visitorAddress && formik.errors.visitorAddress}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                name="visitorPhone"
                                label="Visitor phone no."
                                value={formik.values.visitorPhone}
                                onChange={formik.handleChange}
                                fullWidth
                                disabled
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                name="visitorEmail"
                                label="Visitor Email"
                                value={formik.values.visitorEmail}
                                onChange={formik.handleChange}
                                fullWidth
                                type="email"
                                error={formik.touched.visitorEmail && Boolean(formik.errors.visitorEmail)}
                                helperText={formik.touched.visitorEmail && formik.errors.visitorEmail}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                name="previousVisits"
                                label="No of previous visit"
                                value={formik.values.previousVisits}
                                onChange={formik.handleChange}
                                fullWidth
                                disabled
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField
                                name="numberOfPersons"
                                label="Number of persons"
                                value={formik.values.numberOfPersons}
                                onChange={formik.handleChange}
                                fullWidth
                                type="number"
                                inputProps={{ min: 1, max: 20 }}
                                error={formik.touched.numberOfPersons && Boolean(formik.errors.numberOfPersons)}
                                helperText={formik.touched.numberOfPersons && formik.errors.numberOfPersons}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <TextField
                                name="namesOfPersons"
                                label="Name of the persons visiting along"
                                value={formik.values.namesOfPersons}
                                onChange={formik.handleChange}
                                fullWidth
                                multiline
                                rows={2}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControl fullWidth error={formik.touched.vehicleType && Boolean(formik.errors.vehicleType)}>
                                <InputLabel>Vehicle type</InputLabel>
                                <Select
                                    name="vehicleType"
                                    value={formik.values.vehicleType}
                                    onChange={(e) => {
                                        formik.handleChange(e);
                                        // Reset vehicle fields when type changes
                                        formik.setFieldValue('vehicleModel', '');
                                        formik.setFieldValue('vehicleNo', '');
                                    }}
                                    label="Vehicle type"
                                >
                                    <MenuItem value="Select">Select</MenuItem>
                                    <MenuItem value="2 Wheelers">2 Wheelers</MenuItem>
                                    <MenuItem value="3 Wheelers">3 Wheelers</MenuItem>
                                    <MenuItem value="4 Wheelers">4 Wheelers</MenuItem>
                                    <MenuItem value="No Vehicle">No Vehicle</MenuItem>
                                </Select>
                                {formik.touched.vehicleType && formik.errors.vehicleType && (
                                    <FormHelperText>{formik.errors.vehicleType}</FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        {showVehicleFields && (
                            <>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        name="vehicleModel"
                                        label="Vehicle model"
                                        value={formik.values.vehicleModel}
                                        onChange={formik.handleChange}
                                        fullWidth
                                        error={formik.touched.vehicleModel && Boolean(formik.errors.vehicleModel)}
                                        helperText={formik.touched.vehicleModel && formik.errors.vehicleModel}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        name="vehicleNo"
                                        label="Vehicle no."
                                        value={formik.values.vehicleNo}
                                        onChange={formik.handleChange}
                                        fullWidth
                                        error={formik.touched.vehicleNo && Boolean(formik.errors.vehicleNo)}
                                        helperText={formik.touched.vehicleNo && formik.errors.vehicleNo}
                                    />
                                </Grid>
                            </>
                        )}

                        <Grid size={{ xs: 12, md: 6 }}>
                            <FormControl fullWidth error={formik.touched.scheduledTime && Boolean(formik.errors.scheduledTime)}>
                                <InputLabel>Scheduled time</InputLabel>
                                <Select
                                    name="scheduledTime"
                                    value={formik.values.scheduledTime}
                                    onChange={formik.handleChange}
                                    label="Scheduled time"
                                >
                                    {timeOptions.map(time => (
                                        <MenuItem key={time} value={time}>{time}</MenuItem>
                                    ))}
                                </Select>
                                {formik.touched.scheduledTime && formik.errors.scheduledTime && (
                                    <FormHelperText>{formik.errors.scheduledTime}</FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <FormControl component="fieldset">
                                <Typography component="legend">Guest house reserved</Typography>
                                <RadioGroup
                                    row
                                    name="guestHouseReserved"
                                    value={formik.values.guestHouseReserved}
                                    onChange={(e) => {
                                        formik.handleChange(e);
                                        if (e.target.value === '0') {
                                            formik.setFieldValue('guestHouseDetails', '');
                                        }
                                    }}
                                >
                                    <FormControlLabel value="1" control={<Radio />} label="Yes" />
                                    <FormControlLabel value="0" control={<Radio />} label="No" />
                                </RadioGroup>
                            </FormControl>
                        </Grid>

                        {showGuestHouseDetails && (
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    name="guestHouseDetails"
                                    label="Guest house detail"
                                    value={formik.values.guestHouseDetails}
                                    onChange={formik.handleChange}
                                    fullWidth
                                    multiline
                                    rows={2}
                                    error={formik.touched.guestHouseDetails && Boolean(formik.errors.guestHouseDetails)}
                                    helperText={formik.touched.guestHouseDetails && formik.errors.guestHouseDetails}
                                />
                            </Grid>
                        )}

                        <Grid size={{ xs: 12 }}>
                            <FormControl error={formik.touched.termsAccepted && Boolean(formik.errors.termsAccepted)}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            name="termsAccepted"
                                            checked={formik.values.termsAccepted}
                                            onChange={formik.handleChange}
                                            color="primary"
                                        />
                                    }
                                    label="I will close the meeting after the visit is over or cancel"
                                />
                                {formik.touched.termsAccepted && formik.errors.termsAccepted && (
                                    <FormHelperText>{formik.errors.termsAccepted}</FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12 }} sx={{ textAlign: 'center' }}>
                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                sx={{ mr: 2 }}
                                disabled={submitting}
                            >
                                {submitting ? (
                                    <>
                                        <CircularProgress size={24} sx={{ mr: 1 }} />
                                        Submitting...
                                    </>
                                ) : (
                                    'Submit'
                                )}
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => formik.resetForm()}
                                disabled={submitting}
                            >
                                Reset
                            </Button>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Paper elevation={2} sx={{ p: 2, backgroundColor: '#FA896B' }}>
                                <Typography variant="h6" gutterBottom>
                                    :::NOTE:::
                                </Typography>
                                <Typography paragraph>
                                    1. Visitor to exit the campus from Main Gate 1-A.
                                </Typography>
                                <Typography paragraph>
                                    2. Visitor should deposit the pass at Main Gate 1-A after obtaining the signature
                                    of the person visited.
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </form>
            )}

            {activeTab === 1 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Actions</TableCell>
                                <TableCell>Actions</TableCell>
                                <TableCell>Gate Pass No.</TableCell>
                                <TableCell>Scheduled Date</TableCell>
                                <TableCell>Visitor Name</TableCell>
                                <TableCell>Number of Persons</TableCell>
                                <TableCell>Visitor Address</TableCell>
                                <TableCell>Phone No</TableCell>
                                <TableCell>Vehicle Type</TableCell>
                                <TableCell>Vehicle No</TableCell>
                                <TableCell>Scheduled Time</TableCell>
                                <TableCell>Meeting Time Out</TableCell>
                                <TableCell>Is Cancelled</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                // Loading skeleton
                                Array.from(new Array(5)).map((_, index) => (
                                    <TableRow key={index}>
                                        <TableCell colSpan={12}>
                                            <Skeleton variant="rectangular" height={40} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : visitorRequests.length > 0 ? (
                                visitorRequests.map((request) => (
                                    <TableRow key={request.visitorId}>
                                        <TableCell>
                                            <Button
                                                component="button"
                                                onClick={() => handleCancelRequest(request.visitorId)}
                                                sx={{ mr: 1 }}
                                                disabled={
                                                    (request.datetimeOut && request.datetimeOut.trim() !== "NA") ||
                                                    request.isCancelled === true
                                                }
                                            >
                                                Cancel
                                            </Button>
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                component="button"
                                                onClick={() => handleMeetingHeld(request.visitorId)}
                                                disabled={
                                                    (request.datetimeOut && request.datetimeOut.trim() !== "NA") ||
                                                    request.isCancelled === true
                                                }
                                            >
                                                MeetingHeld
                                            </Button>
                                        </TableCell>

                                        <TableCell>{request.gatePassNo}</TableCell>
                                        <TableCell>{request.scheduledDate}</TableCell>
                                        <TableCell>{request.name}</TableCell>
                                        <TableCell>{request.numberOfPersons}</TableCell>
                                        <TableCell>{request.address}</TableCell>
                                        <TableCell>{request.phone}</TableCell>
                                        <TableCell>{request.vehicleType}</TableCell>
                                        <TableCell>{request.vehicleNo}</TableCell>
                                        <TableCell>{request.scheduledTime}</TableCell>
                                        <TableCell>{request.datetimeOut || '-'}</TableCell>
                                        <TableCell>
                                            {request.isCancelled === true
                                                ? 'Yes'
                                                : request.isCancelled === false
                                                    ? 'No'
                                                    : '-'}
                                        </TableCell>

                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={12} align="center">
                                        No visitor requests found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}


            {/* Snackbar for notifications */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    // severity={snackbar.severity}
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Paper>
    );
};

export default VisitorGatePass;