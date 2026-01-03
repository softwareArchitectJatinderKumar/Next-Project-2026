

import React, { useState, useEffect } from "react";
import {
  Box,
  Table,
  TableHead,
  TableRow,
  TableBody,
  Tooltip,
  IconButton,
  TableCell,
  Typography,
  useTheme,
  TableContainer,
  Grid,
  useMediaQuery,
  Chip,
  Divider,
  Snackbar,
  Alert,
} from "@mui/material";
import { IconChevronDown, IconDownload } from "@tabler/icons-react";
import FilterChip from "./FilterChip";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import MenuBookIcon from "@mui/icons-material/MenuBook"
import { downlaodassignmnetAction } from "@/app/actions/homeAction/Assignment/downloadassignmnet";
interface PendingAssignmentProps {
  searchTerm: string;
  onEContentCountChange: (count: number) => void;
  selectedCategory: string;
  EContentData: any[];
}

export default function Ebook({
  searchTerm,
  onEContentCountChange,
  selectedCategory,
  EContentData,
}: PendingAssignmentProps) {
  const [expanded, setExpanded] = useState<string | false>(false);
  const { data: session } = useSession();
  const [selectedCourse, setSelectedCourse] = useState<string[] | null>(null);
  const theme = useTheme();
  const [loading, setLoading] = useState<boolean>(true);
  const [assignments, setAssignments] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [snaksucess, setsnaksucess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [snakerror, setsnakerror] = useState(false);

  const Econtent = Array.isArray(EContentData)
    ? EContentData.filter((item) => item.category === "Econtent")
    : [];

  const uniqueCourses = Array.from(
    new Set(Econtent.map((item) => item.course.split(":")[0]))
  );

  const displayedData =
    selectedCourse === null
      ? Econtent
      : Econtent.filter((item) =>
        selectedCourse.includes(item.course.split(":")[0])
      );

  useEffect(() => {
    onEContentCountChange(Econtent.length);
  }, [Econtent, onEContentCountChange]);

  // const filenames = "A1456188622_2_2023_323102015_EPEA515_23241_1.pdf";
  const handleDownload = async (teacherfile: string) => {
    try {
      const formdata = {
        fileName: teacherfile,
        filetype: "F",
      };
      console.log("Downloading file:", teacherfile);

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


  return (
    <Box>
      <FilterChip
        items={uniqueCourses}
        onSelect={setSelectedCourse}
        selectedCategory={selectedCategory}
      />

      {Econtent.length === 0 ? (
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

          <MenuBookIcon sx={{ fontSize: 60, color: "#9e9e9e", mb: 2 }} />
          <Typography variant="h6" color="textSecondary" fontWeight="bold">
            No E-Content Available for this time
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            You currently don't have any E-Content. Please check back later or contact your instructor.
          </Typography>
        </Box>
      ) : (

        
          <Box >


            {isMobile ? (
              // Card Layout for Mobile View
              <Grid container spacing={2}>

                {
                  displayedData.map((item, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                      <Scrollbar sx={{ height: '50%' }}>
                      {/* <Card> */}
                      {/* <CardContent> */}
                      <Box sx={{ mt: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="h6" >
                          {item.course.includes(":")
                            ? item.course.split(":")[0]
                            : item.course}
                        </Typography>
                        <Typography variant="body2" color="textSecondary" paragraph>
                          <b>Type:</b>  {item.title}
                        </Typography>

                      </Box>


                      <Box sx={{ mt: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>



                        <Typography variant="body2" color="textSecondary" paragraph>
                          <b>Faculty:</b>     {item.teacher.includes(":") ? (
                            <>
                              {item.teacher.split(":")[0]} <br />
                              {item.teacher.split(":")[1]}
                            </>
                          ) : (
                            item.teacher
                          )}
                        </Typography>

                        <Typography variant="body2" color="textSecondary" paragraph>
                          <b>Remarks:</b>  {item.remarks || "NA"}
                        </Typography>

                      </Box>





                      <Typography variant="body2" color="textSecondary" paragraph>
                        <b>Action:</b>
                        <Tooltip title="Download Assignment">
                          <IconButton color="primary" onClick={() => handleDownload(item.fileName)}>
                            <IconDownload width={22} />
                          </IconButton>
                        </Tooltip>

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
                }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center"><b> Course</b></TableCell>
                      <TableCell align="center"><b>Faculty</b></TableCell>
                      <TableCell align="center"><b>Type</b></TableCell>
                      <TableCell align="center"><b> Remarks</b></TableCell>
                      <TableCell align="center"><b>Action</b></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>

                    {displayedData.map((item, index) => {
                      return (
                        <TableRow key={`${item.course}-${index}`} >
                          <TableCell align="center">
                            {item.course.includes(":")
                              ? item.course.split(":")[0]
                              : item.course}
                          </TableCell>


                          <TableCell align="center">
                            {item.teacher.includes(":") ? (
                              <>
                                {item.teacher.split(":")[0]} <br />
                                {item.teacher.split(":")[1]}
                              </>
                            ) : (
                              item.teacher
                            )}
                          </TableCell>





                          <TableCell align="center">
                            {item.title}
                          </TableCell>


                          <TableCell align="center">
                            {item.remarks || "NA"}
                          </TableCell>


                          <TableCell align="center">
                            <Tooltip title="Download Assignment">
                              <IconButton color="primary" onClick={() => handleDownload(item.fileName)}>
                                <IconDownload width={22} />
                              </IconButton>
                            </Tooltip>

                          </TableCell>

                        </TableRow>


                      )
                    })
                    }

                  </TableBody>
                </Table>
              </TableContainer>

            )}
          </Box>
        
      )}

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
