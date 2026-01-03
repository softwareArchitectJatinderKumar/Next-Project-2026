"use client";
import { IconFileText, IconReceipt2 } from "@tabler/icons-react";
import React, { useState, useRef, useEffect } from "react";
import { Container, Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import SaveAltIcon from "@mui/icons-material/SaveAlt"; // For Excel
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf"; // For PDF
import {
    CardContent,
    Grid,
    Tabs,
    Tab,
    Box,
    Radio,
    RadioGroup,
    FormControlLabel,
    Button,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    CircularProgress
} from "@mui/material";
import PageContainer from "@/app/components/container/PageContainer";
import BlankCard from "@/app/components/shared/BlankCard";
import { getstudentstatementAction } from "@/app/actions/StudentAccounts/studentstatement/getStudentstatementAction";
import { getstudentReceiptAction } from "@/app/actions/StudentAccounts/studentstatement/getStudentReceiptDataAction";
import { getStudentReceiptDataView } from "@/app/actions/StudentAccounts/studentstatement/getStudentReceiptDataView";
import { useSession } from "next-auth/react";
import { encryptData, decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";

import { useTheme } from '@mui/material/styles';
import { ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import ReceiptView from "./ReceiptView";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
const StudentStatement = () => {
    const [profileData, setProfile] = useState<any[]>([]); // Now it's an array
    const [tabIndex, setTabIndex] = useState(0);
    const { data: session } = useSession();
    const [accountData, setAccountData] = useState<any[]>([]);
    const [receiptData, setReceiptData] = useState<any[]>([]); // State for receipts data
    const [loading, setLoading] = useState<boolean>(false);
    const [loadingRows, setLoadingRows] = useState<{ [key: string]: boolean }>({});
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);
    const [selectedReceipt, setSelectedReceipt] = useState<any>(null);

    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any }[] };
    console.log("profilee", profilee);
    const [isReceiptVisible, setIsReceiptVisible] = useState<boolean>(false);
    const allowedColumns = ["Dated", "Voucher No", "Narration", "Debit Credit", "Balance", "DRCR"];
    // State for user-selected values
    const [statementType, setStatementType] = useState<string>("D"); // Default: Detailed
    const [registerationNumber, setRegisterationNumber] = useState<number | null>(null);
    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        const previousTab = tabIndex; // Capture current tab before state update
        setTabIndex(newValue);

        // Clear data from the previous tab
        if (previousTab === 0) {
            setAccountData([]); // Clear statement data when leaving tab 0
        } else {
            setReceiptData([]); // Clear receipts data when leaving tab 1
        }

        // Reset receipt view states
        setSelectedReceipt(null);
        setIsReceiptVisible(false);
    };

    //console.log("reduxdata", profilee.profileData[0]?.registerationNumber);

    useEffect(() => {
        setRegisterationNumber(profilee?.profileData?.[0]?.registerationNumber || 0);
    }, [profilee]);

    //console.log('registerationNumber', registerationNumber);

    //--------------for Statement Data---------------
    const getData = async (registerationNumber: number | null) => {
        if (!registerationNumber) {
            setError("Registration number is required.");
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const formfields = {
                "VId": registerationNumber, // Correctly typed
                "FinancialYear": "2024-2025",
                "StatementType": statementType,
            };

            const credentialsJson = JSON.stringify(formfields);
            // console.log('credentialsJson', credentialsJson);
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");

            const { Data } = encryptData(credentialsJson, splitValue[1]);

            const response = await getstudentstatementAction(Data);

            if (response.status === "success") {
                let apiData = response.ApiData;
                const ApiDatadec = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(ApiDatadec);

                // console.log("API Response Data:", parsedData);
                setAccountData(parsedData);
            } else {
                setError(response.message);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
            setLoading(false);
        }
    };

    //--------------for ReceiptsData---------------
    const getReceiptsData = async (registerationNumber: number | null) => {
        if (!registerationNumber) {
            setError("Registration number is required.");
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const formfields = {
                "VId": registerationNumber // Correctly typed
            };

            const credentialsJson = JSON.stringify(formfields);
            //console.log('credentialsJson', credentialsJson);
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");

            const { Data } = encryptData(credentialsJson, splitValue[1]);

            const response = await getstudentReceiptAction(Data);
            //console.log("response", response);
            if (response.status === "success") {
                let apiData = response.ApiData;
                const ApiDatadec = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(ApiDatadec);

                //console.log("API Response Data:", parsedData);
                setReceiptData(parsedData);
            } else {

                setError(response.message);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
            setLoading(false);
        }
    };

    //--------------for Receipts Data PrintView---------------
    const ViewReceipt = async (row: { receiptNumber: string; financialYear: string | number; facultyId: string | number; receiptType: string; }) => {
        setLoading(true);
        setError(null);
        setLoadingRows((prev) => ({ ...prev, [row.receiptNumber]: true }));

        try {
            const receiptNo = parseInt(row.receiptNumber, 10);
            if (isNaN(receiptNo)) {
                throw new Error("Invalid receipt number.");
            }

            const formfields = {
                ReceiptNo: receiptNo,
                FinancialYear: row.financialYear,
                FacultyId: Number(row.facultyId) || 0,
                StatementType: row.receiptType,
            };

            const credentialsJson = JSON.stringify(formfields);
            const sessionToken = session?.user?.token || "";

            if (!sessionToken.includes("NEXT2121ANG")) {
                throw new Error("Invalid session token format.");
            }

            const splitValue = sessionToken.split("NEXT2121ANG");
            const encryptionKey = splitValue[1];

            const { Data } = encryptData(credentialsJson, encryptionKey);
            const response = await getStudentReceiptDataView(Data);

            if (response?.status === "success" && response.ApiData) {
                const decryptedData = decryptDataforResponse(response.ApiData, encryptionKey);
                const parsedData = JSON.parse(decryptedData);

                if (!parsedData || typeof parsedData !== "object") {
                    throw new Error("Invalid or malformed response data.");
                }
                // console.log("Parsed Data:", parsedData); // Debugging

                if (!Array.isArray(parsedData) || parsedData.length === 0) {
                    throw new Error("Invalid or empty response data.");
                }

                const receipt = parsedData[0]; // Access the first element

                const formattedData = {
                    serialNo: receipt.serialno || '',
                    financialYear: receipt.financialYear || '',
                    receiptNo: receipt.receiptNumber || '',
                    referenceNo: receipt.referenceNumber || '',
                    dated: receipt.date || '',
                    yearTerm: `${receipt.year || ''} / ${receipt.term || ''}`,
                    receiptType: receipt.receiptType || '',
                    totalAmount: Number(receipt.totalReceiptAmount) || 0,
                    studentIDType: receipt.studentIDType || '',
                    regdNo: receipt.regdNo || '',
                    studentName: receipt.studentName || '',
                    guardianName: receipt.fatherName || '',
                    receivedFrom: receipt.receivedFrom || '',
                    feeAccountCode: receipt.feeAccountCode || '',
                    facultyName: receipt.facultyName || '',
                    programName: receipt.programName || '',
                    amountInWords: receipt.wordAmount || '',
                    facultyId: receipt.facultyId || '',
                    paymentDetails: {
                        mode: receipt.paymentMode || '',
                        number: receipt.ddNumber || '',
                        dated: receipt.ddDate || '',
                        drawnOn: receipt.drawnOn || '',
                        payableAt: receipt.payableAt || '',
                    }
                };

                // console.log("formattedData:", formattedData); // Debugging
                setSelectedReceipt(formattedData);
                setIsReceiptVisible(true); // Show the Receipt component
            } else {
                setError(response?.message || "Failed to fetch receipt data.");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error occurred");
            console.error("Error in ViewReceipt:", err);
        } finally {
            setLoading(false);
            setLoadingRows((prev) => ({ ...prev, [row.receiptNumber]: false }));
        }
    };

    const resetData = () => {
        setAccountData([]);
    };

    //--------------for Excel Download Data-------------
    const downloadCSV = () => {
        if (!accountData || accountData.length === 0) {
            alert("No data available to download.");
            return;
        }

        const headerMappings: Record<string, string> = {
            "Semester": "term",
            "Financial Year": "financialYear",
            "Fee Head Name": "feeHead",
            "Due/Debit": "due",
            "Paid/Credit": "paid",
            "Fee Head Balance": "feeHeadBalance",
            "Running Balance": "runningBalance",
            "DRCR": "drcr",
            "Dated": "date",
            "Voucher No": "vNo",
            "Narration": "narration",
            "Debit": "debit",
            "Credit": "credit",
            "Balance": "balance"
        };

        const headers = statementType === "S"
            ? ["Semester", "Financial Year", "Fee Head Name", "Due/Debit", "Paid/Credit", "Fee Head Balance", "Running Balance", "DRCR"]
            : ["Dated", "Voucher No", "Narration", "Debit", "Credit", "Balance", "DRCR"];

        const csvContent = [
            headers.join(","),
            ...accountData.map(row =>
                headers.map(header =>
                    `"${row[headerMappings[header] as keyof typeof row] ?? ''}"`
                ).join(",")
            )
        ].join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "student_statement.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    //--------------for PDF Download Data---------------
    const downloadPDF = () => {
        if (!accountData || accountData.length === 0) {
            alert("No data available to download.");
            return;
        }

        const headerMappings: Record<string, string> = {
            "Semester": "term",
            "Financial Year": "financialYear",
            "Fee Head Name": "feeHead",
            "Due/Debit": "due",
            "Paid/Credit": "paid",
            "Fee Head Balance": "feeHeadBalance",
            "Running Balance": "runningBalance",
            "DRCR": "drcr",
            "Dated": "date",
            "Voucher No": "vNo",
            "Narration": "narration",
            "Debit": "debit",
            "Credit": "credit",
            "Balance": "balance"
        };

        const headers = statementType === "S"
            ? ["Semester", "Financial Year", "Fee Head Name", "Due/Debit", "Paid/Credit", "Fee Head Balance", "Running Balance", "DRCR"]
            : ["Dated", "Voucher No", "Narration", "Debit", "Credit", "Balance", "DRCR"];

        const pdf = new jsPDF();

        pdf.setFontSize(16);
        pdf.text("Student Statement", 14, 15);

        const data = accountData.map(row =>
            headers.map(header => row[headerMappings[header] as keyof typeof row] ?? "")
        );

        autoTable(pdf, {
            head: [headers],
            body: data,
            startY: 20,
        });

        pdf.save("student_statement.pdf");
    };

    // Fetch receipts data when tabIndex changes to 1
    useEffect(() => {
        if (tabIndex === 1 && registerationNumber) {
            getReceiptsData(registerationNumber);
        }
    }, [tabIndex, registerationNumber]);

    //--------for table Styling -----------

    const tableContainerStyle = {
        marginTop: 0,
        borderRadius: "10px",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
        maxWidth: "100%",
        minWidth: "800px",
        marginLeft: "auto",
        marginRight: "auto",
        overflowX: "auto",
    };

    // const tableHeadRowStyle = {
    //     //background: "linear-gradient(to right, #4A90E2, #9013FE)",
    // };

    const tableCellStyle = {
        color: "white",
        fontWeight: "bold",
        textTransform: "uppercase",
        padding: "14px",
        borderRight: "1px solid rgba(255, 255, 255, 0.2)",
        textAlign: "center",
        whiteSpace: "nowrap",
        border: "1px solid rgba(0,0,0,0.2)",
    };

    // const cellStyle = {
    //     textAlign: "center",
    //     padding: "12px",
    //     whiteSpace: "nowrap",
    //     border: "1px solid rgba(0,0,0,0.2)",
    // };

    const cellStyle = {
        textAlign: "center",
        whiteSpace: "wrap",
        border: "1px solid rgba(0,0,0,0.2)",
    };

    // Inside your component function
    const theme = useTheme();

    return (
        <PageContainer title="Student Statement" description="View statement and receipts">
            <Breadcrumb title="Account Statement & Receipts" items={[ { title: "Home", to: "/dashboard" }]} ></Breadcrumb>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                    <BlankCard>
                        {/* HEADER WITH LINEAR GRADIENT */}
                        {/* <Box sx={{
                            background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                            color: "white",
                            textAlign: "center",
                            padding: "20px",
                            borderRadius: "8px 8px 0 0",
                        }}>
                            <Typography variant="h4" fontWeight="bold">
                                Account Statement & Receipts
                            </Typography>
                        </Box> */}

                        <Tabs
                            value={tabIndex}
                            onChange={handleTabChange}
                            indicatorColor="primary"
                            textColor="primary"
                            variant="fullWidth"
                        >
                            <Tab
                                icon={
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <IconFileText width={20} height={20} />
                                        <Typography>Statement</Typography>
                                    </Box>
                                }
                                value={0}
                            />
                            <Tab
                                icon={
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        <IconReceipt2 width={20} height={20} />
                                        <Typography>Receipts</Typography>
                                    </Box>
                                }
                                value={1}
                            />
                        </Tabs>


                        <CardContent>
                            {tabIndex === 0 && (
                                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 3 }}>
                                    {/* Statement Type Selection */}
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: 3,
                                            flexWrap: "wrap"
                                        }}
                                    >
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            <Typography variant="subtitle1" fontWeight="bold">Type </Typography>
                                            <RadioGroup
                                                row
                                                value={statementType}
                                                onChange={(e) => {
                                                    setStatementType(e.target.value);
                                                    setAccountData([]);
                                                }}
                                                name="type"
                                            >
                                                <FormControlLabel value="D" control={<Radio />} label="Detailed" />
                                                <FormControlLabel value="S" control={<Radio />} label="Summarized" />
                                            </RadioGroup>
                                        </Box>

                                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                            <Button
                                                variant="contained"
                                                color="primary"
                                                onClick={() => getData(registerationNumber)}
                                                disabled={loading || !registerationNumber}
                                            >
                                                {loading ? "Loading..." : "Show"}
                                            </Button>

                                            <Button variant="outlined" color="secondary" onClick={resetData}>
                                                Reset
                                            </Button>

                                            {accountData.length > 0 && (
                                                <>
                                                    <Button
                                                        variant="contained"
                                                        color="success"
                                                        onClick={downloadCSV}
                                                        className="download-button"
                                                    >
                                                        <SaveAltIcon className="button-icon" /> Download in Excel
                                                    </Button>
                                                    <Button
                                                        variant="contained"
                                                        color="success"
                                                        onClick={downloadPDF}
                                                        className="download-button"
                                                    >
                                                        <PictureAsPdfIcon className="button-icon" /> Download in PDF
                                                    </Button>
                                                </>
                                            )}
                                        </Box>
                                    </Box>
                                    {accountData.length > 0 && (
                                        <TableContainer
                                            component={Paper}
                                            sx={{
                                                marginTop: 3,
                                                borderRadius: "10px",
                                                boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                                                width: "120%",
                                                marginLeft: "auto",
                                                marginRight: "auto",
                                                overflowX: "auto",
                                            }}
                                        >
                                            <Table>
                                                <TableHead>
                                                    <TableRow sx={{
                                                        background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                                    }}>
                                                        {(statementType === "S"
                                                            ? ["Semester", "Financial Year", "Fee Head", "Due/Debit", "Paid/Credit", "Fee Head Balance", "Running Balance", "DRCR"]
                                                            : ["Dated", "Voucher No", "Narration", "Debit", "Credit", "Balance", "DRCR"])
                                                            .map((header, index) => (
                                                                <TableCell
                                                                    key={index}
                                                                    sx={{
                                                                        color: "white",
                                                                        fontWeight: "bold",
                                                                        textTransform: "uppercase",
                                                                        padding: "12px",
                                                                        borderRight: "1px solid rgba(255, 255, 255, 0.2)",
                                                                        textAlign: "center",
                                                                        whiteSpace: "nowrap",
                                                                        border: "1px solid rgba(0,0,0,0.2)",
                                                                    }}
                                                                >
                                                                    {header}
                                                                </TableCell>
                                                            ))}
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {accountData.map((row, rowIndex) => (
                                                        <TableRow
                                                            key={rowIndex}
                                                            sx={{
                                                                backgroundColor: rowIndex % 2 === 0 ? "#f9f9f9" : "#ffffff",
                                                                "&:hover": { backgroundColor: "#e3f2fd" },
                                                            }}
                                                        >
                                                            {statementType === "S" ? (
                                                                <>
                                                                    <TableCell sx={cellStyle}>{row.term}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.financialYear}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.feeHead}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.due}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.paid}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.feeHeadBalance}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.feeHeadBalance}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.drcr}</TableCell>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <TableCell sx={cellStyle}>{row.date}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.vNo}</TableCell>
                                                                    <TableCell sx={{ ...cellStyle, textAlign: "left", maxWidth: "300px", wordWrap: "break-word" }}>
                                                                        {row.narration}
                                                                    </TableCell>
                                                                    <TableCell sx={cellStyle}>{row.debit}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.credit}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.balance}</TableCell>
                                                                    <TableCell sx={cellStyle}>{row.drcr}</TableCell>
                                                                </>
                                                            )}
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    )}
                                    {error && <Typography color="error">{error}</Typography>}
                                </Box>
                            )}
                            {tabIndex === 1 && (
                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 2 }}>
                                    <TableContainer
                                        component={Paper}
                                        sx={{
                                            ...tableContainerStyle,
                                            maxHeight: "350px",
                                            overflowY: "auto",
                                        }}
                                    >
                                        <Table>
                                            <TableHead
                                                sx={{
                                                    position: "sticky",
                                                    top: 0,
                                                    zIndex: 1000,
                                                }}
                                            >
                                                <TableRow sx={{
                                                    background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                                    // ...tableHeadRowStyle
                                                }}>
                                                    {["Receipt No.", "Date", "Receipt Type", "Year", "Term", "Total Amount", "Action"].map(
                                                        (header, index) => (
                                                            <TableCell
                                                                key={index}
                                                                sx={{
                                                                    ...tableCellStyle,
                                                                    color: theme.palette.primary.contrastText,
                                                                    fontWeight: "bold",
                                                                    borderRight: `1px solid ${theme.palette.primary.light}`,
                                                                }}
                                                            >
                                                                {header}
                                                            </TableCell>
                                                        )
                                                    )}
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {loading ? (
                                                    <TableRow>
                                                        <TableCell colSpan={7} align="center">
                                                            <CircularProgress />
                                                        </TableCell>
                                                    </TableRow>
                                                ) : receiptData.length > 0 ? (
                                                    receiptData.map((row, index) => (
                                                        <TableRow
                                                            key={index}
                                                            sx={{
                                                                backgroundColor: index % 2 === 0 ? theme.palette.background.default : theme.palette.background.paper,
                                                                "&:hover": { backgroundColor: theme.palette.action.hover },
                                                            }}
                                                        >
                                                            <TableCell sx={cellStyle}>{row.referenceNumber}</TableCell>
                                                            <TableCell sx={cellStyle}>{row.date}</TableCell>
                                                            <TableCell sx={cellStyle}>{row.receiptType}</TableCell>
                                                            <TableCell sx={cellStyle}>{row.year}</TableCell>
                                                            <TableCell sx={cellStyle}>{row.term}</TableCell>
                                                            <TableCell sx={cellStyle}>{row.totalReceiptAmount}</TableCell>
                                                            <TableCell sx={cellStyle}>
                                                                <Button
                                                                    variant="contained"
                                                                    color="primary"
                                                                    onClick={() => ViewReceipt(row)}
                                                                    disabled={loadingRows[row.receiptNumber] || false}
                                                                    sx={{
                                                                        minWidth: "100px",
                                                                        fontWeight: "bold",
                                                                        textTransform: "none",
                                                                        boxShadow: 2,
                                                                        "&:hover": {
                                                                            backgroundColor: theme.palette.primary.dark,
                                                                        },
                                                                    }}
                                                                >
                                                                    {loadingRows[row.receiptNumber] ? (
                                                                        <CircularProgress size={20} color="inherit" />
                                                                    ) : (
                                                                        "View"
                                                                    )}
                                                                </Button>
                                                            </TableCell>
                                                        </TableRow>
                                                    ))
                                                ) : (
                                                    <TableRow>
                                                        <TableCell colSpan={7} align="center">
                                                            No Data Available
                                                        </TableCell>
                                                    </TableRow>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Box>
                            )}
                        </CardContent>
                    </BlankCard>
                </Grid>
            </Grid>
            {/* Render ReceiptView when selectedReceipt is not null */}
            {selectedReceipt && (
                <ReceiptView
                    data={selectedReceipt}
                // onClose={() => setSelectedReceipt(null)}
                />
            )}
        </PageContainer>
    );

};
export default StudentStatement;



