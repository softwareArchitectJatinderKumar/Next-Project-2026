import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { ProfileState } from "@/store/store";
import { BarChart } from "@mui/x-charts/BarChart";
import { useSession } from "next-auth/react";
import React, { useEffect, useRef, useState } from "react";
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  DialogActions,
  Dialog,
  DialogTitle,
  TextField,
  DialogContent,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { GetStudentRoadmapCourses } from "@/app/actions/cohortAction/SelectCohortAction/getcohortnameAction";
import ChildCard from "@/app/components/shared/ChildCard";
import { useSelector } from "react-redux";
import {
  external,
  RoadmapCourses,
} from "@/app/api/interfaces/academic/studentCohort/interface";
import { SaveCohortCertificateDetails } from "@/app/actions/cohortAction/SelectCohortAction/getsavecohortAction";
import FileUpload from "./FileUpload";
import { AppLoader } from "../../AlumniMentorViews/Loader";
interface FormData {
  name: string;
  url: string;
  file: File | null;
}
interface SelectedCompaniesProps {
  selectedCohortId?: string;
}
const ExtIntRecords: React.FC<SelectedCompaniesProps> = ({
  selectedCohortId,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [roadmapCourses, setRoadmapCourses] = useState<RoadmapCourses | null>(
    null
  ); // Update type here
  const { data: session } = useSession();
  const isDataFetched = useRef(false);
  const [graphData, setGraphData] = useState<
    { cohortName: string; percentage: string }[]
  >([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fileUploadRef = useRef<any>(null);
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: { registerationNumber: number }[];
  };
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<external | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    url: "",
    file: null,
  });
  const fetchData = async () => {
    if (selectedCohortId === undefined || selectedCohortId === null) return;
    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    } else {
      try {
        setLoading(true);
        const formfields = {
          routeKey: "cohort.GetCohortCourseStatus",
          method: "Get",
          body: {},
          IsFormData: false,
          IsQueryString: false,
        };

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);

        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await GetStudentRoadmapCourses(Data);
        if (response.status === "success") {
          let apiData = response.ApiData;
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setRoadmapCourses(parsedData[0]);
          setGraphData(parsedData[0].graph);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (session?.user?.token) {
      fetchData();
    }
  }, [session?.user?.token]);

  const handleOpen = (row: external) => {
    setSelectedRow(row);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setFormData({ name: "", url: "", file: null });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
      if (!allowedTypes.includes(file.type)) {
        alert("Only PDF, PNG, and JPG files are allowed");
        return;
      }
      if (file.size > 500 * 1024) {
        alert("File size cannot exceed 500KB");
        return;
      }
      setFormData((prev) => ({ ...prev, file }));
    }
  };
  // handle submit
  const handleSubmit = async () => {
    if (!session?.user?.token) {
      throw new Error("Session or token is missing");
    }
    else {
      try {
        setLoading(true);
        setError(null);
        if (!selectedRow) throw new Error("No row selected");
        const uploadedFileValue = await fileUploadRef.current?.uploadFile();
        const token = session?.user?.token;
        const key = token.split("NEXT2121ANG")[1];
        const payload = {
          routeKey: "cohort.Certificate",
          method: "Post",
          body: {
            SkillSourceId: selectedRow.skillSourceId,
            CohortId: selectedRow.cohortId,
            Name: formData.name,
            Url: formData.url,
            FileName: uploadedFileValue,
          },
          IsFormData: false,
          IsQueryString: false,
        };
        const encrypted = encryptData(JSON.stringify(payload), key);
        const response = await SaveCohortCertificateDetails(encrypted.Data);

        if (response?.status === "success") {
          const decryptedData = decryptDataforResponse(response.ApiData, key);
          const parsedData = JSON.parse(decryptedData);
          handleClose();
          fetchData();
        } else {
          setError(response?.message || "Error saving certificate details");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      }
    }
  };
  const pData = graphData.map((item) => parseFloat(item.percentage));
  const xLabels = graphData.map((item) => item.cohortName);
  if (loading) {
    return <AppLoader />
  }
  return (
    <>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography variant="h4" sx={{ color: "primary.main" }}>
          Internal Records
        </Typography>
      </Box>
      {roadmapCourses && roadmapCourses?.internalC?.length > 0 ? (
        <Box sx={{ "& .MuiAccordion-root": { mb: 2 } }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell>
                  <Typography variant="h6">Name</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="h6">CourseCode</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="h6">RequiredGrade</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="h6">Term</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="h6">Grade</Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {roadmapCourses?.internalC?.map((internal, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Typography color="textSecondary" fontWeight="400">
                      {internal.name || "-"}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography color="textSecondary" fontWeight="400">
                      {internal.courseCode || "-"}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography color="textSecondary" fontWeight="400">
                      {internal.requiredGrade || "-"}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography color="textSecondary" fontWeight="400">
                      {internal.term || "-"}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography color="textSecondary" fontWeight="400">
                      {internal.grade || "-"}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      ) : (
        <Typography
          variant="h6"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            fontWeight: 500,
            mt: 2,
            letterSpacing: 0.5,
          }}
        >
          No data available
        </Typography>
      )}

      <Box sx={{ mb: 4 }} />

      <ChildCard>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography variant="h4" sx={{ color: "primary.main" }}>
            External Records
          </Typography>
        </Box>
        {roadmapCourses && roadmapCourses?.externalC?.length > 0 ? (
          <Box sx={{ "& .MuiAccordion-root": { mb: 2 } }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell>
                    <Typography variant="h6">Term</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="h6">Name</Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="h6">CohortName</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="h6">ExternalName</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="h6">ExternalType</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="h6">File</Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="h6">Action</Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {roadmapCourses.externalC?.map((external, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Typography color="textSecondary" fontWeight="400">
                        {external.term || "-"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography color="textSecondary" fontWeight="400">
                        {external.name || "-"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography color="textSecondary" fontWeight="400">
                        {external.cohortName || "-"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography color="textSecondary" fontWeight="400">
                        {external.externalName || "-"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography color="textSecondary" fontWeight="400">
                        {external.externalType || "-"}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      {external.file && external.file !== "Pending" ? (
                        <a
                          href={external.file}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            textDecoration: "none",
                            color: "primary.main",
                          }}
                        >
                          Download
                        </a>
                      ) : (
                        <Typography color="textSecondary" fontWeight="400">
                          Pending
                        </Typography>
                      )}
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="contained"
                        sx={{
                          width: isMobile ? "48%" : 120,
                          height: 40,
                        }}
                        onClick={() => handleOpen(external)}
                      >
                        Upload File
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* ✅ Upload Dialog */}
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
              <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
                Upload Certificate
              </DialogTitle>

              <DialogContent>
                <TextField
                  fullWidth
                  label="Name Of The Certification"
                  required
                  margin="dense"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />

                <TextField
                  fullWidth
                  label="URL"
                  required
                  margin="dense"
                  value={formData.url}
                  onChange={(e) =>
                    setFormData({ ...formData, url: e.target.value })
                  }
                />

                <FileUpload ref={fileUploadRef} />
              </DialogContent>

              <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
                <Button variant="contained" onClick={handleSubmit}>
                  Submit
                </Button>
                <Button variant="outlined" onClick={handleClose}>
                  Close
                </Button>
              </DialogActions>
            </Dialog>
          </Box>
        ) : (
          <Typography
            variant="h6"
            sx={{
              textAlign: "center",
              color: "text.secondary",
              fontWeight: 500,
              mt: 2,
              letterSpacing: 0.5,
            }}
          >
            No data available
          </Typography>
        )}
      </ChildCard>

      <Box sx={{ mb: 4 }} />
      <BarChart
        height={300}
        borderRadius={6}
        series={[
          {
            data: pData,
            label: "Percentage",
            id: "percentageId",
            stack: "total",
            color: "primary",
          },
        ]}
        xAxis={[
          {
            data: xLabels,
            scaleType: "band",
            categoryGapRatio: 0.8,
            barGapRatio: 0.8,
          } as any,
        ]}
      />
    </>
  );
};

export default ExtIntRecords;
