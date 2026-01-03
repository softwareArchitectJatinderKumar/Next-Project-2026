
import React, { useState, useEffect } from "react";
import {
  Box,
  Table,
  TableHead,
  TableRow,
  TableBody,
  Chip,
  Tooltip,
  IconButton,
  TableCell,
  Typography,
  TableContainer,
  Grid,
  Divider,
  useMediaQuery,
  useTheme,
  Snackbar,
  Alert,
  DialogTitle,
  DialogContent,
  Dialog,
} from "@mui/material";
import { IconDownload, IconFileUpload, IconEye } from "@tabler/icons-react";
import FilterChip from "./FilterChip";
import { useSession } from "next-auth/react";
import UploadDialog from "./UploadDialog";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { downlaodassignmnetAction } from "@/app/actions/homeAction/Assignment/downloadassignmnet";
import CloseIcon from "@mui/icons-material/Close";
interface PendingAssignmentProps {
  searchTerm: string;
  onCompletedCountChange: (count: number) => void;
  selectedCategory: string;
  completedData: any[];
}

export default function PendingAssignment({
  searchTerm,
  onCompletedCountChange,
  selectedCategory,
  completedData
}: PendingAssignmentProps) {
  const [selectedCourse, setSelectedCourse] = useState<string[] | null>(null);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [selectedUploadData, setSelectedUploadData] = useState<{ course: string, title: string, serialNo: number, uploadType: string } | null>(null);
  const theme = useTheme();
  const { data: session } = useSession();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [snaksucess, setsnaksucess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [snakerror, setsnakerror] = useState(false);
  const [open, setOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);



  // Filter assignments to get only Completed ones and match searchTerm
  const completedAssignments = Array.isArray(completedData)
    ? completedData.filter((completedData) => completedData.category === "Completed")
    : [];
  // console.log("Completed Assignments:", completedAssignments);
  // Get unique course names for the chip filter
  const uniqueCourses = Array.from(
    new Set(completedAssignments.map((completedData) => completedData.course.split(":")[0]))
  );

  // Filter assignments based on selected course
  const displayedData =
    selectedCourse === null
      ? completedAssignments
      : completedAssignments.filter((completedData) =>
        selectedCourse.includes(completedData.course.split(":")[0])
      );

  // Send count to parent whenever `pendingAssignments` changes
  useEffect(() => {
    onCompletedCountChange(completedAssignments.length);
  }, [completedAssignments, onCompletedCountChange]);

  // const filenames = "A1456188622_2_2023_323102015_EPEA515_23241_1.pdf";
  const handleDownload = async (teacherfile: string) => {
    console.log(teacherfile)
    try {
      const formdata = {
        fileName: teacherfile,
        filetype: "F",
      };

      if (!session?.user?.token) throw new Error("Session or token is missing");

      const splitValue = session.user.token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(formdata);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const result = await downlaodassignmnetAction(Data);

      if (result.status !== "success" || !result.ApiData) {
        setsnakerror(true);
        setSubmitError(result.message || "Failed to download PDF");
        throw new Error(result.message || "Download failed");
      }

      // 🔹 Decode Base64 → Binary
      const byteCharacters = atob(result.ApiData);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);

      const blob = new Blob([byteArray], { type: "application/pdf" });

      // 🔹 Download
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = teacherfile.endsWith(".pdf") ? `${teacherfile}.pdf` : teacherfile;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      if (result.status === "success") {
        setSubmitSuccess("PDF downloaded successfully");
        setsnaksucess(true);
      } else {
        setsnakerror(true);
        setSubmitError(result.message || "Failed to download PDF");

      }
    } catch (err) {
      console.error("Download error:", err);
    }
  };

  const handleUploadClick = (course: string, title: string, serialNo: number, uploadType: string) => {
    setSelectedUploadData({ course, title, serialNo, uploadType });
    setOpenUploadDialog(true);
  };
  // const studentfilename = "20251112_113330_8ce7b1.pdf";


  const handleView = async (studentfile: string) => {
    try {
      const formdata = {
        fileName: studentfile,
        filetype: "S",
      };

      if (!session?.user?.token) throw new Error("Session or token is missing");

      const splitValue = session.user.token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(formdata);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      const result = await downlaodassignmnetAction(Data);

      if (result.status !== "success" || !result.ApiData) {
        throw new Error(result.message || "File fetch failed");
      }

      // 🔹 Decode Base64 → Binary
      const byteCharacters = atob(result.ApiData);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);

      // 🔹 Create PDF blob
      const blob = new Blob([byteArray], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      // 🔹 Store in state and open dialog
      setPdfUrl(url);
      setOpen(true);
    } catch (err) {
      console.error("View error:", err);
    }
  };

  const handleClose = () => {
    setOpen(false);
    if (pdfUrl) {
      window.URL.revokeObjectURL(pdfUrl); // cleanup blob URL
    }
  }




  return (
    <Box>
      <FilterChip
        items={uniqueCourses}
        onSelect={setSelectedCourse}
        selectedCategory={selectedCategory}
      />
      {completedAssignments.length === 0 ?
        (
          <Box
            sx={{
              marginTop: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              textAlign: "center",
              py: 10,
              px: 2,

            }}
          >

            <AssignmentTurnedInIcon sx={{ fontSize: 60, color: "#9e9e9e", mb: 2 }} />
            <Typography variant="h6" color="textSecondary" fontWeight="bold">
              No  Completed Assignment Available for this time
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              You currently don't have any Completed Assignment. Please check back later or contact your instructor.
            </Typography>
          </Box>
        ) : (


          <Box >

            {isMobile ? (
              // Card Layout for Mobile View
              <Grid container spacing={2}>

                {displayedData.map((completedData, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                    <Scrollbar sx={{ height: '500px' }}>
                      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="h6" >
                          {completedData.course.includes(":") ? (
                            <>
                              {completedData.course.split(":")[0]}
                            </>
                          ) : (
                            completedData.course
                          )}
                        </Typography>

                        <Chip
                          color={
                            completedData.category === "Completed"
                              ? "success"
                              : "warning"
                          }
                          label={completedData.category}
                          size="small"
                        />
                      </Box>


                      <Box sx={{ mt: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>



                        <Typography variant="body2" color="textSecondary" >
                          <b>Faculty:</b>   {completedData.teacher.includes(":") ? (
                            <>
                              {completedData.teacher.split(":")[0]} <br />
                              {completedData.teacher.split(":")[1]}
                            </>
                          ) : (
                            completedData.teacher
                          )}
                        </Typography>


                        <Typography variant="body2" color="textSecondary" >
                          <b>Upload Date:</b>  {new Intl.DateTimeFormat("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }).format(new Date(completedData.fromDate))}
                        </Typography>

                      </Box>



                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>



                        <Typography variant="body2" color="textSecondary" >
                          <b>Type:</b>  {completedData.title}
                        </Typography>


                        <Typography variant="body2" color="textSecondary" >
                          <b>Submission Date:</b>    {new Intl.DateTimeFormat("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }).format(new Date(completedData.toDate))}
                        </Typography>
                      </Box>


                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="body2">TeacherFile</Typography>
                        <Tooltip title="Download Assignment">
                          <IconButton
                            color="primary"
                            onClick={() => handleDownload(completedData.fileName)}
                            disabled={!completedData?.fileName}
                          >
                            <IconDownload width={22} />
                          </IconButton>
                        </Tooltip>
                        <Typography variant="body2">UploadFile</Typography>
                        <Tooltip title="Upload Assignment">
                          <IconButton
                            color="primary"
                            onClick={() =>
                              handleUploadClick(completedData.course, completedData.title, completedData.serialNo, completedData.uploadType)

                            }
                            disabled={completedData?.enableUpload === false}
                          >
                            <IconFileUpload width={30} height={25} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="body2">StudentFile</Typography>
                        <Tooltip title="View Assignment">
                          <IconButton
                            color="success"
                            onClick={() => handleView(completedData.studFileName)}
                            disabled={!completedData?.studFileName}
                          >
                            <IconEye width={22} />
                          </IconButton>
                        </Tooltip>
                      
                        <Typography  variant="body2">
                          Remarks
                        </Typography>
                        <Typography variant="body2"> {completedData.remarks || "NA"}</Typography>
                      </Box>


                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" ,mb:2}}>
                        <Typography variant="body2"><b>Marks:</b> {completedData.marksObtained || "..."}/{completedData.maxMarks}</Typography>
                        <Typography variant="body2"><b>Mode:</b>{completedData.uploadType}</Typography>
                      </Box>

                    </Scrollbar>

                    <Divider />

                  </Grid>
                ))
                }
              </Grid>
            ) : (




              <TableContainer component={Scrollbar}
                sx={{
                  maxHeight: 600,
                  mt: 2
                }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center"><b> Course</b></TableCell>
                      <TableCell align="center"><b>Faculty</b></TableCell>
                      <TableCell align="center"><b>Upload Date</b></TableCell>
                      <TableCell align="center"><b> Submission Date</b></TableCell>
                      <TableCell align="center"><b>Type</b></TableCell>
                      <TableCell align="center"><b>Remarks</b></TableCell>
                      <TableCell align="center"><b>Status</b></TableCell>
                      <TableCell align="center"><b>Marks</b></TableCell>
                      <TableCell align="center"><b>Mode</b></TableCell>
                      <TableCell align="center"><b>TeacherFile</b></TableCell>
                      <TableCell align="center"><b>UploadFile</b></TableCell>
                      <TableCell align="center"><b>StudentFile</b></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>

                    {displayedData.map((completedData, index) => {

                      return (
                        <TableRow key={index} >
                          <TableCell align="center">
                            {completedData.course.includes(":") ? (
                              <>
                                {completedData.course.split(":")[0]}
                              </>
                            ) : (
                              completedData.course
                            )}
                          </TableCell>


                          <TableCell align="center">
                            {completedData.teacher.includes(":") ? (
                              <>
                                {completedData.teacher.split(":")[0]} <br />
                                {completedData.teacher.split(":")[1]}
                              </>
                            ) : (
                              completedData.teacher
                            )}
                          </TableCell>





                          <TableCell align="center">
                            {new Intl.DateTimeFormat("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }).format(new Date(completedData.fromDate))}
                          </TableCell>


                          <TableCell align="center">
                            {new Intl.DateTimeFormat("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }).format(new Date(completedData.toDate))}
                          </TableCell>


                          <TableCell align="center">
                            {completedData.title}

                          </TableCell>


                          <TableCell align="center">
                            {completedData.remarks || "NA"}
                          </TableCell>


                          <TableCell align="center">
                            <Chip
                              color={
                                completedData.category === "Completed"
                                  ? "success"
                                  : "warning"
                              }
                              label={completedData.category}
                              size="small"
                            />
                          </TableCell>

                          <TableCell>{completedData.marksObtained || "..."}/{completedData.maxMarks}</TableCell>
                          <TableCell>{completedData.uploadType}</TableCell>
                          {/* <TableCell align="center"> */}

                          {/* <Box display="flex" justifyContent="center"> */}
                          <TableCell>
                            <Tooltip title="Download Assignment">
                              <IconButton
                                color="primary"
                                onClick={() => handleDownload(completedData.fileName)}
                                disabled={!completedData?.fileName}
                              >
                                <IconDownload width={22} />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                          <TableCell>
                            <Tooltip title="Upload Assignment">
                              <IconButton
                                color="primary"
                                onClick={() => handleUploadClick(completedData.course, completedData.title, completedData.serialNo, completedData.uploadType
                                )}
                                disabled={completedData?.enableUpload === false}
                              >
                                <IconFileUpload width={30} height={25} />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                          <TableCell>
                            <Tooltip title="View Assignment">
                              <IconButton
                                color="primary"
                                onClick={() => handleView(completedData.studFileName)}
                                disabled={!completedData?.studFileName}
                              >
                                <IconEye width={22} />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                          {/* </Box> */}

                          {/* </TableCell> */}

                        </TableRow>

                      )
                    }

                    )
                    }

                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>

        )}
      <UploadDialog
        open={openUploadDialog}
        onClose={() => setOpenUploadDialog(false)}
        course={selectedUploadData?.course || ""}
        title={selectedUploadData?.title || ""}
        serialNo={selectedUploadData?.serialNo || 0}
        uploadType={selectedUploadData?.uploadType || ""}
      />
      <Snackbar
        open={snaksucess}
        autoHideDuration={6000}
        onClose={() => setsnaksucess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }}>
          {submitSuccess}
        </Alert>
      </Snackbar>
      <Snackbar
        open={snakerror}
        autoHideDuration={6000}
        onClose={() => setsnakerror(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" sx={{ width: "100%" }}>
          {submitError}
        </Alert>
      </Snackbar>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            width: "90%",
            height: "100%",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            zIndex: 20,
            py: 1,
          }}
        >
          <IconButton onClick={handleClose} sx={{ color: theme.palette.primary.contrastText }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 0 }}>
          {pdfUrl && (
            <iframe
              src={pdfUrl}
              width="100%"
              height="100%"
              style={{ border: "none", minHeight: "80vh" }}
              title="PDF Viewer"
            />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}
