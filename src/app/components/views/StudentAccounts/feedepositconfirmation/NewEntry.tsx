import { styled, Typography, Box, Autocomplete, TextField, Stack, Chip, Alert, Divider, Button, Checkbox, FormControl, FormControlLabel, FormGroup, IconButton, InputAdornment, FormHelperText, useMediaQuery, Snackbar } from "@mui/material";
import FileUploadField from "../CommonComponents/FileUplaodField";
import { Formik, FormikProvider, useFormik } from "formik";
import * as yup from 'yup';
import { useEffect, useMemo, useRef, useState } from "react";
import { Translation } from "react-i18next";
import { AccountBalance, AirportShuttle, ArrowDownward, ArrowDropDown, ArrowDropDownCircle, CurrencyRupee, Dehaze, Domain, ExpandLess, ExpandMore, KeyboardArrowDown, KeyboardArrowRight, School } from "@mui/icons-material";
import { IconArrowAutofitDownFilled } from "@tabler/icons-react";
import FormikTextField from "../CommonComponents/FormikTextField";
import { propsStateInitializer } from "@mui/x-data-grid/internals";
import PaymentModeSelector from "./PaymentModeSelector";
import { getLPUBankAccountsList } from "@/app/actions/StudentAccounts/feedepositconfirmation/getLPUBankAccountsList";
import { GetStudentFeeBalance } from "@/app/actions/StudentAccounts/feedepositconfirmation/getStudentFeeBalance";
import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { sendDepositFeeFile } from "@/app/actions/StudentAccounts/feedepositconfirmation/sendDepositFeeFile";
import { submitDepositFeeIntry } from "@/app/actions/StudentAccounts/feedepositconfirmation/submitDepositFeeIntry";
import Loading from "@/app/loading";
import LoadingSkeleton from "../../placementCourseDeregistration/LoadingSkeleton";

export const CustomFormLabel = styled(({ children, htmlFor, ...props }: any) => (
    <Typography
        variant="subtitle1"
        fontWeight={600}
        {...props}

        component="label"
        htmlFor={htmlFor}
    > {children}</Typography>
))(() => ({
    marginLeft: '5px',
    marginBottom: '5px',
    marginTop: '5px',
    display: 'block',
}));
const TextFilledText = [{
    name: "AccountHolderName", label: "Account Holder's Name", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}, {
    name: "AccountNumber", label: "Account Holder's Account Number", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}, {
    name: "BankName", label: " Account Holder's Bank Name", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}, {
    name: "UTR", label: "UTR Reference No. / ATM Transfer No.", props: {
        endAdornment: (
            <InputAdornment position="start">
                <AccountBalance />
            </InputAdornment>
        ),
    }
}, {
    name: "StudentContact", label: "Student Contact Number", props: {
        startAdornment: (
            <InputAdornment position="start">
                <Typography>+91</Typography>
            </InputAdornment>
        ),
    }
}]

const TextFilled = [
    {
        name: "TutionFee", label: "Tution Fee", props: {
            endAdornment: (
                <InputAdornment position="start">
                    <School />
                </InputAdornment>
            ),
        }
    },
    {
        name: "HostelFee", label: "Hostel Fee", props: {
            endAdornment: (
                <InputAdornment position="start">
                    <Domain />
                </InputAdornment>
            ),
        }
    },
    {
        name: "TransportFee", label: "Transport Fee", props: {
            endAdornment: (
                <InputAdornment position="start">
                    <AirportShuttle />
                </InputAdornment>
            ),
        }
    },
    {
        name: "OtherFee", label: "Other Fee", props: {
            endAdornment: (
                <InputAdornment position="start">
                    <Dehaze />
                </InputAdornment>
            ),
        }
    }
];


export default function NewEntry({ registerationNumber }: any) {
    const { data: session } = useSession();

    console.log("on render");


    const [feeError, setFeeError] = useState(true);
    const [bankAccountsList, setBankAccountsList] = useState<any>([]);
    const [studentFeeBalance, setStudentFeeBalance] = useState<any>();
    const [checked, setChecked] = useState(false);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState({ message: "", status: "" });
    const xs = useMediaQuery("(max-width:600px)");
    const [allSectionCheck, setAllSectionCheck] = useState({
        feeDetails: true,
        TranslationDetails: true,
        fileUpload: true
    });

    const fetchBankAccountNoRef = useRef(false);
    const fetchCurrentBalanceRef = useRef(false);

    type bankNameType = { value: string, label: string }
    const bankName: bankNameType[] = [
        {
            value: "PnbAccNo",
            label: "PNB"
        },
        {
            value: "HDFC",
            label: "HDFC"
        },
        {
            value: "ICICI",
            label: "ICICI"
        },
        {
            value: "Axis",
            label: "Axis"
        }
    ]

    const options = ["Demand Draft", "Net Banking/ATM", "Bank to Bank Transfer", "Paytm", "UPI", "Cash Deposit"];



    const fetchBankAccountNo = async () => {
        console.log("fetching bank account no");

        const formData = {
            Vid: registerationNumber,
            "InputData": {
                BankName: formik.values.UPIBank.value
            }
        }

        try {
            // const data = await getLPUBankAccountsList(formData);
            // console.log(data);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await getLPUBankAccountsList(formData);
            // const pdfResponse = await getPropertyValueForBankLoan(registerationNumber);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            // formik.setFieldValue("LPUAccountNumber", parsedData[0]?.AccountNumber);
            setBankAccountsList(parsedData?.length > 0 && parsedData[0].Message ? [] : parsedData?.map((item: any) => Number(item.AccountNo)));

        } catch (error) {
            console.log(error);
        }

    }



    const fetchCurrentBalance = async () => {

        if (fetchCurrentBalanceRef.current) return;
        console.log("fetching current balance");
        const formData = {
            VId: registerationNumber,
            InputData: {
                BalanceType: "C",
                IncludeCompoundingFee: "True"
            }
        }

        try {
            // const data = await getLPUBankAccountsList(formData);
            // console.log(data);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await GetStudentFeeBalance(formData);
            // const pdfResponse = await getPropertyValueForBankLoan(registerationNumber);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            // formik.setFieldValue("LPUAccountNumber", parsedData[0]?.AccountNumber);
            setStudentFeeBalance(parsedData?.length > 0 && parsedData[0].Message ? "" : parsedData[0]?.CurrentBalance);

        } catch (error) {
            console.log(error);
        }
        finally {
            fetchCurrentBalanceRef.current = true;
        }
    }

    const validationSchema = yup.object({

        PaymentMode: yup.string()
            .required("Payment Mode is required"),
        Date: yup.date()
            .required("Date is required"),

        UPIBank: yup.object()
            .required("UPI / Bank is required"),

        LPUAccountNumber: yup.string()
            .matches(/^[0-9]+$/, "Account number must be digits only")

            .required("LPU Account Number is required"),

        TutionFee: yup
            .number()
            .nullable()
            .typeError("Tuition Fee must be a number")
            .min(0, "Tuition Fee cannot be negative")
            .test(
                "",
                "",
                function (value) {
                    const { HostelFee, TransportFee, OtherFee } = this.parent;
                    setFeeError(!!(value || HostelFee || TransportFee || OtherFee))
                    return !!(value || HostelFee || TransportFee || OtherFee);
                }
            ),


        HostelFee: yup.number()
            .typeError("Hostel Fee must be a number")
            .min(0, "Hostel Fee cannot be negative"),


        TransportFee: yup.number()
            .typeError("Transport Fee must be a number")
            .min(0, "Transport Fee cannot be negative"),


        OtherFee: yup.number()
            .typeError("Other Fee must be a number")
            .min(0, "Other Fee cannot be negative"),


        AccountHolderName: yup.string()
            .matches(/^[a-zA-Z\s]+$/, "Name should only contain letters")
            .required("Account Holder's Name is required"),

        AccountNumber: yup.string()
            .matches(/^[0-9]+$/, "Account number must be digits only")
            .required("Account Number is required"),

        BankName: yup.string()
            .required("Bank Name is required"),

        UTR: yup.string()
            // .min(6, "UTR / Reference number must be at least 6 characters")
            .required("UTR Reference No. is required"),

        StudentContact: yup.string()
            .matches(/^[0-9]{10}$/, "Contact must be exactly 10 digits")
            .required("Student Contact Number is required"),

        fileUpload: yup.mixed()
            .required("File upload is required")
    })


    const formik = useFormik({
        initialValues: {
            PaymentMode: null,
            Date: '',
            UPIBank: { value: "", label: "" },
            LPUAccountNumber: '',
            TutionFee: '',
            HostelFee: '',
            TransportFee: '',
            OtherFee: '',
            AccountHolderName: '',
            AccountNumber: '',
            BankName: '',
            UTR: '',
            StudentContact: '',
            fileUpload: '',

        },
        validationSchema,
        validateOnChange: false,
        validateOnBlur: true,
        onSubmit: async (values) => {

            console.log("On submit running")
            try {
                setLoading(true);
                const fileStatus = await sendDepositFeeFile(registerationNumber, values.fileUpload);
                console.log(fileStatus);
                if (fileStatus.status == "success") {
                    console.log("now going to submit the request")
                    const { ApiData, message, status } = await submitDepositFeeIntry({ ...values, VId: registerationNumber, fileName: fileStatus.ApiData[0]?.value })
                    console.log(ApiData, message, status);
                    if (status === "success") {
                        if (!session?.user?.token) throw new Error("Session token is missing");
                        let splitValue = String(session.user.token).split("NEXT2121ANG");
                        if (!splitValue[1]) throw new Error("Invalid token format");
                        const decryptedData = decryptDataforResponse(ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
                        if (parsedData[0]?.outputData) {
                            setMessage({ message: "Form Submitted Successfully", status: "success" });
                        }
                        else {

                            setMessage({ ...parsedData[0], status: status });
                        }
                        setOpen(true);
                        console.log(parsedData[0]);
                        formik.resetForm();


                    }
                    else {
                        setMessage({ message: message, status: status });
                        setOpen(true);
                    }
                }
                else {
                    setMessage({ message: fileStatus.message, status: fileStatus.status });
                    setOpen(true);
                }

            } catch (error: any) {
                console.log(error);
                setMessage({ message: error.message, status: "error" });
                setOpen(true);
            } finally {
                setLoading(false);
            }




        },
    })

    useEffect(() => {

        console.log("Fetching for");
        fetchBankAccountNo(); // now runs AFTER value is updated

    }, [formik.values.UPIBank]);

    useEffect(() => {

        fetchCurrentBalance();
    }, [session]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: "flex-end", bgcolor: "background.paper", width: '100%', minHeight: 500 }} >
            <Chip color="secondary" sx={{ m: 3, mb: 1, fontWeight: 600, borderRadius: .5 }} label={`Current Amount-${studentFeeBalance ?? "Loading..."}`} />
            <Divider />
            <FormikProvider value={formik}>
                <form onSubmit={formik.handleSubmit} onReset={formik.handleReset} style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Stack sx={{
                        p: 3,
                        width: "100%", gap: 4
                    }}>
                        <Box sx={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: "column",
                            gap: 4,
                            columnGap: 6,

                        }}>

                            <Box
                                sx={{

                                    display: "grid",
                                    alignItems: "center",
                                    gridTemplateColumns: { md: "3fr 1fr", xs: "1fr" },
                                    gap: 2,
                                    gridTemplateRows: { md: "1fr", xs: "1fr 1fr " },
                                }}
                            >
                                {xs ? <Box sx={{ alignSelf: "flex-end", display: 'flex', flexDirection: 'column', alignItems: "flex-start" }}>
                                    <Autocomplete
                                        id="PaymentMode"
                                        options={options}
                                        value={formik.values.PaymentMode || null}
                                        onChange={(_, value) =>
                                            formik.setFieldValue("PaymentMode", value)




                                        }
                                        onBlur={() => formik.setFieldTouched("PaymentMode", true)}
                                        // mark touched
                                        renderInput={(params) => (
                                            <TextField
                                                sx={{
                                                    "& .MuiOutlinedInput-root": {
                                                        "& fieldset": {
                                                            borderColor: formik.touched.PaymentMode && formik.errors.PaymentMode
                                                                ? "error.main"
                                                                : "", // normal color
                                                        },
                                                        "&:hover fieldset": {
                                                            borderColor: formik.touched.PaymentMode && formik.errors.PaymentMode
                                                                ? "error.dark"
                                                                : "primary.main",
                                                        },
                                                        "&.Mui-focused fieldset": {
                                                            borderColor: formik.touched.PaymentMode && formik.errors.PaymentMode
                                                                ? "error.main"
                                                                : "primary.main",
                                                        },
                                                    },
                                                }}
                                                {...params}
                                                label="Paid Fee Through"

                                            />
                                        )}
                                        sx={{
                                            width: "100%",

                                        }}
                                    />
                                    {Boolean(formik.errors.PaymentMode && formik.touched.PaymentMode) && (
                                        <Typography variant="body2" sx={{ pl: 2, color: "error.main" }}>
                                            {formik.errors.PaymentMode}
                                        </Typography>
                                    )}
                                </Box> :


                                    <PaymentModeSelector formik={formik} options={options} />

                                }
                                {/* <Box>
                                <CustomFormLabel htmlFor="Date">Date</CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="Date"
                                    name="Date"
                                    type="date"
                                    // sx={{ width: 300 }}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                    value={formik.values.Date}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.Date && Boolean(formik.errors.Date)}
                                    helperText={formik.touched.Date && formik.errors.Date}
                                />

                            </Box> */}
                                <FormikTextField
                                    // key={index}
                                    name={"Date"}
                                    label={"Date"}
                                    type="date"

                                />
                            </Box>
                            {/* UPI Bank */}
                            <Box sx={{ display: "grid", gridTemplateColumns: { md: "1fr 1fr", xs: "1fr" }, gap: 2 }}>
                                <Box sx={{ alignSelf: "flex-end", display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%" }}>
                                    <Autocomplete
                                        id="UPIBank"
                                        options={bankName} // 
                                        // allow typing custom bank name also
                                        getOptionLabel={(option) => (option.label)}
                                        isOptionEqualToValue={(opt, val) => opt.value === val.value}
                                        value={formik.values.UPIBank || { value: "", label: "" }}
                                        onChange={(_, value) => {


                                            formik.setFieldValue("UPIBank", value)
                                            formik.setFieldValue("LPUAccountNumber", "")

                                        }
                                        }
                                        onBlur={() => formik.setFieldTouched("UPIBank", true)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="UPI Bank"
                                                sx={{
                                                    "& .MuiOutlinedInput-root": {
                                                        "& fieldset": {
                                                            borderColor: formik.touched.UPIBank && formik.errors.UPIBank
                                                                ? "error.main"
                                                                : "",
                                                        },
                                                        "&:hover fieldset": {
                                                            borderColor: formik.touched.UPIBank && formik.errors.UPIBank
                                                                ? "error.dark"
                                                                : "primary.main",
                                                        },
                                                        "&.Mui-focused fieldset": {
                                                            borderColor: formik.touched.UPIBank && formik.errors.UPIBank
                                                                ? "error.main"
                                                                : "primary.main",
                                                        },
                                                    },
                                                }}
                                            />
                                        )}
                                        sx={{ width: "100%" }}
                                    />
                                    {Boolean(formik.errors.UPIBank && formik.touched.UPIBank) && (
                                        <Typography variant="body2" sx={{ pl: 2, color: "error.main" }}>
                                            {formik.errors.UPIBank?.label}
                                        </Typography>
                                    )}
                                </Box>
                                {/* LPU Account Number */}
                                <Box sx={{ alignSelf: "flex-end", display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%" }}>
                                    <Autocomplete
                                        id="LPUAccountNumber"
                                        options={bankAccountsList} // 👉 you can provide numbers list here if needed, else keep empty
                                        // allow typing freely
                                        value={formik.values.LPUAccountNumber || ""}
                                        onChange={(_, value) => formik.setFieldValue("LPUAccountNumber", value)}
                                        onBlur={() => formik.setFieldTouched("LPUAccountNumber", true)}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                label="LPU Account Number"
                                                type="number"
                                                sx={{
                                                    "& .MuiOutlinedInput-root": {
                                                        "& fieldset": {
                                                            borderColor: formik.touched.LPUAccountNumber && formik.errors.LPUAccountNumber
                                                                ? "error.main"
                                                                : "",
                                                        },
                                                        "&:hover fieldset": {
                                                            borderColor: formik.touched.LPUAccountNumber && formik.errors.LPUAccountNumber
                                                                ? "error.dark"
                                                                : "primary.main",
                                                        },
                                                        "&.Mui-focused fieldset": {
                                                            borderColor: formik.touched.LPUAccountNumber && formik.errors.LPUAccountNumber
                                                                ? "error.main"
                                                                : "primary.main",
                                                        },
                                                    },
                                                }}
                                            />
                                        )}
                                        sx={{ width: "100%" }}
                                    />
                                    {Boolean(formik.errors.LPUAccountNumber && formik.touched.LPUAccountNumber) && (
                                        <Typography variant="body2" sx={{ pl: 2, color: "error.main" }}>
                                            {formik.errors.LPUAccountNumber}
                                        </Typography>
                                    )}
                                </Box>
                            </Box>

                        </Box>


                        <Alert severity="info"
                            sx={{ cursor: "pointer" }}
                            onClick={() => {
                                setAllSectionCheck({ ...allSectionCheck, feeDetails: !allSectionCheck.feeDetails });
                            }}
                            action={
                                <IconButton
                                    aria-label="close"
                                    color="inherit"
                                    size="small"

                                >
                                    {allSectionCheck.feeDetails ? <KeyboardArrowDown width={20} /> : <KeyboardArrowRight width={20} />}
                                </IconButton>
                            }
                        >Fee Details</Alert>
                        {allSectionCheck.feeDetails && <Box sx={{
                            bgcolor: !feeError && (formik.touched.TutionFee || formik.touched.HostelFee || formik.touched.TransportFee || formik.touched.OtherFee) ? "error.light" : "background.paper",
                            width: '100%',
                            display: 'grid',
                            alignItems: "center",
                            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                            gridTemplateRows: { xs: 'repeat(4, 1fr)', md: '1fr 1fr' },
                            gap: 2,
                            columnGap: 6,


                        }}>

                            {/* <Box>
                            <CustomFormLabel htmlFor="TutionFee">Tution Fee</CustomFormLabel>
                            <TextField
                                fullWidth
                                id="TutionFee"
                                name="TutionFee"
                                type="number"
                                // sx={{ width: 300 }}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                value={formik.values.TutionFee}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.TutionFee && Boolean(formik.errors.TutionFee)}
                                helperText={formik.touched.TutionFee && formik.errors.TutionFee}
                            />

                        </Box> */}

                            {
                                TextFilled.map((item: any, index: number) =>

                                    <FormikTextField
                                        key={index}
                                        name={item.name}
                                        label={item.label}
                                        type="number"
                                        sideElement={item.props}

                                    />)
                            }

                            {/* <Box>
                                <CustomFormLabel htmlFor="HostelFee">Hostel fee</CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="HostelFee"
                                    name="HostelFee"
                                    type="number"
                                    // sx={{ width: 300 }}
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                    value={formik.values.HostelFee}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.HostelFee && Boolean(formik.errors.HostelFee)}
                                    helperText={formik.touched.HostelFee && formik.errors.HostelFee}
                                />

                            </Box>
                            <Box>

                                <CustomFormLabel htmlFor="TransportFee">Transport Fee</CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="TransportFee"
                                    name="TransportFee"
                                    type="number"
                                    value={formik.values.TransportFee}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.TransportFee && Boolean(formik.errors.TransportFee)}
                                    helperText={formik.touched.TransportFee && formik.errors.TransportFee}
                                // sx={{ width: 300 }}
                                />
                            </Box>
                            <Box>

                                <CustomFormLabel htmlFor="OtherFee">Other Fee</CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="OtherFee"
                                    name="OtherFee"
                                    type="number"
                                    value={formik.values.OtherFee}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.OtherFee && Boolean(formik.errors.OtherFee)}
                                    helperText={formik.touched.OtherFee && formik.errors.OtherFee}
                                // sx={{ width: 300 }}
                                />
                            </Box> */}
                            <Box justifySelf={"center"}>
                                {
                                    (!feeError && (formik.touched.TutionFee || formik.touched.HostelFee || formik.touched.TransportFee || formik.touched.OtherFee)) && <Typography color="error" variant="body2">At least one Fee should be filled</Typography>
                                }
                            </Box>
                            <Chip size="small" color="primary" sx={{ justifySelf: "end", width: "fit-content", fontWeight: 600, borderRadius: .5 }} label={`Total Amount-${(formik.values.TutionFee + formik.values.HostelFee + formik.values.TransportFee + formik.values.OtherFee) || 0}`} />
                        </Box>}
                        <Alert
                            sx={{ cursor: "pointer" }}
                            onClick={() => {
                                setAllSectionCheck({ ...allSectionCheck, TranslationDetails: !allSectionCheck.TranslationDetails });
                            }}
                            action={
                                <IconButton
                                    aria-label="close"
                                    color="inherit"
                                    size="small"

                                >
                                    {allSectionCheck.TranslationDetails ? <KeyboardArrowDown width={20} /> : <KeyboardArrowRight width={20} />}
                                </IconButton>
                            }
                            severity="info">Transation Details</Alert>
                        {allSectionCheck.TranslationDetails && <Box
                            sx={{
                                width: "100%",
                                display: "grid",
                                alignItems: "center",
                                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                                gridTemplateRows: { xs: "repeat(5, 1fr)", md: "1fr 1fr 1fr" },
                                gap: 2,
                                columnGap: 6,
                            }}
                        >
                            {/* <Box>
                                <CustomFormLabel htmlFor="AccountHolderName">
                                    Account Holder's Name
                                </CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="AccountHolderName"
                                    name="AccountHolderName"
                                    type="text"
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                    value={formik.values.AccountHolderName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.AccountHolderName && Boolean(formik.errors.AccountHolderName)}
                                    helperText={formik.touched.AccountHolderName && formik.errors.AccountHolderName}
                                />
                            </Box>

                            <Box>
                                <CustomFormLabel htmlFor="AccountNumber">
                                    Account Holder's Account Number
                                </CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="AccountNumber"
                                    name="AccountNumber"
                                    type="number"
                                    InputLabelProps={{
                                        shrink: true,
                                    }}
                                    value={formik.values.AccountNumber}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.AccountNumber && Boolean(formik.errors.AccountNumber)}
                                    helperText={formik.touched.AccountNumber && formik.errors.AccountNumber}
                                />
                            </Box>

                            <Box>
                                <CustomFormLabel htmlFor="BankName">
                                    Account Holder's Bank Name
                                </CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="BankName"
                                    name="BankName"
                                    type="text"
                                    value={formik.values.BankName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.BankName && Boolean(formik.errors.BankName)}
                                    helperText={formik.touched.BankName && formik.errors.BankName}
                                />
                            </Box>

                            <Box>
                                <CustomFormLabel htmlFor="UTR">
                                    UTR Reference No. / ATM Transfer No.
                                </CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="UTR"
                                    name="UTR"
                                    type="text"
                                    value={formik.values.UTR}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.UTR && Boolean(formik.errors.UTR)}
                                    helperText={formik.touched.UTR && formik.errors.UTR}
                                />
                            </Box> */}

                            {
                                TextFilledText.map((item, index) => {
                                    return (
                                        <FormikTextField
                                            key={index}
                                            label={item.label}
                                            name={item.name}
                                            sideElement={item.props}


                                            type="text"
                                        />
                                    )
                                })
                            }
                            {/* <Box>
                                <CustomFormLabel htmlFor="StudentContact">
                                    Student Contact Number
                                </CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="StudentContact"
                                    name="StudentContact"
                                    type="tel"
                                    value={formik.values.StudentContact}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.StudentContact && Boolean(formik.errors.StudentContact)}
                                    helperText={formik.touched.StudentContact && formik.errors.StudentContact}
                                />
                            </Box> */}
                        </Box>}
                        <Alert severity="info"
                            sx={{ cursor: "pointer" }}
                            onClick={() => {
                                setAllSectionCheck({ ...allSectionCheck, fileUpload: !allSectionCheck.fileUpload });
                            }}
                            action={
                                <IconButton
                                    aria-label="close"
                                    color="inherit"
                                    size="small"


                                >
                                    {allSectionCheck.fileUpload ? <KeyboardArrowDown width={20} /> : <KeyboardArrowRight width={20} />}
                                </IconButton>
                            }>File Upload</Alert>
                        {allSectionCheck.fileUpload && <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" }, justifyContent: "flex-start" }}>
                            <CustomFormLabel htmlFor="File Upload">Supporting Documents (eg: Payment Receipt, Screenshots) :</CustomFormLabel>
                            <FileUploadField formik={formik} style={{ minWidth: 300, padding: "0 8px 0 0" }} />
                        </Box>}
                    </Stack>
                    <Divider />
                    <Box sx={{ display: "flex", justifyContent: "space-between", flexDirection: { xs: "column", md: "row" }, gap: 2, p: 2 }}>

                        <FormControl>
                            <FormGroup >
                                <FormControlLabel control={<Checkbox onChange={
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
                            <Button variant="contained" type="submit" disabled={!checked}>
                                Submit
                            </Button>

                        </Box>
                        <Snackbar
                            open={open}
                            autoHideDuration={4000}
                            onClose={() => setOpen(false)}
                            anchorOrigin={{ vertical: "top", horizontal: "center" }}
                        >
                            <Alert
                                onClose={() => setOpen(false)}
                                severity={message?.status === "success" ? `success` : `error`}
                                sx={{ width: "100%" }}
                            >
                                {message?.message ?? "Something went wrong"}
                            </Alert>
                        </Snackbar>
                    </Box>
                </form>
            </FormikProvider>
        </Box>
    )
}


