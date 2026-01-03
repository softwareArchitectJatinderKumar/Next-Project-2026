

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
  Button,
  TableContainer,
  Grid,
  Divider,
  useTheme,
  useMediaQuery,
  Snackbar,
  Alert
} from "@mui/material";
import { IconDownload, IconFileUpload } from "@tabler/icons-react";
import FilterChip from "./FilterChip";
import { useSession } from "next-auth/react";
import UploadDialog from "./UploadDialog";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { downlaodassignmnetAction } from "@/app/actions/homeAction/Assignment/downloadassignmnet";

interface PendingAssignmentProps {
  searchTerm: string;
  onPendingCountChange: (count: number) => void;
  selectedCategory: string;
  pendingdata: any[];
}

export default function PendingAssignment({
  searchTerm,
  onPendingCountChange,
  selectedCategory,
  pendingdata
}: PendingAssignmentProps) {
  const { data: session } = useSession();
  const [selectedCourse, setSelectedCourse] = useState<string[] | null>(null);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [selectedUploadData, setSelectedUploadData] = useState<{ course: string, title: string, serialNo: number, uploadType: string } | null>(null);
  const theme = useTheme();
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [snaksucess, setsnaksucess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [snakerror, setsnakerror] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const pendingAssignments = Array.isArray(pendingdata)
    ? pendingdata.filter((pendingdata) => pendingdata.category === "Pending")
    : [];
  // console.log("Pending Assignments:", pendingAssignments);
  // Get unique course names for the chip filter
  const uniqueCourses = Array.from(
    new Set(pendingAssignments.map((pendingdata) => pendingdata.course.split(":")[0]))
  );

  // Filter assignments based on selected course
  const displayedData =
    selectedCourse === null
      ? pendingAssignments
      : pendingAssignments.filter((pendingdata) =>
        selectedCourse.includes(pendingdata.course.split(":")[0])
      );

  // Send count to parent whenever `pendingAssignments` changes
  useEffect(() => {
    onPendingCountChange(pendingAssignments.length);
  }, [pendingAssignments, onPendingCountChange]);

  // const filenames = "A1456188622_2_2023_323102015_EPEA515_23241_1.pdf";

  const handleDownload = async (teacherfile: string) => {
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
      // console.log("Download Result:", result);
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
      // link.download = filenames.endsWith(".pdf") ? filenames : `${filenames}.pdf`;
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

  const handleFileUpload = (file: File | null) => {
    if (file) {

    }
  };

  return (

    <Box>

      <FilterChip
        items={uniqueCourses}
        onSelect={setSelectedCourse}
        selectedCategory={selectedCategory}
      />
      {pendingAssignments.length === 0 ? (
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

          <WorkHistoryIcon sx={{ fontSize: 60, color: "#9e9e9e", mb: 2 }} />
          <Typography variant="h6" color="textSecondary" fontWeight="bold">
            No  Pending Assignment Available for this time
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            You currently don't have any Pending Assignment. Please check back later or contact your instructor.
          </Typography>
        </Box>

      ) : (



          <Box >
            {isMobile ? (
              // Card Layout for Mobile View
              <Grid container spacing={2}>

                {displayedData.map((pendingdata, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>

                  <Scrollbar sx={{ height: '500px' }}>
                    <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography variant="h6" >
                        {pendingdata.course.includes(":") ? (
                          <>
                            {pendingdata.course.split(":")[0]}
                          </>
                        ) : (
                          pendingdata.course
                        )}
                      </Typography>

                      <Chip
                        color={
                          pendingdata.category === "Pending"
                            ? "warning"
                            : "warning"
                        }
                        label={pendingdata.category}
                        size="small"
                      />
                    </Box>


                    <Box sx={{ mt: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>



                      <Typography variant="body2" color="textSecondary" >
                        <b>Faculty:</b>   {pendingdata.teacher.includes(":") ? (
                          <>
                            {pendingdata.teacher.split(":")[0]} <br />
                            {pendingdata.teacher.split(":")[1]}
                          </>
                        ) : (
                          pendingdata.teacher
                        )}
                      </Typography>


                      <Typography variant="body2" color="textSecondary" >
                        <b>Upload Date:</b>    {new Intl.DateTimeFormat("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }).format(new Date(pendingdata.fromDate))}
                      </Typography>

                    </Box>



                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>



                      <Typography variant="body2" color="textSecondary" >
                        <b>Type:</b>  {pendingdata.title}
                      </Typography>


                      <Typography variant="body2" color="textSecondary" >
                        <b>Submission Date:</b>     {new Intl.DateTimeFormat("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }).format(new Date(pendingdata.toDate))}
                      </Typography>
                    </Box>



                  
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography variant="body2">TeacherFile</Typography>
                      <Tooltip title="Download Assignment">
                        <IconButton
                          color="primary"
                          onClick={() => handleDownload(pendingdata.fileName)}
                          disabled={!pendingdata?.fileName}
                        >
                          <IconDownload width={22} />
                        </IconButton>
                      </Tooltip>
                      <Typography variant="body2">UploadFile</Typography>
                      <Tooltip title="Upload Assignment">
                        <IconButton
                          color="primary"
                          onClick={() => handleUploadClick(pendingdata.course, pendingdata.title, pendingdata.serialNo, pendingdata.uploadType)}
                          disabled={pendingdata?.enableUpload === false}
                        >
                          <IconFileUpload width={30} height={25} />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography variant="body2"><b>Marks:</b> {pendingdata.marksObtained || "..."}/{pendingdata.maxMarks}</Typography>
                      <Typography variant="body2"><b>Mode:</b>{pendingdata.uploadType}</Typography>
                    </Box>
                 


                    <Typography variant="body2" color="textSecondary" paragraph>
                      <b>Remarks:</b> {pendingdata.remarks || "NA"}
                    </Typography>
                    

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
                }}>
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
                    
                    </TableRow>
                  </TableHead>
                  <TableBody>







                    {displayedData.map((pendingdata, index) => {

                      return (
                        <TableRow key={index} >
                          <TableCell align="center">
                            {pendingdata.course.includes(":") ? (
                              <>
                                {pendingdata.course.split(":")[0]}
                              </>
                            ) : (
                              pendingdata.course
                            )}
                          </TableCell>


                          <TableCell align="center">
                            {pendingdata.teacher.includes(":") ? (
                              <>
                                {pendingdata.teacher.split(":")[0]} <br />
                                {pendingdata.teacher.split(":")[1]}
                              </>
                            ) : (
                              pendingdata.teacher
                            )}
                          </TableCell>





                          <TableCell align="center">
                            {new Intl.DateTimeFormat("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }).format(new Date(pendingdata.fromDate))}
                          </TableCell>


                          <TableCell align="center">
                            {new Intl.DateTimeFormat("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }).format(new Date(pendingdata.toDate))}
                          </TableCell>


                          <TableCell align="center">
                            {pendingdata.title}
                          </TableCell>


                          <TableCell align="center">
                            {pendingdata.remarks || "NA"}
                          </TableCell>


                          <TableCell align="center">
                            <Chip
                              color={
                                pendingdata.category === "Pending"
                                  ? "warning"
                                  : "warning"
                              }
                              label={pendingdata.category}
                              size="small"
                            />
                          </TableCell>
                             <TableCell>{pendingdata.marksObtained||"..."}/{pendingdata.maxMarks}</TableCell>
                              <TableCell>{pendingdata.uploadType}</TableCell>


                          <TableCell align="center">


                            <Tooltip title="Download Assignment">
                              <IconButton
                                color="primary"
                                onClick={() => handleDownload(pendingdata.fileName)}
                                disabled={!pendingdata?.fileName}
                              >
                                <IconDownload width={22} />
                              </IconButton>
                            </Tooltip>
                            </TableCell>

                            <TableCell>
                            <Tooltip title="Upload Assignment">
                              <IconButton
                                color="primary"
                                onClick={() => handleUploadClick(pendingdata.course, pendingdata.title, pendingdata.serialNo, pendingdata.uploadType)}
                                disabled={pendingdata?.enableUpload === false}
                              >
                                <IconFileUpload width={30} height={25} />
                              </IconButton>
                            </Tooltip>

                          </TableCell>

                        </TableRow>

                      )
                    }

                    )}

                  </TableBody>
                </Table>
              </TableContainer>
            )}

          </Box>
       
      )}

      <UploadDialog
        open={openUploadDialog}
        onClose={() => setOpenUploadDialog(false)}
        //onUpload={handleFileUpload}n 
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
    </Box>
  );
}
