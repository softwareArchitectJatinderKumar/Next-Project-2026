"use client";
import { useEffect, useState } from "react";
import {
    Box,
    Grid,
    Typography,
    TextField,
    Button,
    MenuItem,
    Snackbar,
    Alert,
    Checkbox,
    FormControlLabel,
    Skeleton,
    Theme,
    AlertColor,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { GetInsertInternationalStudentResidenceAction } from "@/app/actions/ResidenceDetailsforDayScholarsAction/GetInsertInternationalStudentResidenceAction";
import { GetInternationalFilledDetailsAction } from "@/app/actions/ResidenceDetailsforDayScholarsAction/GetInternationalFilledDetailsAction";

interface FormValues {
    residence: string;
    houseNo: string;
    street: string;
    village: string;
    city: string;
    mobile: string;
    emergencyContact: string;
    email: string;
    sameAsCurrent: boolean;
    landlordName: string;
    landlordMobile: string;
    landlordHouseNo: string;
    landlordStreet: string;
    landlordVillage: string;
    landlordCity: string;
    undertaking: boolean;
}

export default function InternationalStudentsResidence() {
    const [loading, setLoading] = useState(true);
    const { data: session } = useSession();

    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: AlertColor;
    }>({
        open: false,
        message: "",
        severity: "success",
    });

    useEffect(() => {

        setTimeout(() => setLoading(false), 1500);
    }, []);

    const formik = useFormik<FormValues>({
        initialValues: {
            residence: "",
            houseNo: "",
            street: "",
            village: "",
            city: "",
            mobile: "",
            emergencyContact: "",
            email: "",
            sameAsCurrent: false,
            landlordName: "",
            landlordMobile: "",
            landlordHouseNo: "",
            landlordStreet: "",
            landlordVillage: "",
            landlordCity: "",
            undertaking: false,
        },
        validationSchema: Yup.object({
            residence: Yup.string().required("Please select residence"),
            houseNo: Yup.string().required("House No is required"),
            street: Yup.string().required("Street is required"),
            village: Yup.string().required("Village/Colony/Nagar is required"),
            city: Yup.string().required("City is required"),
            mobile: Yup.string()
                .matches(/^[1-9][0-9]{9}$/, "Enter valid 10-digit mobile number")
                .required("Mobile number is required"),
            emergencyContact: Yup.string()
                .matches(/^[1-9][0-9]{9}$/, "Enter valid 10-digit emergency contact")
                .required("Emergency contact is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            landlordName: Yup.string().required("Landlord/Guardian name is required"),
            landlordMobile: Yup.string()
                .matches(/^[1-9][0-9]{9}$/, "Enter valid 10-digit mobile number")
                .required("Landlord mobile number is required"),
            landlordHouseNo: Yup.string().required("House No is required"),
            landlordStreet: Yup.string().required("Street is required"),
            landlordVillage: Yup.string().required("Village/Colony/Nagar is required"),
            landlordCity: Yup.string().required("City is required"),
            undertaking: Yup.bool().oneOf([true], "You must accept the undertaking"),
        }),
        onSubmit: async (values, { resetForm }) => {
            try {

                const payload = {
                    routeKey: "hostel.GetInsertInternationalStudentResidence",
                    method: "Post",
                    body: {
                        ResidenceType: values.residence,
                        CurrentHouseNo: values.houseNo,
                        CurrentStreet: values.street,
                        CurrentArea: values.village,
                        CurrentCity: values.city,
                        LandLordName: values.landlordName,
                        LandLordPhoneNumber: values.landlordMobile,
                        LandLordHouseNo: values.landlordHouseNo,
                        LandLordStreet: values.landlordStreet,
                        LandLordArea: values.landlordVillage,
                        LandLordCity: values.landlordCity,
                        IsAddressSameAsCurrent: values.sameAsCurrent,
                        StudentMobileNumber: values.mobile,
                        EmergencyContactNumber: values.emergencyContact,
                        StudentEmailId: values.email,
                    },
                    IsFormData: false,
                    IsQueryString: false,
                };

                const token = session?.user?.token;
                if (!token) throw new Error("Token missing");

                const splitValue = token.split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(payload);
                const { Data } = encryptData(credentialsJson, splitValue[1]);

                const response = await GetInsertInternationalStudentResidenceAction(Data);

                if (response?.status === "success" && response.ApiData) {
                    const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
                    const decryptedData = decryptDataforResponse(
                        response.ApiData,
                        splitValue2[1]
                    );
                    const parsedData = JSON.parse(decryptedData);

                    setSnackbar({
                        open: true,
                        message:"Form submitted successfully!",
                        severity: "success",
                    });

                    resetForm();
                     GetFilledDetails();
                }
            } catch (error) {
                console.error(error);
                setSnackbar({
                    open: true,
                    message: "Something went wrong while submitting!",
                    severity: "error",
                });
            }
        }

    });
    useEffect(() => {
        GetFilledDetails();
    }, []);






    const GetFilledDetails = async () => {
        try {

            const payload = {
                routeKey: "hostel.GetFilledInternationalStudentResidenceDetails",
                method: "Post",
                body: {
                    VId: "0"
                },
                IsFormData: false,
                IsQueryString: false,
            };
            const token = session?.user?.token;
            if (!token) throw new Error("Token missing");

            const splitValue = token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(payload);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await GetInternationalFilledDetailsAction(Data);
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                debugger;
                formik.setValues({
                    residence: parsedData[0].residenceType || "",
                    houseNo: parsedData[0].currentHouseNo || "",
                    street: parsedData[0].currentStreet || "",
                    village: parsedData[0].currentArea || "",
                    city: parsedData[0].currentCity || "",
                    landlordName: parsedData[0].landLordName || "",
                    landlordMobile: parsedData[0].landLordPhoneNumber || "",
                    landlordHouseNo: parsedData[0].landLordHouseNo || "",
                    landlordStreet: parsedData[0].landLordStreet || "",
                    landlordVillage: parsedData[0].LandLordArea || "",
                    landlordCity: parsedData[0].landLordCity || "",
                    sameAsCurrent: parsedData[0].isAddressSameAsCurrent || false,
                    mobile: parsedData[0].studentMobileNumber || "",
                    emergencyContact: parsedData[0].emergencyContactNumber || "",
                    email: parsedData[0].studentEmailId || "",
                    undertaking: parsedData[0].undertaking || false, 
                });



            }
        } catch (error) {
            console.error("Error fetching Student Info:", error);
        }
    };

    const handleSameAsCurrent = (checked: boolean) => {
        formik.setFieldValue("sameAsCurrent", checked);
        if (checked) {

            formik.setFieldValue("landlordHouseNo", formik.values.houseNo);
            formik.setFieldValue("landlordStreet", formik.values.street);
            formik.setFieldValue("landlordVillage", formik.values.village);
            formik.setFieldValue("landlordCity", formik.values.city);
        } else {

            formik.setFieldValue("landlordHouseNo", "");
            formik.setFieldValue("landlordStreet", "");
            formik.setFieldValue("landlordVillage", "");
            formik.setFieldValue("landlordCity", "");
        }
    };

    const handleReset = () => {
        formik.resetForm();
    };

    if (loading) {

        return (
            <Box p={3}>
                <Skeleton variant="text" width={250} height={40} sx={{ mx: "auto", mb: 3 }} />
                <Grid container spacing={2}>
                    {Array.from({ length: 10 }).map((_, i) => (
                        <Grid key={i} size={{ xs: 12, md: 6 }}>
                            <Skeleton variant="rectangular" height={56} sx={{ borderRadius: 1 }} />
                        </Grid>
                    ))}
                    <Grid size={{ xs: 12 }}>
                        <Skeleton variant="rectangular" height={40} width={200} sx={{ mx: "auto" }} />
                    </Grid>
                </Grid>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                backgroundColor: (theme) => theme.palette.background.paper,
                // borderRadius: (theme: Theme) => Number(theme.shape.borderRadius / 18),
                p: "30px 25px 20px",
                marginBottom: "30px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            <Typography variant="h5" gutterBottom fontWeight="bold" align="center">
                Student Residence Details
            </Typography>

            <form onSubmit={formik.handleSubmit}>
                <Grid container spacing={2}>
                    {/* Residence type */}
                    <Grid size={{ xs: 12 }}>
                        <TextField
                            select
                            fullWidth
                            id="residence"
                            name="residence"
                            label="Select Residence Type"
                            value={formik.values.residence}
                            onChange={formik.handleChange}
                            error={formik.touched.residence && Boolean(formik.errors.residence)}
                            helperText={formik.touched.residence && formik.errors.residence}
                        >
                            <MenuItem value="">Select</MenuItem>
                            <MenuItem value="PG">Paying Guest (PG)</MenuItem>
                            <MenuItem value="Rented Apartment">Rented Apartment/House</MenuItem>
                            <MenuItem value="Staying with Guardians">Staying with Guardians</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                            Current Indian Address Details
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{ color: "error.main", fontStyle: "italic", mt: 0.5 }}
                        >
                            Note: Please mention the exact residential address of the place where you are residing
                            outside the campus. In case of any change, it is your responsibility to update the address.
                        </Typography>
                    </Grid>


                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="houseNo"
                            name="houseNo"
                            label="House No."
                            value={formik.values.houseNo}
                            onChange={formik.handleChange}
                            error={formik.touched.houseNo && Boolean(formik.errors.houseNo)}
                            helperText={formik.touched.houseNo && formik.errors.houseNo}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="street"
                            name="street"
                            label="Street"
                            value={formik.values.street}
                            onChange={formik.handleChange}
                            error={formik.touched.street && Boolean(formik.errors.street)}
                            helperText={formik.touched.street && formik.errors.street}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="village"
                            name="village"
                            label="Village/Colony/Nagar"
                            value={formik.values.village}
                            onChange={formik.handleChange}
                            error={formik.touched.village && Boolean(formik.errors.village)}
                            helperText={formik.touched.village && formik.errors.village}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            select
                            fullWidth
                            id="city"
                            name="city"
                            label="City"
                            value={formik.values.city}
                            onChange={formik.handleChange}
                            error={formik.touched.city && Boolean(formik.errors.city)}
                            helperText={formik.touched.city && formik.errors.city}
                        >
                            <MenuItem value="">Select</MenuItem>
                            <MenuItem value="Amritsar">Amritsar</MenuItem>
                            <MenuItem value="Jalandhar">Jalandhar</MenuItem>
                            <MenuItem value="Phagwara">Phagwara</MenuItem>
                            <MenuItem value="Ludhiana">Ludhiana</MenuItem>
                            <MenuItem value="Hoshiarpur">Hoshiarpur</MenuItem>
                            <MenuItem value="Kapurthala">Kapurthala</MenuItem>
                            <MenuItem value="Philaur">Philaur</MenuItem>
                        </TextField>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="mobile"
                            name="mobile"
                            label="Student's Indian Mobile Number"
                            value={formik.values.mobile}
                            onChange={formik.handleChange}
                            error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                            helperText={formik.touched.mobile && formik.errors.mobile}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="emergencyContact"
                            name="emergencyContact"
                            label="Emergency Contact Number"
                            value={formik.values.emergencyContact}
                            onChange={formik.handleChange}
                            error={formik.touched.emergencyContact && Boolean(formik.errors.emergencyContact)}
                            helperText={formik.touched.emergencyContact && formik.errors.emergencyContact}
                        />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <TextField
                            fullWidth
                            id="email"
                            name="email"
                            label="Student's Email Id"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            error={formik.touched.email && Boolean(formik.errors.email)}
                            helperText={formik.touched.email && formik.errors.email}
                        />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                            Indian Landlord/Guardian's Address Details
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{ color: "error.main", fontStyle: "italic", mt: 0.5 }}
                        >
                            Note: Please mention the exact landlord/guardian's details. It is your responsibility to update the address.
                        </Typography>

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={formik.values.sameAsCurrent}
                                    onChange={(e) => handleSameAsCurrent(e.target.checked)}
                                />
                            }
                            label="Same as Current Address"
                        />
                    </Grid>



                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="landlordName"
                            name="landlordName"
                            label="Landlord/Guardian's Name"
                            value={formik.values.landlordName}
                            onChange={formik.handleChange}
                            error={formik.touched.landlordName && Boolean(formik.errors.landlordName)}
                            helperText={formik.touched.landlordName && formik.errors.landlordName}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="landlordMobile"
                            name="landlordMobile"
                            label="Landlord/Guardian's Mobile Number"
                            value={formik.values.landlordMobile}
                            onChange={formik.handleChange}
                            error={formik.touched.landlordMobile && Boolean(formik.errors.landlordMobile)}
                            helperText={formik.touched.landlordMobile && formik.errors.landlordMobile}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="landlordHouseNo"
                            name="landlordHouseNo"
                            label="House No."
                            value={formik.values.landlordHouseNo}
                            onChange={formik.handleChange}
                            error={formik.touched.landlordHouseNo && Boolean(formik.errors.landlordHouseNo)}
                            helperText={formik.touched.landlordHouseNo && formik.errors.landlordHouseNo}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="landlordStreet"
                            name="landlordStreet"
                            label="Street"
                            value={formik.values.landlordStreet}
                            onChange={formik.handleChange}
                            error={formik.touched.landlordStreet && Boolean(formik.errors.landlordStreet)}
                            helperText={formik.touched.landlordStreet && formik.errors.landlordStreet}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            id="landlordVillage"
                            name="landlordVillage"
                            label="Village/Colony/Nagar"
                            value={formik.values.landlordVillage}
                            onChange={formik.handleChange}
                            error={formik.touched.landlordVillage && Boolean(formik.errors.landlordVillage)}
                            helperText={formik.touched.landlordVillage && formik.errors.landlordVillage}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            select
                            fullWidth
                            id="landlordCity"
                            name="landlordCity"
                            label="City"
                            value={formik.values.landlordCity}
                            onChange={formik.handleChange}
                            error={formik.touched.landlordCity && Boolean(formik.errors.landlordCity)}
                            helperText={formik.touched.landlordCity && formik.errors.landlordCity}
                        >
                            <MenuItem value="">Select</MenuItem>
                            <MenuItem value="Amritsar">Amritsar</MenuItem>
                            <MenuItem value="Jalandhar">Jalandhar</MenuItem>
                            <MenuItem value="Phagwara">Phagwara</MenuItem>
                            <MenuItem value="Ludhiana">Ludhiana</MenuItem>
                            <MenuItem value="Hoshiarpur">Hoshiarpur</MenuItem>
                            <MenuItem value="Kapurthala">Kapurthala</MenuItem>
                            <MenuItem value="Philaur">Philaur</MenuItem>
                        </TextField>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={formik.values.undertaking}
                                    onChange={formik.handleChange}
                                    name="undertaking"
                                />
                            }
                            label="The above information given by me is correct and true to the best of my knowledge and nothing has been concealed therein. If anything in my information above proves to be wrong, I shall be liable for action as per University rules and regulations."
                        />
                        {formik.touched.undertaking && formik.errors.undertaking && (
                            <Typography color="error" variant="body2">
                                {formik.errors.undertaking}
                            </Typography>
                        )}
                    </Grid>




                    {/* Submit & Reset */}
                    <Grid size={{ xs: 12 }} display="flex" justifyContent="center" gap={2}>
                        <Button type="submit" variant="contained" color="primary">
                            Submit
                        </Button>
                        <Button type="button" variant="outlined" color="secondary" onClick={handleReset}>
                            Reset
                        </Button>
                    </Grid>
                </Grid>
            </form>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={10000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
            </Snackbar>
        </Box>
    );
}
