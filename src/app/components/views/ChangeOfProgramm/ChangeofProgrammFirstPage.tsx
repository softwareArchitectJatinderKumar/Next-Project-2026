
import {
    Card,
    Grid,
    Typography,
    Box,
    useTheme,
    Select,
    MenuItem,
    TextField,
    Divider,
    FormControlLabel,
    Checkbox,
    Button,
    Link,
    Snackbar,
    Alert,
    Autocomplete,
    CircularProgress,
} from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
    SaveCopDetails,
} from '@/app/actions/changeOfProgramAction/ChangeOfProgramAction';
import {
    decryptDataforResponse,
    encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { FirstPageDataContext } from "./ChangeOfProgrammProvider";
import FileUpload, { FileUploadHandle } from "./FileUpload";
import { Program } from "./interfaces";
import PaymentIntialFeesGateway from './PaymentIntialFeesGateway';
import ChangeofProgrammSecondPage from './ChangeofProgrammSecondPage';
import AppLoader from './Loader';

const ChangeofProgrammFirstPage = () => {
    const theme = useTheme();
    const context = useContext(FirstPageDataContext);
    const { data: session } = useSession();

    if (!context) return <AppLoader />;

    const { GetProgramsListData, GetStudentDetailsData, CheckEligibiltyData, GetCopDetail, } = context;
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectProgram, setSelectProgram] = useState("");
    const [reason, setReason] = useState("");
    const [otherReason, setOtherReason] = useState("");
    const [termAndConditions, setTermAndConditions] = useState(false);
    const [receipt, setReceipt] = useState("");
    const [downloadFile, setDownloadFile] = useState("");
    const [responseMessage, setResponseMessage] = useState("");
    const [orderNumber, setOrderNumber] = useState("");
    const [feetype, setFeesType] = useState("");
    const [intialProcessingFees, setIntialProcessingFees] = useState("");
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [isError, setIsError] = useState(false);
    const [showPaymentGateway, setShowPaymentGateway] = useState(false);
    const [appliedAlready, setAppliedAlready] = useState(false);
    const [goToSecondPage, setGoToSecondPage] = useState(false);
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const undertakingRef = useRef<FileUploadHandle>(null);
    const receiptRef = useRef<FileUploadHandle>(null);

    const IsSpecialCase = CheckEligibiltyData?.[0]?.isSpecialCase;
    const feeStatusOfSpecailCase = CheckEligibiltyData?.[0]?.feestatusForSpecial;
    const specialCaseWithoutFee = IsSpecialCase === 1 && feeStatusOfSpecailCase === 0;
    // update
    const checkPHD = CheckEligibiltyData?.[0]?.isPHD;
    const checkisSpecialCase = CheckEligibiltyData?.[0]?.isSpecialCase;
    const CheckInterfaceCondition = CheckEligibiltyData?.[0]?.dates || null;

    const isNonPhd = Number(checkPHD) === 0;
    const isNonSpecial = Number(checkisSpecialCase) === 0;
    const isDateInvalid = CheckInterfaceCondition === "NA" || CheckInterfaceCondition === null;
    const CheckEligibileOrNot = isNonPhd && isNonSpecial && isDateInvalid;

    const countryName = GetStudentDetailsData?.[0]?.countryName;
    const checkIndian = countryName?.trim().toLowerCase() === "india";

    useEffect(() => {
        if (!session?.user) {
            sessionStorage.removeItem("cop_inital_payment");
        }
        const isPageReload = () => {
            const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
            return navEntries[0]?.type === "reload";
        };

        const handleBeforeUnload = () => {
            if (document.visibilityState === "hidden" && !isPageReload()) {
                sessionStorage.removeItem("cop_inital_payment");
            }
        };
        const handleVisibilityChange = () => {
            if (document.visibilityState === "hidden") {
                setTimeout(() => {
                    if (!isPageReload()) {
                        sessionStorage.removeItem("cop_inital_payment");
                    }
                }, 100);
            }
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [session]);

    useEffect(() => {
        if (hasSubmitted) return;
        if (!GetCopDetail?.length) return;

        const copDetail = GetCopDetail?.[0];
        if (!copDetail) return;

        const isSuccess = String(copDetail?.isSuccess ?? "false").toLowerCase();
        if (isSuccess === "false") {
            setAppliedAlready(true);
            setSelectProgram(copDetail?.newProgramCode || "");
            setReason(copDetail?.reasonForChangeOfProgram || "");
            setOtherReason(copDetail?.otherReasons || "");
            setOrderNumber(copDetail?.initialFeeOrderNo || "");
            setDownloadFile(copDetail?.underTakingFilePath || "")

            sessionStorage.setItem(
                "cop_inital_payment",
                JSON.stringify({
                    orderNumber: copDetail?.initialFeeOrderNo,
                    intialProcessingFees: copDetail?.initialFee,
                    feetype: "ProgramTransferFee",
                    selectProgram: copDetail?.newProgramCode,
                    reason: copDetail?.reasonForChangeOfProgram,
                    otherReason: copDetail?.otherReasons,
                })
            );
        } else if (isSuccess === "true") {
            setGoToSecondPage(true);
        }
    }, [CheckEligibiltyData, GetCopDetail, submitting]);

    // update
    if (CheckEligibileOrNot || !GetStudentDetailsData?.length) {
        return (
            <Box
                sx={{
                    height: "70vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    p: 2,
                    mt: "10px",
                    backgroundColor: "#fff7f7ff",
                    borderRadius: 1,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                }}
            >
                <CancelIcon sx={{ fontSize: 60, color: "#ff46399f", mb: 2 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, color: "#d47c7cff" }}>
                    Interface Closed
                </Typography>
                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ maxWidth: 400, fontWeight: 700 }}
                >
                    Sorry, the application interface is currently closed.
                </Typography>
            </Box>
        );
    }


    const handleUpload = async () => {
        try {
            const undertakingUrl = await undertakingRef.current?.uploadFile();
            if (!undertakingUrl) throw new Error("Please upload the Undertaking file.");

            const uploadedFiles: Record<string, string> = {
                UNDERTAKING: undertakingUrl,
            };

            if (!checkIndian) {
                const receiptUrl = await receiptRef.current?.uploadFile();
                if (!receiptUrl) throw new Error("Please upload the Receipt file.");
                uploadedFiles.RECEIPT = receiptUrl;
            }
            return uploadedFiles;
        } catch (err) {
            console.error("Error uploading files:", err);
            throw err;
        } finally {
            undertakingRef.current?.reset?.();
            receiptRef.current?.reset?.();
        }
    };


    async function handleSubmit() {
        try {
            if (appliedAlready) {
                setShowPaymentGateway(true);
                return;
            }
            const { UNDERTAKING, RECEIPT } = await handleUpload();
            setSubmitting(true);
            setError(null);

            const finalData = {
                NewProgramCode: selectProgram ?? "",
                SchoolCode: String(GetProgramsListData?.[0]?.division[0].id ?? ""),
                Reason: reason === "other" ? "Other" : reason,
                OtherReason: reason === "other" ? otherReason : "",
                ReceiptNo: receipt || "",
                FluReceipt: RECEIPT ?? "",
                FluConsent: Number(checkPHD) === 0 ? UNDERTAKING : "",
                FluUndertaking: Number(checkPHD) === 1 ? UNDERTAKING : "",
                InitialFee: String(GetStudentDetailsData?.[0]?.processingFees ?? ""),
                NationId: checkIndian ? "India" : "International",
                IsSpecialCase: IsSpecialCase === 1 ? 1 : 0,
                SpecialCaseFeeStatus: feeStatusOfSpecailCase === 1 ? 1 : 0,
            };

            if (!session?.user?.token)
                throw new Error("Session or token missing");

            const splitValue = session.user.token.split("NEXT2121ANG");
            const dataToEncrypt = {
                routeKey: "cop.SaveCopDetails",
                method: "Post",
                body: { ...finalData },
                IsFormData: false,
                IsQueryString: false,
            };

            const { Data: encryptedData } = encryptData(
                JSON.stringify(dataToEncrypt),
                splitValue[1]
            );

            const response = await SaveCopDetails(encryptedData);
            if (response.status === "success") {
                const decrypted = decryptDataforResponse(response?.ApiData, splitValue[1]);
                const parsed = JSON.parse(decrypted)[0];
                const orderNo = parsed.orderNo;
                const feeType = parsed.feeType;
                const intialProcessingFees = String(GetStudentDetailsData?.[0]?.processingFees);

                setResponseMessage(parsed.message);
                setOrderNumber(orderNo);
                setFeesType(feeType);
                setIntialProcessingFees(intialProcessingFees);

                sessionStorage.setItem(
                    "cop_inital_payment",
                    JSON.stringify({
                        orderNumber: orderNo,
                        intialProcessingFees,
                        feetype: feeType,
                        selectProgram,
                        reason,
                        otherReason,
                    })
                );
                if (specialCaseWithoutFee || !checkIndian) {
                    setHasSubmitted(true);
                    setTimeout(() => setGoToSecondPage(true), 1500);
                    return;
                }

                setShowPaymentGateway(true);
                setHasSubmitted(true);
                setShowPaymentGateway(true);
                setHasSubmitted(true);
            }

            setError(null);
            setOpenSnackbar(true);
            reset();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Upload failed");
            setIsError(true);
            setOpenSnackbar(true);
        } finally {
            setLoading(false);
            setSubmitting(false);
        }
    }

    function reset() {
        setSelectProgram("");
        setReason("");
        setOtherReason("");
        setReceipt("");
        setTermAndConditions(false);

    }


    if (goToSecondPage) return <ChangeofProgrammSecondPage />;

    if (submitting) {
        return (
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "70vh",
                }}
            >
                <CircularProgress />
                <Typography sx={{ mt: 2, color: "text.secondary", fontWeight: 500 }}>
                    Submitting your request, please wait...
                </Typography>
            </Box>
        );
    }

    const programs: Program[] = GetProgramsListData?.[0]?.programs || [];
    const selectedProgram = programs.find((p) => p.officialCode === selectProgram) || null;

    const reasonForChangeProgram = [
        { value: 'unableToCope', label: 'Unable to cope in existing program' },
        { value: 'interestedNew', label: 'Interested in new program' },
        { value: 'betterPlacement', label: 'Better placement opportunities' },
        { value: 'parentsAdvice', label: "Parent's advice" },
        { value: 'financialProblem', label: 'Financial problem' },
        { value: 'other', label: 'Other reason (please specify)' },
    ]
    // update
    const data = [
        { label: 'VID:', value: GetStudentDetailsData?.[0]?.registerationNumber || '-' },
        { label: 'Name:', value: GetStudentDetailsData?.[0]?.student_Name || '-' },
        { label: 'Program:', value: GetStudentDetailsData?.[0]?.programName || '-' },
        { label: 'School:', value: GetProgramsListData?.[0]?.division[0]?.name || '-' },
        { label: 'Batch:', value: GetStudentDetailsData?.[0]?.batchYear || '-' },
        { label: 'CGPA:', value: GetStudentDetailsData?.[0]?.cgpa || '-' },
        { label: 'Status:', value: GetStudentDetailsData?.[0]?.status || '-' },

        { label: 'Fee (₹):', value: specialCaseWithoutFee ? "paid" : GetStudentDetailsData?.[0]?.processingFees || '-' },
        { label: "Father's Name:", value: GetStudentDetailsData?.[0]?.fName || '-' },
        { label: 'Parent Contact:', value: GetStudentDetailsData?.[0]?.fName || '-' },
    ];


    return (
        <>
            {showPaymentGateway && (
                <PaymentIntialFeesGateway
                    LocalStoragekey={'cop_inital_payment'}
                    orderNumber={orderNumber}
                    feetype={feetype}
                    intialProcessingFees={intialProcessingFees} />
            )}

            {!showPaymentGateway &&
                <Card sx={{ my: 2, p: 3 }}>
                    <Snackbar
                        open={openSnackbar}
                        autoHideDuration={3000}
                        onClose={() => setOpenSnackbar(false)}
                        anchorOrigin={{ vertical: "top", horizontal: "center" }}
                    >
                        <Alert
                            onClose={() => setOpenSnackbar(false)}
                            severity={isError ? "error" : "success"}
                            sx={{ width: "100%" }}
                        >
                            {error ? error : responseMessage}
                        </Alert>
                    </Snackbar>
                    <Typography sx={{ textAlign: 'center', my: 2, fontWeight: 700 }}>
                        <Link href="#" underline="hover" color="primary" target="_blank" rel="noopener noreferrer" sx={{ fontSize: '.9rem' }}>
                            Click here for Change Of Program Guidelines
                        </Link>
                    </Typography>
                    {/* MAIN SECTION */}
                    <Grid container spacing={3} alignItems="flex-start">
                        {/* Student Details Section */}
                        <Grid size={{ xs: 12 }} >
                            <Grid container spacing={2}>
                                {data.map((item, idx) => (
                                    <Grid
                                        size={{ xs: 12, sm: 6 }}
                                        key={idx}
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            flexDirection: 'row',
                                            p: 1.5,
                                            borderRadius: 1,
                                            boxShadow: '0 1px 4px rgba(0, 0, 0, 0.03)',
                                            '@media (max-width:390px)': { flexDirection: 'column' },
                                        }}
                                    >
                                        <Typography fontWeight={600} sx={{ width: '100%', mb: { xs: 0.5, sm: 0 }, wordBreak: 'break-word' }}>
                                            {item.label}
                                        </Typography>
                                        <Typography color="text.secondary" sx={{ width: '100%', wordBreak: 'break-word' }}>
                                            {item.value}
                                        </Typography>
                                    </Grid>
                                ))}
                            </Grid>
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    {/* Programm + Reason */}
                    {appliedAlready ?
                        (< Grid container spacing={2} sx={{ my: 3 }}>
                            <Grid size={{ xs: 12, sm: 10 }} container spacing={2} alignItems="center">
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Typography sx={{ marginLeft: '15px' }} fontWeight={600}>
                                        New Program Name:
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    {selectProgram}
                                </Grid>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 10 }} container spacing={2} alignItems="center">
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Typography sx={{ marginLeft: '15px' }} fontWeight={600}>
                                        Reason For Change of Program:
                                    </Typography>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    {reason}
                                </Grid>
                            </Grid>
                        </Grid>

                        ) : (
                            < Grid container spacing={2} sx={{ my: 3 }}>
                                <Grid size={{ xs: 12, sm: 10 }} container spacing={2} alignItems="center">
                                    <Grid size={{ xs: 12, sm: 4 }}>
                                        <Typography sx={{ marginLeft: '15px' }} fontWeight={600}>
                                            New Program Name:
                                        </Typography>
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Autocomplete
                                            options={programs}
                                            value={selectedProgram}
                                            getOptionLabel={(option) => option.programs_Term_Wise || ""}
                                            onChange={(_, newValue) =>
                                                setSelectProgram(newValue?.officialCode || "")
                                            }
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    placeholder="Search or select a program..."
                                                    variant="outlined"
                                                    fullWidth
                                                />
                                            )}
                                            noOptionsText="No Programs Found"
                                            isOptionEqualToValue={(option, value) =>
                                                option.officialCode === value.officialCode
                                            }
                                            sx={{
                                                bgcolor: theme.palette.background.paper,
                                                borderRadius: 2,
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <Grid size={{ xs: 12, sm: 10 }} container spacing={2} alignItems="center">
                                    <Grid size={{ xs: 12, sm: 4 }}>
                                        <Typography sx={{ marginLeft: '15px' }} fontWeight={600}>
                                            Reason For Change of Program:
                                        </Typography>
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Select
                                            value={reason}
                                            onChange={(e) => setReason(e.target.value)}
                                            fullWidth
                                            displayEmpty
                                            sx={{ borderRadius: 2, bgcolor: theme.palette.background.paper }}
                                        >
                                            <MenuItem value="" disabled>
                                                Select
                                            </MenuItem>
                                            {reasonForChangeProgram.map((item) => (
                                                <MenuItem key={item.value} value={item.value}>
                                                    {item.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        {reason === 'other' && (
                                            <TextField value={otherReason} onChange={(e) => setOtherReason(e.target.value)} placeholder="Enter the Reason" fullWidth sx={{ mt: 1 }} />
                                        )}
                                    </Grid>
                                </Grid>
                            </Grid>)
                    }

                    <Divider />
                    {/* INTERNATIONAL CASE -> receipt no + upload receipt */}
                    {!checkIndian &&
                        <Grid container spacing={3} sx={{ py: 1 }}>
                            <Grid size={{ xs: 12, sm: 6 }} container alignItems="center" sx={{ p: 1 }}>
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Typography fontWeight={700}>Receipt No:</Typography>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 8 }}>
                                    <TextField fullWidth placeholder="Enter receipt no" value={receipt} onChange={(e) => setReceipt(e.target.value)} />
                                </Grid>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }} container alignItems="center" sx={{ p: 1 }}>
                                <Typography fontWeight={700} sx={{ width: { xs: '100%', md: '40%' } }}>
                                    Upload Receipt
                                </Typography>
                                {appliedAlready ?
                                    <Typography>Already Uploaded</Typography>
                                    : !checkIndian && <FileUpload ref={receiptRef} label="Upload Receipt" />
                                }
                            </Grid>
                        </Grid>
                    }

                    <Divider />
                    {/* Guidline */}
                    <Grid
                        container
                        size={{ xs: 12, sm: 6 }}
                        sx={{
                            p: 2,
                            flexDirection: "column",
                            gap: 1.5,
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>1.</strong>
                            <Box component="span" sx={{ fontSize: "0.875rem", fontWeight: 800, color: "text.secondary" }}>
                                Upload the Parent Consent Letter duly signed by them.
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>2.</strong>
                            <Box component="span" sx={{ fontSize: "0.875rem", fontWeight: 800, color: "text.secondary" }}>
                                Please upload only <strong>PDF, JPG, PNG, JPEG</strong> files of maximum size 500 KB only.
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>3.</strong>
                            <Box component="span" sx={{ fontSize: "0.875rem", fontWeight: 800, color: "text.secondary" }}>
                                Kindly remove special characters from the file name.
                            </Box>
                        </Box>
                    </Grid>


                    <Divider />
                    {/* Download Format + upload File */}
                    <Grid container spacing={3} sx={{ py: 1 }}>
                        <Grid size={{ xs: 12, sm: 6 }} container alignItems="center" sx={{ p: 1 }}>
                            <Typography fontWeight={700}>
                                {Number(checkPHD) === 0 ? 'Format of Parent Consent Letter:' : 'Format of Undertaking:'}
                            </Typography>
                            <Typography color="primary" sx={{ pl: 1 }}>
                                {Number(checkPHD) === 0 ?
                                    <Link href="https://ums.lpu.in/LpuUms/Static Information/FormatofParentConsentLetterInChangeofProgram.pdf" underline="hover" target="_blank" rel="noopener noreferrer">
                                        Download Format
                                    </Link>
                                    :
                                    <Link href=" https://ums.lpu.in/LpuUms/Static Information/FormatofUnderTakingPHDInChangeofProgram.pdf" underline="hover" target="_blank" rel="noopener noreferrer">
                                        Download Format
                                    </Link>}
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }} container alignItems="center" sx={{ p: 1 }}>
                            <Typography fontWeight={700} sx={{ width: { xs: '100%', md: '40%' } }}>
                                {Number(checkPHD) === 0 ? 'Upload Parent Consent Letter Duly Signed:' : 'Upload Undertaking:'}
                            </Typography>
                            {appliedAlready ?
                                <Grid>
                                    <Box display="flex" flexDirection="column" gap={1}>
                                        <Typography>Already Uploaded</Typography>
                                    </Box>
                                </Grid>
                                : <FileUpload ref={undertakingRef} label="Upload Undertaking" />
                            }
                        </Grid>

                    </Grid>
                    <Divider />
                    {/* GUIDLINES */}
                    <Grid
                        container
                        size={{ xs: 12, sm: 6 }}
                        sx={{
                            p: 2,
                            flexDirection: "column",
                            gap: 1,
                        }}
                    >
                        <Typography
                            variant="body1"
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>1.</strong>
                            I am aware that I have to pay the non-refundable processing charges(applicable as per timelines).
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>2.</strong>
                            I am aware that my program will be changed only after payment of non-refundable change of program fees of Rs.4000/- and the cumulative fees
                            (if applicable).
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>3.</strong>
                            I am aware that once program changed, the program cannot be reversed and no paid fee shall be reversed.
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>4.</strong>
                            I   I am aware that I may have to study additional courses due to change of program, by making payment of 1/10th of tuition fees without scholarship.
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>5.</strong>
                            I also confirm that I have not been placed under disciplinary probation.
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>6.</strong>
                            I declare that I have read the detailed guidelines of Change of Program & I have consulted my parents/guardian(s) and have taken their consent.
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                color: "text.primary",
                                fontWeight: 400,
                            }}
                        >
                            <strong style={{ marginRight: 6 }}>7.</strong>
                            I hereby solemnly affirm and declare that all information and particulars furnished here by me are true and correct to the best of my knowledge.


                        </Typography>


                    </Grid>

                    <Divider />

                    <Grid container sx={{ my: 1, mx: 1.5 }}>
                        <FormControlLabel
                            control={<Checkbox checked={termAndConditions} onChange={(e) => setTermAndConditions(e.target.checked)} />}
                            label="I Agree to above Terms and Conditions"
                        />
                    </Grid>

                    {/* Submit */}
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        {/* International case  */}
                        {!checkIndian ?
                            < Button
                                type="submit"
                                onClick={handleSubmit}
                                disabled={
                                    !(
                                        termAndConditions &&
                                        selectProgram &&
                                        receipt &&
                                        (reason || otherReason)
                                    )
                                }
                                variant="contained"
                                sx={{
                                    mt: 2,
                                    px: 4,
                                    py: 1,
                                    fontWeight: 600,
                                    borderRadius: 1,
                                    textTransform: 'none',
                                    bgcolor: termAndConditions ? 'primary.main' : 'grey.400',
                                    '&:hover': {
                                        bgcolor: termAndConditions ? 'primary.dark' : 'grey.500',
                                    },
                                }}
                            >
                                Submit
                            </Button>
                            : < Button
                                type="submit"
                                onClick={handleSubmit}
                                disabled={
                                    !(
                                        termAndConditions &&
                                        selectProgram &&
                                        (reason || otherReason)
                                    )
                                }
                                variant="contained"
                                sx={{
                                    mt: 2,
                                    px: 4,
                                    py: 1,
                                    fontWeight: 600,
                                    borderRadius: 1,
                                    textTransform: 'none',
                                    bgcolor: termAndConditions ? 'primary.main' : 'grey.400',
                                    '&:hover': {
                                        bgcolor: termAndConditions ? 'primary.dark' : 'grey.500',
                                    },
                                }}
                            >
                                {specialCaseWithoutFee ? "Submit" : "Submit and Pay fees"}
                            </Button>}
                    </Box>
                </Card >
            }

        </>
    );
};

export default ChangeofProgrammFirstPage;
