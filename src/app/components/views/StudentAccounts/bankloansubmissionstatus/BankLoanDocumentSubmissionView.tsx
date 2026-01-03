



"use client";
import React from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { styled, useTheme } from '@mui/material/styles';
import { Alert, AlertTitle, Chip, Icon, IconButton, InputAdornment, Snackbar, TextField, TextFieldProps, TypographyProps } from '@mui/material';
import { Typography } from '@mui/material';

import { Box, Button, Stack } from '@mui/material';

import { AccountBalance, Article, CurrencyRupee, DateRange, Download, Email, Message, Money } from '@mui/icons-material';
import FileUploadField from '../CommonComponents/FileUplaodField';
import { submitBankLoanDocumentRequest } from '@/app/actions/StudentAccounts/bankloansubmissions/submitBankLoanDocumentRequest';
import { decryptDataforResponse } from '@/app/api/services/auth/Encrptdecrpt';
import { useSession } from 'next-auth/react';
import { sendBankLoanFile } from '@/app/actions/StudentAccounts/bankloansubmissions/sendBankLoanFile';


export default function BankLoanDocumentSubmissionView({ studentTermForBankLoanDocument, registerationNumber }: { studentTermForBankLoanDocument: any, registerationNumber: number }) {

    const { data: session } = useSession();

    const theme = useTheme();
    console.log("Form component rendered");
    const [open, setOpen] = React.useState(false);
    const [message, setMessage] = React.useState({ message: "", status: "success" });
    const [loading, setLoading] = React.useState(false);
    

    const handleDownload = async (fileUrl: string) => {
        try {
            console.log(fileUrl);

            // fetch file as blob
            const response = await fetch(fileUrl, { method: "GET" });
            const blob = await response.blob();

            // create object url
            const url = window.URL.createObjectURL(blob);

            // create hidden link
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "Annexure_II_Bank_Loan_Document.pdf"); // file name
            document.body.appendChild(link);
            link.click();
            link.remove();

            // cleanup
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download failed:", error);
        }
    };


    const CustomFormLabel = styled(({ children, htmlFor, ...props }: any) => (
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

    const validationSchema = yup.object({
        amount: yup.string().required('Amount is required')
            .min(1, 'Amount must be greater than 0')
            .matches(/^[0-9]+$/, 'Amount must be a number'),
        date: yup.date().required('Date is required'),
        BankName: yup.string().required('Bank Name is required'),
        bankContactNo: yup.string()
            .required('Bank Contact is required')
            .matches(/^[0-9]+$/, 'Bank Contact must be a number')

            .min(10, 'number must have only 10 digits').max(10, 'Bank Contact must have only 10 digits'),
        demandRefNo: yup.string().required('Demand Ref No. is required'),
        fileUpload: yup
            .mixed()
            .required('File is required')
            .test('fileType', '.pdf, .doc, .docx, .xls, .xlsx, .jpg, .jpeg, .png files are allowed', (value) => {
                if (value) {
                    const allowedTypes = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".jpeg", ".png"];
                    return allowedTypes.includes((value as File).name.slice((value as File).name.lastIndexOf('.')));
                }
                return false;
            }),
    });


    const formik = useFormik({
        initialValues: {
            amount: '',
            demandRefNo: '',
            fileUpload: '',
            date: '',
            BankName: '',
            bankContactNo: '',
        },
        validationSchema,
        validateOnChange: false,
        validateOnBlur: true,
        onSubmit: async (values) => {
            try {
                setLoading(true);
                const fileStatus = await sendBankLoanFile(registerationNumber, values.fileUpload);
                console.log(fileStatus);
                if (fileStatus.status === "success") {
                    const { ApiData, message, status } = await submitBankLoanDocumentRequest({ ...values, VId: registerationNumber, Term: studentTermForBankLoanDocument, fileName: fileStatus.ApiData[0]?.value })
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
    });

    return (
        <>

            {/* <Breadcrumb title="Bank Loan Document Submission" /> */}
            <Box sx={{ bgcolor: theme.palette.background.paper, p: { md: 4, xs: 2 }, display: "flex", flexDirection: "column", alignItems: "center" }}>

                <Box sx={{ px: 1, width: "100%", display: "flex", justifyContent: { xs: "center", md: "space-between" } }}>
                    <Icon sx={{ display: { xs: "none", md: "block" } }}> <AccountBalance /></Icon>
                    <Chip color="secondary" variant='outlined' label={`Bank Loan For Term/semester - ${studentTermForBankLoanDocument}`} sx={{ borderRadius: 1, fontWeight: 600, letterSpacing: .5, width: { xs: "100%", md: "auto" } }} />
                </Box>

                <form onSubmit={formik.handleSubmit} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <Stack sx={{ gap: 3, width: { md: "80%", xs: "100%" }, p: { md: 2, xs: 2 }, }}>
                        <Box sx={{ width: "100%", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: { xs: 0, sm: 2, md: 10 } }}>
                            <Box>
                                <CustomFormLabel htmlFor="amount">Amount To be Disbursed By the Bank</CustomFormLabel>
                                <TextField

                                    fullWidth

                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="start">
                                                <CurrencyRupee />
                                            </InputAdornment>
                                        ),
                                    }}
                                    sx={{
                                        "& input[type=number]": {
                                            MozAppearance: "textfield", // Firefox
                                        },
                                        "& input[type=number]::-webkit-outer-spin-button": {
                                            WebkitAppearance: "none",
                                            margin: 0,
                                        },
                                        "& input[type=number]::-webkit-inner-spin-button": {
                                            WebkitAppearance: "none",
                                            margin: 0,
                                        },
                                    }}
                                    type="number"
                                    id="amount"
                                    name="amount"
                                    value={formik.values.amount}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.amount && Boolean(formik.errors.amount)}
                                    helperText={formik.touched.amount && formik.errors.amount}
                                />
                            </Box>
                            <Box >
                                <CustomFormLabel htmlFor="date">Date of Disbursement</CustomFormLabel>
                                <TextField
                                    fullWidth

                                    id="date"
                                    name="date"
                                    type="date"
                                    value={formik.values.date}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.date && Boolean(formik.errors.date)}
                                    helperText={formik.touched.date && formik.errors.date}
                                />
                            </Box>
                        </Box>
                        <Box sx={{ width: "100%", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: { xs: 0, sm: 2, md: 10 } }}>
                            <Box>
                                <CustomFormLabel htmlFor="BankName">Bank Name</CustomFormLabel>
                                <TextField

                                    fullWidth

                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="start">
                                                <AccountBalance />
                                            </InputAdornment>
                                        ),
                                    }}
                                    type="text"
                                    id="BankName"
                                    name="BankName"
                                    value={formik.values.BankName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.BankName && Boolean(formik.errors.BankName)}
                                    helperText={formik.touched.BankName && formik.errors.BankName}
                                />
                            </Box>
                            <Box >
                                <CustomFormLabel htmlFor="bankContactNo">Bank Contact Number</CustomFormLabel>
                                <TextField
                                    fullWidth
                                    id="bankContactNo"
                                    name="bankContactNo"
                                    type="tel"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Typography> +91 </Typography>
                                            </InputAdornment>
                                        ),
                                    }}
                                    value={formik.values.bankContactNo}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.bankContactNo && Boolean(formik.errors.bankContactNo)}
                                    helperText={formik.touched.bankContactNo && formik.errors.bankContactNo}
                                />
                            </Box>
                        </Box>
                        <Box sx={{ width: "100%", display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: { xs: 0, sm: 2, md: 10 } }}>
                            <Box>
                                <CustomFormLabel htmlFor="demandRefNo">Demand Letter Ref.No.</CustomFormLabel>
                                <TextField

                                    fullWidth
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            paddingRight: 1, // affects root
                                        },
                                        "& .MuiOutlinedInput-input": {
                                            paddingRight: 1, // affects actual input field
                                        },
                                    }}

                                    InputProps={{

                                        endAdornment: (
                                            <Button onClick={() => handleDownload("https://ums.lpu.in/lpuums/frmAccountsRequestMaster.aspx?Type=DM")} sx={{ minWidth: "fit-content", }} variant="contained" type="button" size='small'> Apply / Download</Button>
                                        ),
                                    }}


                                    id="demandRefNo"
                                    name="demandRefNo"
                                    value={formik.values.demandRefNo}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    error={formik.touched.demandRefNo && Boolean(formik.errors.demandRefNo)}
                                    helperText={formik.touched.demandRefNo && formik.errors.demandRefNo}
                                />
                            </Box>
                            <Box>
                                <CustomFormLabel htmlFor="demandRefNo">Upload Document</CustomFormLabel>
                                <FileUploadField formik={formik} />
                            </Box>
                        </Box>
                        <Stack direction="row" justifyContent="flex-end" sx={{ mt: 2, py: 2, gap: 2 }}>
                            <Chip
                                component={"button"}
                                type='button'
                                onClick={() => handleDownload("https://ums.lpu.in/lpuums/Static%20Information/Annexure%20II_Bank_Loan_Document.pdf")}
                                label={`Download Annexure II Format`}
                                sx={{
                                    alignSelf: "flex-end",
                                    cursor: "pointer",
                                    borderRadius: 1,
                                    fontWeight: 600,
                                    letterSpacing: .5,
                                    "&:hover": {
                                        backgroundColor: theme.palette.grey[300],
                                    }
                                }}
                                icon={<Download />}
                            />
                            <Button variant="contained" type="submit" sx={{ bgcolor: "secondary.main", letterSpacing: 1, px: 2 }}>
                                Submit
                            </Button>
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

                        </Stack>


                    </Stack>
                </form>

            </Box>
        </>
    )
};
