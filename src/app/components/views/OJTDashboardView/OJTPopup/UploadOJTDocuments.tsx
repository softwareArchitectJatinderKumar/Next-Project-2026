"use client";

import React, { useEffect, useRef, useState } from "react";
import ArticleIcon from "@mui/icons-material/Article";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Button,
  FormControlLabel,
  Switch,
  Divider,
  TextField,
  Tooltip,
  Chip,
  Dialog,
  IconButton,
  Modal,
  Snackbar,
  Alert,
  Select,
  MenuItem,
} from "@mui/material";
import UploadFileIcon from '@mui/icons-material/UploadFile';
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControl from "@mui/material/FormControl";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BusinessIcon from "@mui/icons-material/Business";
import HistoryIcon from "@mui/icons-material/History";
import CloseIcon from "@mui/icons-material/Close";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import DocumentScannerOutlinedIcon from '@mui/icons-material/DocumentScannerOutlined';
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import { IconX } from "@tabler/icons-react";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { GetOJTDocMonths } from "@/app/actions/OJTDashboard/OJTDocumentMonths";

import { OJTMonthHistory } from "@/app/actions/OJTDashboard/OJTDocumentMonthHistory";
import { uploadIdCard } from "@/app/actions/OJTDashboard/OJTUploadIDCard";
import { Tabs, Tab } from "@mui/material";
// import Documentdetail from "./uploadOJTFile/Documentdetail";
import MuiAlert from "@mui/material/Alert";
import Documentdetail from "./OJTPopup/uploadOJTFile/Documentdetail";
import OJTFileUpload from "./OJTPopup/uploadOJTFile/OJTFileUpload";
import OJTHistory from "./OJTPopup/uploadOJTFile/OJTHistory";


const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  // width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
  width: { xs: '90%', sm: 500 },
  height: 'auto',
};

const ojtGuidelines = [
  {
    id: 1,
    rule: " Important points related for Uploading documents.",
  },
  {
    id: 2,
    rule: "All the Documents should be in PDF format.",
  },
  {
    id: 3,
    rule: "Save the Document as per the format - without space and special charcter.",
  },
  { id: 4, rule: " Make sure the documents uploaded must be clear and visible , without any modification." },
  { id: 5, rule: "For Online Salary Mode,Upload salary slip and bank statement and for offline mode upload any supporting document( email or stamped document) from the company." },
    { id: 5, rule: "In case of Disapproved documents,upload only disapproved document rather than uploading all." },
];



// Sample documents object using that type


interface UploadDocumentsProps {
  isOpen: boolean;
  closeModal: (data?: boolean) => void;
  request: any;


}

const UploadDocuments: React.FC<UploadDocumentsProps> = ({ isOpen, closeModal, onDataFetched, request, }: any) => {

  if (!isOpen) return null;
  const [openUploadDocuments, setOpenUploadFiles] = React.useState(false);
  const [showOJTUpload, setShowOJTUpload] = React.useState(false);

  const handleClose = () => {
    closeModal(false)
    setOpenUploadFiles(false);
    //console.log("show",show);
    //setShow(false);
    setShow(!show);
  };




  const [show, setShow] = useState<boolean>(true);

  const [showMonthHistory, setShowMonthHistory] = useState<boolean>(false);

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState<string | null>();

  const [expanded, setExpanded] = useState(false);

  const [inputValue, setInputValue] = useState("");

  const [openToast, setOpenToast] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [ErroropenToast, setErrorOpenToast] = useState(false);
 const [tabValue, setTabValue] = useState(0); 
const [successToast, setsuccessToast] = useState(false);

  const [loading, setLoading] = useState<boolean>(true);
  const isDataFetched = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const [months, setmonths] = useState<any[]>([]);

  const uniqueMonths = Array.from(new Set(months.map(m => m.Salarymonth)));
  const uniqueYears = Array.from(new Set(months.map(m => m.Salaryyear)));
  const [selectedMonth, setSelectedMonth] = useState<number | "">("");
  const [selectedYear, setSelectedYear] = useState<number | "">("");
  const [selectedFilteredMonth, setSelectedFilteredMonth] = useState<any | null>(null);
  const [Message, setMessage] = useState<any>("");


useEffect(() => {
  const fetchPlacementData = async () => {
    if (!isOpen || !request || isDataFetched.current) return;

    try {
      setLoading(true);
      setError(null);

      const reqId = {
        Id: request,
        Mnth: null,
        Year: null
      };

      if (!session?.user?.token) {
        throw new Error("Session or token is missing");
      }

      const splitValue = session.user.token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(reqId);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const response = await GetOJTDocMonths(Data);
      if (response.status === "success") {
        const apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
          console.log("documentsss", parsedData)
        setmonths(parsedData);
     
        if (parsedData.length > 0) {
          setSelectedMonth(parsedData[0].Salarymonth);
          setSelectedYear(parsedData[0].Salaryyear);
        }
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
      isDataFetched.current = true;
    }
  };

  fetchPlacementData();
}, [isOpen, request, session]);





const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
  setTabValue(newValue);
};



  const handleToggle = () => {
    setExpanded(!expanded);
  };

  const [salaryMode, setSalaryMode] = useState<string>("Online"); // state to track selected value


  const handleSalaryModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSalaryMode(event.target.value);
  };


  //^ Open Modal for uploading Id Card
  const [open, setOpen] = useState(false);
  const [idCardIssued, setIdCardIssued] = useState<string | null>(null);

  const handleOpen = () => setOpen(true);

  const handleCloseModal = () => {
    setOpen(false);
    //setIdCardIssued(null); // reset on close
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };


const handleMonthFilterFromUpload = (month: number, year: number) => {
  const found = months.find(
    (m) => m.Salarymonth === month && m.Salaryyear === year
  );
  if (found) {
    setSelectedFilteredMonth(found);
    setSelectedMonth(month);
    setSelectedYear(year);
    setTabValue(1); // Stay on upload tab
  }
};


  //^ Submit Function
  const handleSubmit = () => {
    setOpenToast(true);
    return;
    // setSubmitData(true);
  };





  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];

      // console.log("agag", file);

      if (file.type !== "application/pdf") {

        setErrorOpenToast(true);

        setUploadedFile(file);
        return;
      }

      setErrorMessage(""); // Clear previous error
      setUploadedFile(file);
      setPreviewURL(URL.createObjectURL(file));
    }
  };

  const handleDelete = () => {
    setUploadedFile(null);
    setPreviewURL(null);
  };

  const handleViewfile = () => {
    if (previewURL) window.open(previewURL, "_blank");
  };

  const handleView = (fileUrl?: string) => {
    const url = fileUrl || previewURL;
    if (url) {
      window.open(url, "_blank");
    }
  };

  const handleConfirm = async (request: any) => {

    const formfields = {
      IdCardIssued: idCardIssued === 'yes' ? 1 : 0,

      ApplicationId: request.toString(),
      file: uploadedFile?.name

    };



    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }
    if (!uploadedFile) {
      throw new Error("File is required");
    }

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);


    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response1 = await uploadIdCard(Data, uploadedFile);
    const decryptedData = decryptDataforResponse(response1.apiResponse.data, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    
    if (Array.isArray(parsedData) && parsedData[0]?.msg) {
      setMessage(parsedData[0].msg);
    } else if (parsedData.msg) {
      setMessage(parsedData.msg);
    } else {
      setMessage("Unexpected response");
    }
     setsuccessToast(true);

  };

  const handleShow = () => {
  const found = months.find(
    (m) => m.Salarymonth === selectedMonth && m.Salaryyear === selectedYear
  );
  if (found) {
    setSelectedFilteredMonth(found);
    setTabValue(1); // redirect to Upload tab
  }
};

const handleBackToDocumentDetail = () => {
  setTabValue(0); 
  setSelectedFilteredMonth(null);
};

  return (

    <>

      <Snackbar
        open={openToast}
        autoHideDuration={3000}
        onClose={() => setOpenToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setOpenToast(false)} severity="error" sx={{ width: "150%" }}>
          All the documents submitted successfully.
        </Alert>

      </Snackbar>
      <Snackbar
        open={ErroropenToast}
        autoHideDuration={3000}
        onClose={() => setErrorOpenToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
          Please choose a PDF file only.
        </Alert>
      </Snackbar>

       <Snackbar
              open={successToast}
              autoHideDuration={10000}
              onClose={() => setsuccessToast(false)}
              anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
              <MuiAlert
                onClose={() => setsuccessToast(false)}
               
                severity="error"
                sx={{ width: "100%",fontWeight: 'bold' }}
              >
                {Message}
              </MuiAlert>
            </Snackbar>

      <Box
        sx={{
          maxWidth: 900,
          margin: "20px auto",
          padding: 0,
          border: "1px solid #f0f0f0",
          borderRadius: 1,
          marginTop: 5
        }}
      >


        <Dialog
          open={isOpen}
          onClose={handleClose}
          scroll="paper"
          fullWidth
          maxWidth="lg"
          PaperProps={{
            sx: {
              width: { xs: "90%", md: "50%" },
              height: { md: "95%" },
            },
          }}
        >
          <Scrollbar
            sx={{
              height: { xs: '200px', md: '638px' }
            }}
          >


            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center", // Ensures vertical alignment
                color: (theme: {
                  palette: { mode: string; text: { primary: string } };
                }) => theme.palette.text.primary,
                fontSize: { xs: "1.2rem", sm: "1.2rem", md: "1rem" },
                m: 2,
              }}
            >
            
              <Box sx={{ display: "flex", alignItems: "center" }}>
                Upload Documents
                <Chip
                  label={months?.[0]?.CompanyIDCardFile ? "View ID Card" : "Upload ID Card"}
                  size="small"
                  onClick={() => {
                    if (months?.[0]?.CompanyIDCardFile) {
                      handleView(months[0].CompanyIDCardFile); // Open viewer if exists
                    } else {
                      handleOpen(); // Open upload modal if not
                    }
                  }}
                  sx={{ borderColor: "2px solid green", ml: 1 }}
                />
              </Box>


              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Tooltip title="Month History">
                  <HistoryIcon
                    onClick={() => setShowMonthHistory(!showMonthHistory)}
                    sx={{ cursor: "pointer" }}
                  />
                </Tooltip>
                <IconButton onClick={handleClose} size="small" sx={{ ml: 2 }}>
                  <IconX size={24} />
                </IconButton>
              </Box>
            </Typography>

            <Modal open={open} onClose={handleClose} >
              <Box sx={style}>
                <IconButton
                  onClick={handleCloseModal}
                  sx={{ position: "absolute", top: 8, right: 8, }}
                >
                  <CloseIcon sx={{ m: 6 }} />
                </IconButton>

                <Typography variant="h6" gutterBottom>
                  Is ID Card Issued?
                </Typography>
                <Box>
                  <Typography>
                    {idCardIssued === 'yes' ? 'Upload ID Card' : 'Any Supporting Document?'}
                  </Typography>
                  <Box
                    display="flex"
                    gap={2}
                    mb={2}
                    alignItems="center"
                    justifyContent="center"
                  >
                    Choose One :{" "}
                    <RadioGroup
                      row
                      value={idCardIssued}
                      onChange={(e) => {
                        setIdCardIssued(e.target.value);
                        setUploadedFile(null);
                        setPreviewURL(null);
                      }}
                    >
                      <FormControlLabel
                        value="yes"
                        control={<Radio />}
                        label="Yes"
                      />
                      <FormControlLabel value="no" control={<Radio />} label="No" />
                    </RadioGroup>
                  </Box>
                  {idCardIssued && (
                    <Box mt={2}>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        {/* Left: Label with icon */}
                        <Box display="flex" alignItems="center">
                          <UploadFileIcon sx={{ mr: 1 }} color="primary" />
                          <Typography>
                            {idCardIssued === 'yes'
                              ? 'Upload ID Card'
                              : 'Any Supporting Document?'}
                          </Typography>
                        </Box>

                        {/* Right: Choose File Button */}
                        {!uploadedFile && (
                          <label htmlFor="upload">
                            <Typography
                              component="span"
                              sx={{
                                cursor: 'pointer',
                                color: '#007BFF',
                                border: '1px solid #007BFF',
                                borderRadius: '30px',
                                padding: '4px 12px',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  backgroundColor: '#007BFF',
                                  color: '#fff',
                                },
                              }}
                            >
                              Choose File
                            </Typography>
                          </label>
                        )}
                        <input
                          id="upload"
                          name="file"
                          type="file"
                          accept="application/pdf"
                          onChange={handleFileChange}
                          style={{ display: 'none' }}
                        />

                        <input
                          id="upload"
                          name="file"
                          type="file"
                          accept="application/pdf"
                          onChange={handleFileChange}
                          style={{ display: 'none' }}
                        />


                        <input
                          id="upload"
                          name="file"
                          //  disabled={fileDisabled} 
                          type="file"
                          accept="application/pdf"
                          onChange={handleFileChange}
                          style={{ display: 'none' }}
                        />

                      </Box>
                      {errorMessage && (
                        <Typography sx={{ color: "red", mt: 5 }}>{errorMessage}</Typography>
                      )}


                    </Box>
                  )}

                  {/* File Uploaded View */}
                  {uploadedFile && (
                    <Box mt={2}>
                      {previewURL && uploadedFile.type.startsWith('image/') && (
                        <Box mt={1}>
                          <img
                            src={previewURL}
                            alt="Preview"
                            style={{
                              maxWidth: '100%',
                              maxHeight: '200px',
                              borderRadius: 4,
                              objectFit: 'contain',
                            }}
                          />
                        </Box>
                      )}

                      <Box display="flex" justifyContent="space-between">
                        <Button variant="outlined" onClick={handleViewfile } sx={{ mt: "5px" }}>
                          View Full
                        </Button>
                        <Button variant="outlined" color="error" onClick={handleDelete}>
                          Delete
                        </Button>
                      </Box>
                    </Box>
                  )}

                </Box>


                {/* Submit Button */}
                <Button
                  // disabled={isdocumentuploaded}
                  onClick={() => handleConfirm(request)}

                  // onClick={handleSubmit}
                  sx={{ mt: '12px' }}
                >
                  Submit
                </Button>


              </Box>
              
            </Modal>
            
              {!showMonthHistory && (
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    pr: 2,
                 
                  }}
                >
                  <ArticleIcon sx={{
                    color: "brown", mr: "2px",
                    ml: "8px"
                  }} />
                  OJT Guidelines
                  <Typography sx={{ color: "red", ml: 1, fontWeight: "bold" }}>
                    {" "}
                    ( Please read it before uploading Documents ! )
                  </Typography>
                  <IconButton onClick={handleToggle} sx={{ p: 0, float: "right" }}>
                    {expanded ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
                  </IconButton>
                </Typography>

                {expanded && (
                  <List>
                    {ojtGuidelines.map((item, index) => (
                      <ListItem key={index}>
                        {index + 1}. {item.rule}
                      </ListItem>
                    ))}
                  </List>
                )}
              </Box>
            )}
            {!showMonthHistory &&(
            <Tabs
  value={tabValue}
  onChange={handleTabChange}
  indicatorColor="primary"
  textColor="primary"
  
 
  // variant="fullWidth" 
>
  {/* <Tab label="Detail " sx={{ fontSize: '1.1rem' }} /> */}
 
  {/* <Tab label=" Upload" sx={{ fontSize: '1.1rem' }} /> */}
  
</Tabs>
)}

            {!showMonthHistory && tabValue === 1 && (
              <Box>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{
                    mb: 2,
                    color: (theme) =>
                      theme.palette.mode === "dark"
                        ? theme.palette.text.primary
                        : theme.palette.text.primary,
                    fontSize: { xs: "0.8rem", sm: "1rem", md: "0.8rem" },
                  }}
                >

                </Typography>

                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                  <Select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    sx={{ minWidth: 100 }}
                  >
                    {uniqueMonths.map((month) => (
                      <MenuItem key={month} value={month}>
                        {month}
                      </MenuItem>
                    ))}
                  </Select>

                  <Select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    sx={{ minWidth: 100 }}
                  >
                    {uniqueYears.map((year) => (
                      <MenuItem key={year} value={year}>
                        {year}
                      </MenuItem>
                    ))}
                  </Select>


                  <Button
                    variant="contained"
                    onClick={handleShow}
                  >
                    Show
                  </Button>
                </Box>
              </Box>
            )}

{/* <Box>
  {tabValue === 0 && (
    <Box>
      {showMonthHistory ? (
        <OJTHistory request={request} />
      ) : (
        <Documentdetail
          request={request}
          onOpenOJTUpload={() => setShowOJTUpload(true)}
          onMonthSelect={(month:any, year:any) => {
            const found = months.find(
              (m) => m.Salarymonth === month && m.Salaryyear === year
            );
            if (found) {
              setSelectedFilteredMonth(found);
              setSelectedMonth(month);
              setSelectedYear(year);
              setTabValue(1);
            }
          }} 
        />
      )}
    </Box>
  )}

  {tabValue === 1 && (
    <Box>
      {showMonthHistory ? (
        <OJTHistory request={request} />
      ) : selectedFilteredMonth ? (
        <OJTFileUpload
  key={`${selectedFilteredMonth.Salarymonth}-${selectedFilteredMonth.Salaryyear}`}
  Details={selectedFilteredMonth}
  request={request}
   onBack={handleBackToDocumentDetail} 
  data={selectedFilteredMonth}
  onFilterMonthChange={handleMonthFilterFromUpload}
  onUploadSuccess={() => closeModal(false)}
/>

      ) : months[0] ? (
        <OJTFileUpload
  key={`default-${months[0].Salarymonth}-${months[0].Salaryyear}`}
  Details={months[0]}
  request={request}
   onBack={handleBackToDocumentDetail} 
  data={months[0]}
  onFilterMonthChange={handleMonthFilterFromUpload}
  onUploadSuccess={() => closeModal(false)}
/>

      ) : null}
    </Box>
  )}
</Box> */}


<Box>
  {tabValue === 0 && (
    <Box>
      {showMonthHistory ? (
        <OJTHistory request={request} />
      ) : (
        <Documentdetail
          request={request}
          onOpenOJTUpload={() => setShowOJTUpload(true)}
          onMonthSelect={(month:any, year:any) => {
            const found = months.find(
              (m) => m.Salarymonth === month && m.Salaryyear === year
            );
            if (found) {
              setSelectedFilteredMonth(found);
              setSelectedMonth(month);
              setSelectedYear(year);
              setTabValue(1);
            }
          }} 
        />
      )}
    </Box>
  )}

  {tabValue === 1 && (
    <Box>
      {showMonthHistory ? (
        <OJTHistory request={request} />
      ) : selectedFilteredMonth ? (
        <OJTFileUpload
  key={`${selectedFilteredMonth.Salarymonth}-${selectedFilteredMonth.Salaryyear}`}
  Details={selectedFilteredMonth}
  request={request}
   onBack={handleBackToDocumentDetail} 
  data={selectedFilteredMonth}
  onFilterMonthChange={handleMonthFilterFromUpload}
  onUploadSuccess={() => closeModal(false)}
/>

      ) : months[0] ? (
        <OJTFileUpload
  key={`default-${months[0].Salarymonth}-${months[0].Salaryyear}`}
  Details={months[0]}
  request={request}
   onBack={handleBackToDocumentDetail} 
  data={months[0]}
  onFilterMonthChange={handleMonthFilterFromUpload}
  onUploadSuccess={() => closeModal(false)}
/>

      ) : null}
    </Box>
  )}
</Box>


          </Scrollbar>



        </Dialog>
      </Box>
    </>

  )

};

export default UploadDocuments;




function setApiResponse(arg0: { status: string; message: any; data: any; }) {
  throw new Error("Function not implemented.");
}









// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import ArticleIcon from "@mui/icons-material/Article";
// import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
// import {
//   Box,
//   Typography,
//   List,
//   ListItem,
//   ListItemAvatar,
//   Avatar,
//   ListItemText,
//   Button,
//   FormControlLabel,
//   Switch,
//   Divider,
//   TextField,
//   Tooltip,
//   Chip,
//   Dialog,
//   IconButton,
//   Modal,
//   Snackbar,
//   Alert,
//   Select,
//   MenuItem,
// } from "@mui/material";
// import UploadFileIcon from '@mui/icons-material/UploadFile';
// import Radio from "@mui/material/Radio";
// import RadioGroup from "@mui/material/RadioGroup";
// import FormControl from "@mui/material/FormControl";
// import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import BusinessIcon from "@mui/icons-material/Business";
// import HistoryIcon from "@mui/icons-material/History";
// import CloseIcon from "@mui/icons-material/Close";
// import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
// import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
// import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
// import DocumentScannerOutlinedIcon from '@mui/icons-material/DocumentScannerOutlined';
// import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
// import { IconX } from "@tabler/icons-react";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { GetOJTDocMonths } from "@/app/actions/OJTDashboard/OJTDocumentMonths";
// import OJTFileUpload from "./uploadOJTFile/OJTFileUpload";
// import OJTHistory from "./uploadOJTFile/OJTHistory";
// import { OJTMonthHistory } from "@/app/actions/OJTDashboard/OJTDocumentMonthHistory";
// import { uploadIdCard } from "@/app/actions/OJTDashboard/OJTUploadIDCard";
// import { Tabs, Tab } from "@mui/material";
// import Documentdetail from "./uploadOJTFile/Documentdetail";
// import MuiAlert from "@mui/material/Alert";
// // import Uploaddocuments from "./uploadOJTFile/UploadDocuments";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   // width: 400,
//   bgcolor: "background.paper",
//   boxShadow: 24,
//   borderRadius: 2,
//   p: 4,
//   width: { xs: '90%', sm: 500 },
//   height: 'auto',
// };

// const ojtGuidelines = [
//   {
//     id: 1,
//     rule: "Submit documents only in PDF format with no special characters in filenames.",
//   },
//   {
//     id: 2,
//     rule: "Ensure all scanned documents are clear, legible, and not blurry.",
//   },
//   {
//     id: 3,
//     rule: "Include required content such as attendance logs and supervisor signatures.",
//   },
//   { id: 4, rule: "Maintain correct order of pages in multi-page PDFs." },
//   { id: 5, rule: "File size must not exceed 5MB for smooth upload." },
// ];



// // Sample documents object using that type


// interface UploadDocumentsProps {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   request: any;

//  rowKey: any
// }

// const UploadDocuments: React.FC<UploadDocumentsProps> = ({ isOpen, closeModal, onDataFetched, request,rowKey }: any) => {

//   if (!isOpen) return null;
//   const [openUploadDocuments, setOpenUploadFiles] = React.useState(false);

//   const handleClose = () => {
//     closeModal(false)
//     setOpenUploadFiles(false);
//     //console.log("show",show);
//     //setShow(false);
//     setShow(!show);
//   };




//   const [show, setShow] = useState<boolean>(true);

//   const [showMonthHistory, setShowMonthHistory] = useState<boolean>(false);

//   const [uploadedFile, setUploadedFile] = useState<File | null>(null);
//   const [previewURL, setPreviewURL] = useState<string | null>();

//   const [expanded, setExpanded] = useState(false);

//   const [inputValue, setInputValue] = useState("");

//   const [openToast, setOpenToast] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [ErroropenToast, setErrorOpenToast] = useState(false);
//  const [tabValue, setTabValue] = useState(0); 
// const [successToast, setsuccessToast] = useState(false);

//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//   const [months, setmonths] = useState<any[]>([]);

//   const uniqueMonths = Array.from(new Set(months.map(m => m.Salarymonth)));
//   const uniqueYears = Array.from(new Set(months.map(m => m.Salaryyear)));
//   const [selectedMonth, setSelectedMonth] = useState<number | "">("");
//   const [selectedYear, setSelectedYear] = useState<number | "">("");
//   const [selectedFilteredMonth, setSelectedFilteredMonth] = useState<any | null>(null);
//   const [Message, setMessage] = useState<any>("");





// useEffect(() => {
//   const fetchPlacementData = async () => {
//     if (!isOpen || !request || isDataFetched.current) return;

//     try {
//       setLoading(true);
//       setError(null);

//       const reqId = {
//         Id: request,
//         Mnth: null,
//         Year: null
//       };
//   // console.log("id is",reqId)
//       if (!session?.user?.token) {
//         throw new Error("Session or token is missing");
//       }

//       const splitValue = session.user.token.split("NEXT2121ANG");
//       const credentialsJson = JSON.stringify(reqId);
//       const { Data } = encryptData(credentialsJson, splitValue[1]);

//       const response = await GetOJTDocMonths(Data);
//       if (response.status === "success") {
//         const apiData = response.ApiData;
//         const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//         const parsedData = JSON.parse(decryptedData);
//           // console.log("documentsss", parsedData)
//         setmonths(parsedData);
//         // ✅ Set default month/year after setting months
//         if (parsedData.length > 0) {
//           setSelectedMonth(parsedData[0].Salarymonth);
//           setSelectedYear(parsedData[0].Salaryyear);
//         }
//       } else {
//         setError(response.message);
//       }
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Unknown error occurred");
//     } finally {
//       setLoading(false);
//       isDataFetched.current = true;
//     }
//   };

//   fetchPlacementData();
// }, [isOpen, request, session]);





// const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
//   setTabValue(newValue);
// };



//   const handleToggle = () => {
//     setExpanded(!expanded);
//   };

//   const [salaryMode, setSalaryMode] = useState<string>("Online"); // state to track selected value


//   const handleSalaryModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setSalaryMode(event.target.value);
//   };


//   //^ Open Modal for uploading Id Card
//   const [open, setOpen] = useState(false);
//   const [idCardIssued, setIdCardIssued] = useState<string | null>(null);

//   const handleOpen = () => setOpen(true);

//   const handleCloseModal = () => {
//     setOpen(false);
//     //setIdCardIssued(null); // reset on close
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setInputValue(e.target.value);
//   };











//   //^ Submit Function
//   const handleSubmit = () => {
//     setOpenToast(true);
//     return;
//     // setSubmitData(true);
//   };





//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {

//     const files = e.target.files;
//     if (files && files.length > 0) {
//       const file = files[0];

//       // console.log("agag", file);

//       if (file.type !== "application/pdf") {

//         setErrorOpenToast(true);

//         setUploadedFile(file);
//         return;
//       }

//       setErrorMessage(""); // Clear previous error
//       setUploadedFile(file);
//       setPreviewURL(URL.createObjectURL(file));
//     }
//   };

//   const handleDelete = () => {
//     setUploadedFile(null);
//     setPreviewURL(null);
//   };

//   const handleViewfile = () => {
//     if (previewURL) window.open(previewURL, "_blank");
//   };

//   const handleView = (fileUrl?: string) => {
//     const url = fileUrl || previewURL;
//     if (url) {
//       window.open(url, "_blank");
//     }
//   };






//   const handleConfirm = async (request: any) => {

//     const formfields = {
//       IdCardIssued: idCardIssued === 'yes' ? 1 : 0,

//       ApplicationId: request.toString(),
//       file: uploadedFile?.name

//     };



//     if (!session || !session.user || !session.user.token) {
//       throw new Error("Session or token is missing");
//     }
//     if (!uploadedFile) {
//       throw new Error("File is required");
//     }

//     let splitValue = session.user.token.split("NEXT2121ANG");
//     const credentialsJson = JSON.stringify(formfields);


//     const { Data } = encryptData(credentialsJson, splitValue[1]);
//     const response1 = await uploadIdCard(Data, uploadedFile);
//     const decryptedData = decryptDataforResponse(response1.apiResponse.data, splitValue[1]);
//     const parsedData = JSON.parse(decryptedData);
    
//     if (Array.isArray(parsedData) && parsedData[0]?.msg) {
//       setMessage(parsedData[0].msg);
//     } else if (parsedData.msg) {
//       setMessage(parsedData.msg);
//     } else {
//       setMessage("Unexpected response");
//     }
//      setsuccessToast(true);

//   };

//   const handleShow = () => {
//   const found = months.find(
//     (m) => m.Salarymonth === selectedMonth && m.Salaryyear === selectedYear
//   );
//   if (found) {
//     setSelectedFilteredMonth(found);
//     setTabValue(0); // redirect to Upload tab
//   }
// };



//   return (

//     <>

//       <Snackbar
//         open={openToast}
//         autoHideDuration={3000}
//         onClose={() => setOpenToast(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <Alert onClose={() => setOpenToast(false)} severity="error" sx={{ width: "150%" }}>
//           All the documents submitted successfully.
//         </Alert>

//       </Snackbar>
//       <Snackbar
//         open={ErroropenToast}
//         autoHideDuration={3000}
//         onClose={() => setErrorOpenToast(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
//           Please choose a PDF file only.
//         </Alert>
//       </Snackbar>

//        <Snackbar
//               open={successToast}
//               autoHideDuration={10000}
//               onClose={() => setsuccessToast(false)}
//               anchorOrigin={{ vertical: "top", horizontal: "center" }}
//             >
//               <MuiAlert
//                 onClose={() => setsuccessToast(false)}
               
//                 severity="error"
//                 sx={{ width: "100%",fontWeight: 'bold' }}
//               >
//                 {Message}
//               </MuiAlert>
//             </Snackbar>

     


//         <Dialog
//           open={isOpen}
//           onClose={handleClose}
//           scroll="paper"
//           fullWidth
//           maxWidth="lg"
//          PaperProps={{
//   sx: {
//     width: { xs: "90%", md: "200%" },
//     height: { md: "100%" },
//   },
// }}

//         >
//           <Scrollbar
//             sx={{
//                height: { xs: '100%', md: '100%' },
//             }}
//           >


//             <Typography
//               variant="h6"
//               fontWeight="bold"
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 color: (theme: {
//                   palette: { mode: string; text: { primary: string } };
//                 }) => theme.palette.text.primary,
//                 fontSize: { xs: "1.2rem", sm: "1.2rem", md: "1rem" },
//                 m: 2,
//               }}
//             >
            
//               <Box sx={{ display: "flex", alignItems: "center" }}>
//                 Upload Documents
//                 <Chip
//                   label={months?.[0]?.CompanyIDCardFile ? "View ID Card" : "Upload ID Card"}
//                   size="small"
//                   onClick={() => {
//                     if (months?.[0]?.CompanyIDCardFile) {
//                       handleView(months[0].CompanyIDCardFile); // Open viewer if exists
//                     } else {
//                       handleOpen(); // Open upload modal if not
//                     }
//                   }}
//                   sx={{ borderColor: "2px solid green", ml: 1 }}
//                 />
//               </Box>


//               <Box sx={{ display: "flex", alignItems: "center" }}>
//                 <Tooltip title="Month History">
//                   <HistoryIcon
//                     onClick={() => setShowMonthHistory(!showMonthHistory)}
//                     sx={{ cursor: "pointer" }}
//                   />
//                 </Tooltip>
//                 <IconButton onClick={handleClose} size="small" sx={{ ml: 2 }}>
//                   <IconX size={24} />
//                 </IconButton>
//               </Box>
//             </Typography>

//             <Modal open={open} onClose={handleClose} >
//               <Box sx={style}>
//                 <IconButton
//                   onClick={handleCloseModal}
//                   sx={{ position: "absolute", top: 8, right: 8, }}
//                 >
//                   <CloseIcon sx={{ m: 6 }} />
//                 </IconButton>

//                 <Typography variant="h6" gutterBottom>
//                   Is ID Card Issued?
//                 </Typography>
//                 <Box>
//                   <Typography>
//                     {idCardIssued === 'yes' ? 'Upload ID Card' : 'Any Supporting Document?'}
//                   </Typography>
//                   <Box
//                     display="flex"
//                     gap={2}
//                     mb={2}
//                     alignItems="center"
//                     justifyContent="center"
//                   >
//                     Choose One :{" "}
//                     <RadioGroup
//                       row
//                       value={idCardIssued}
//                       onChange={(e) => {
//                         setIdCardIssued(e.target.value);
//                         setUploadedFile(null);
//                         setPreviewURL(null);
//                       }}
//                     >
//                       <FormControlLabel
//                         value="yes"
//                         control={<Radio />}
//                         label="Yes"
//                       />
//                       <FormControlLabel value="no" control={<Radio />} label="No" />
//                     </RadioGroup>
//                   </Box>
//                   {idCardIssued && (
//                     <Box mt={2}>
//                       <Box
//                         display="flex"
//                         justifyContent="space-between"
//                         alignItems="center"
//                       >
//                         {/* Left: Label with icon */}
//                         <Box display="flex" alignItems="center">
//                           <UploadFileIcon sx={{ mr: 1 }} color="primary" />
//                           <Typography>
//                             {idCardIssued === 'yes'
//                               ? 'Upload ID Card'
//                               : 'Any Supporting Document?'}
//                           </Typography>
//                         </Box>

//                         {/* Right: Choose File Button */}
//                         {!uploadedFile && (
//                           <label htmlFor="upload">
//                             <Typography
//                               component="span"
//                               sx={{
//                                 cursor: 'pointer',
//                                 color: '#007BFF',
//                                 border: '1px solid #007BFF',
//                                 borderRadius: '30px',
//                                 padding: '4px 12px',
//                                 textAlign: 'center',
//                                 transition: 'all 0.3s ease',
//                                 '&:hover': {
//                                   backgroundColor: '#007BFF',
//                                   color: '#fff',
//                                 },
//                               }}
//                             >
//                               Choose File
//                             </Typography>
//                           </label>
//                         )}
//                         <input
//                           id="upload"
//                           name="file"
//                           type="file"
//                           accept="application/pdf"
//                           onChange={handleFileChange}
//                           style={{ display: 'none' }}
//                         />

//                         <input
//                           id="upload"
//                           name="file"
//                           type="file"
//                           accept="application/pdf"
//                           onChange={handleFileChange}
//                           style={{ display: 'none' }}
//                         />


//                         <input
//                           id="upload"
//                           name="file"
//                           //  disabled={fileDisabled} 
//                           type="file"
//                           accept="application/pdf"
//                           onChange={handleFileChange}
//                           style={{ display: 'none' }}
//                         />

//                       </Box>
//                       {errorMessage && (
//                         <Typography sx={{ color: "red", mt: 5 }}>{errorMessage}</Typography>
//                       )}


//                     </Box>
//                   )}

//                   {/* File Uploaded View */}
//                   {uploadedFile && (
//                     <Box mt={2}>
//                       {previewURL && uploadedFile.type.startsWith('image/') && (
//                         <Box mt={1}>
//                           <img
//                             src={previewURL}
//                             alt="Preview"
//                             style={{
//                               maxWidth: '100%',
//                               maxHeight: '200px',
//                               borderRadius: 4,
//                               objectFit: 'contain',
//                             }}
//                           />
//                         </Box>
//                       )}

//                       <Box display="flex" justifyContent="space-between">
//                         <Button variant="outlined" onClick={handleViewfile } sx={{ mt: "5px" }}>
//                           View Full
//                         </Button>
//                         <Button variant="outlined" color="error" onClick={handleDelete}>
//                           Delete
//                         </Button>
//                       </Box>
//                     </Box>
//                   )}

//                 </Box>


//                 {/* Submit Button */}
//                 <Button
//                   // disabled={isdocumentuploaded}
//                   onClick={() => handleConfirm(request)}

//                   // onClick={handleSubmit}
//                   sx={{ mt: '12px' }}
//                 >
//                   Submit
//                 </Button>


//               </Box>
//             </Modal>
//               {!showMonthHistory && (
//               <Box>
//                 <Typography
//                   variant="subtitle1"
//                   sx={{
//                     display: "flex",
//                     justifyContent: "center",
//                     alignItems: "center",
//                     pr: 2,
//                     mb: 2,
//                   }}
//                 >
//                   <ArticleIcon sx={{
//                     color: "brown", mr: "2px",
//                     ml: "8px"
//                   }} />
//                   OJT Guidelines
//                   <Typography sx={{ color: "red", ml: 1, fontWeight: "bold" }}>
//                     {" "}
//                     ( Please read it before uploading Documents ! )
//                   </Typography>
//                   <IconButton onClick={handleToggle} sx={{ p: 0, float: "right" }}>
//                     {expanded ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
//                   </IconButton>
//                 </Typography>

//                 {expanded && (
//                   <List>
//                     {ojtGuidelines.map((item, index) => (
//                       <ListItem key={index}>
//                         {index + 1}. {item.rule}
//                       </ListItem>
//                     ))}
//                   </List>
//                 )}
//               </Box>
//             )}



// <Box>

//     <Box>
//       {showMonthHistory ? (
//         <OJTHistory request={request} />
//       ) : (
//         <Documentdetail
//                     request={request}
//                      rowKey={undefined}                  
//         />
//       )}
//     </Box>
  

// </Box>




//           </Scrollbar>



//         </Dialog>
   
//     </>

//   )

// };

// export default UploadDocuments;




// function setApiResponse(arg0: { status: string; message: any; data: any; }) {
//   throw new Error("Function not implemented.");
// }

