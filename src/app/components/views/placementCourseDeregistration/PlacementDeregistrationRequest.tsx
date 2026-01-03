import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Stack,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  useMediaQuery,
  Container,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { fetchCourseList } from "@/app/actions/placementCourseDeregistration/fetchCourseList";
import { useRouter } from "next/navigation";
import theme from "@/utils/theme";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";

type CourseType = {
  courses: string;
  courseName: string;
  courseDescription: string;
  courseType: string;
  studentName: string;
  regdNo: string;
};

function PlacementDeregistrationRequest({
  setInstructionRead,
  setSnackBar,
  setStudentName,
}: {
  setInstructionRead: (isRead: boolean) => void;
  setSnackBar: (data: { message: string; show: boolean }) => void;
  setStudentName: (data: string) => void;
}) {
  const router = useRouter();
  const [courseList, setCourseList] = useState<Array<CourseType> | undefined>();
  const isSmallScreen = useMediaQuery(theme.breakpoints.between("xs", "md"));
  const { data: session } = useSession();
  const isDataFetched = useRef(false);

  useEffect(() => {
    (async function () {
      // const res = await fetchCourseList();
      // if (res && res.statusCode === 200) {
      //     setCourseList(res.data);
      //     setStudentName(res.data[0].studentName);
      // } else {
      //     if (res && res.statusCode === 401) {
      //         router.push("/");
      //     } else {
      //         setSnackBar({
      //             message: "Oops!! Failed to fetch the course list.",
      //             show: true,
      //         });
      //     }
      // }

      try {
        const response = await fetchCourseList();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        if (response.status === "success") {
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setCourseList(parsedData);
          setStudentName(parsedData[0].studentName);
        } else if (response.status === "error") {
          setSnackBar({
            message: "Oops!! Failed to fetch the course list.",
            show: true,
          });
        }
      } catch (err) {
        setSnackBar({
          message:
            "Oops!! Failed to fetch the TCP information list and exception occured.",
          show: true,
        });
      }
    })();

    const fetchingCourseListData = async () => {
      if (isDataFetched.current) return;

      try {
        const response = await fetchCourseList();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        if (response.status === "success") {
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setCourseList(parsedData);
          setStudentName(parsedData[0].studentName);
        } else if (response.status === "error") {
          setSnackBar({
            message: "Oops!! Failed to fetch the course list.",
            show: true,
          });
        }
      } catch (err) {
        setSnackBar({
          message:
            "Oops!! Failed to fetch the TCP information list and exception occured.",
          show: true,
        });
      }finally{
        isDataFetched.current = true;
      }

    };
    fetchingCourseListData();
  }, []);

  return (
    <Card sx={{ padding: 0 }} elevation={9} variant={"outlined"}>
      <CardHeader title="Placement De-registration Request" />
      <Divider />
      <CardContent>
        <Stack gap={2}>
          <Stack gap={2}>
            <Typography fontWeight="bold">Dear Student,</Typography>
            <Typography textAlign="justify" whiteSpace="normal">
              Placements in the industry and alignment of career with role,
              brand and package is to be regarded as the most critical goals of
              professional education. Though learning must be recognized as an
              end in itself, it is important that professional education
              facilitates the process of career advancement of students.
              University has planned credited inputs, various internal/external
              trainings, 3rd party assessments, mock interviews, etc. to enhance
              your employability.
            </Typography>
            <Typography fontWeight="bold" textAlign="justify">
              You will be studying the below-mentioned credited courses either
              (Basic/Advance) in your subsequent academic terms.
            </Typography>
          </Stack>
          <Accordion defaultExpanded disableGutters>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Typography variant="h6">The details of Basic courses</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer
                sx={{
                  display: isSmallScreen ? "none" : "block",
                }}
              >
                <Table
                  aria-label="simple table"
                  sx={{
                    whiteSpace: "nowrap",
                  }}
                >
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        <Typography variant="h6">Course Code</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="h6">Course Name</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="h6">Description</Typography>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(courseList || []).map((basic, index) => {
                      if (basic.courseType == "Basic")
                        return (
                          <TableRow key={index}>
                            <TableCell>
                              <Typography
                                color="textSecondary"
                                variant="subtitle1"
                                fontWeight={500}
                              >
                                {basic.courses}
                              </Typography>
                            </TableCell>
                            <TableCell colSpan={1}>
                              <Typography
                                color="textSecondary"
                                variant="subtitle1"
                                fontWeight={500}
                              >
                                {basic.courseName}
                              </Typography>
                            </TableCell>
                            <TableCell width={"50%"}>
                              <Typography
                                color="textSecondary"
                                variant="subtitle1"
                                fontWeight={500}
                                textAlign="justify"
                                whiteSpace="normal"
                                sx={{
                                  wordWrap: "break-word",
                                  overflowWrap: "break-word",
                                }}
                              >
                                {basic.courseDescription}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
              <Container
                sx={{
                  display: isSmallScreen ? "block" : "none",
                }}
                disableGutters
              >
                <Stack gap={2}>
                  {(courseList || []).map((basic, index) => {
                    if (basic.courseType == "Basic")
                      return (
                        <Card
                          variant="outlined"
                          sx={{ padding: 0 }}
                          key={index}
                        >
                          <CardContent sx={{ padding: 2 }}>
                            <Stack gap={1}>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body1">
                                  <b>Course Code :</b> {basic.courses}
                                </Typography>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body1">
                                  <b>Course Name :</b> {basic.courseName}
                                </Typography>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "start",
                                }}
                              >
                                <Typography
                                  variant="body1"
                                  sx={{
                                    textAlign: "justify",
                                  }}
                                >
                                  <b> Description :</b>{" "}
                                  {basic.courseDescription}
                                </Typography>
                              </div>
                            </Stack>
                          </CardContent>
                        </Card>
                      );
                  })}
                </Stack>
              </Container>
            </AccordionDetails>
          </Accordion>
          <Accordion defaultExpanded disableGutters>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Typography fontWeight="bold" variant="h6">
                The details of Advance courses
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer
                sx={{
                  display: isSmallScreen ? "none" : "block",
                }}
              >
                <Table
                  aria-label="simple table"
                  sx={{
                    whiteSpace: "nowrap",
                  }}
                >
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        <Typography variant="h6">Course Code</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="h6">Course Name</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="h6">Description</Typography>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(courseList || []).map((advance, index) => {
                      if (advance.courseType == "Advance")
                        return (
                          <TableRow key={index}>
                            <TableCell>
                              <Typography
                                color="textSecondary"
                                variant="subtitle1"
                                fontWeight={500}
                              >
                                {advance.courses}
                              </Typography>
                            </TableCell>
                            <TableCell colSpan={1}>
                              <Typography
                                color="textSecondary"
                                variant="subtitle1"
                                fontWeight={500}
                              >
                                {advance.courseName}
                              </Typography>
                            </TableCell>
                            <TableCell width={"50%"}>
                              <Typography
                                color="textSecondary"
                                variant="subtitle1"
                                fontWeight={500}
                                textAlign="justify"
                                whiteSpace="normal"
                                sx={{
                                  wordWrap: "break-word",
                                  overflowWrap: "break-word",
                                }}
                              >
                                {advance.courseDescription}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
              <Container
                sx={{
                  display: isSmallScreen ? "block" : "none",
                }}
                disableGutters
              >
                <Stack gap={2}>
                  {(courseList || []).map((advance, index) => {
                    if (advance.courseType == "Advance")
                      return (
                        <Card
                          variant="outlined"
                          sx={{ padding: 0 }}
                          key={index}
                        >
                          <CardContent sx={{ padding: 2 }}>
                            <Stack gap={1}>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body1">
                                  <b>Course Code :</b> {advance.courses}
                                </Typography>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <Typography variant="body1">
                                  <b>Course Name :</b> {advance.courseName}
                                </Typography>
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "start",
                                }}
                              >
                                <Typography
                                  variant="body1"
                                  sx={{
                                    textAlign: "justify",
                                  }}
                                >
                                  <b> Description :</b>{" "}
                                  {advance.courseDescription}
                                </Typography>
                              </div>
                            </Stack>
                          </CardContent>
                        </Card>
                      );
                  })}
                </Stack>
              </Container>
            </AccordionDetails>
          </Accordion>
        </Stack>
        <Box sx={{ display: "flex", placeContent: "center", py: 2 }}>
          <Button
            variant="outlined"
            sx={{ borderRadius: "8px" }}
            onClick={() => setInstructionRead(true)}
          >
            Continue
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default PlacementDeregistrationRequest;
